import * as ts from "typescript/unstable/ast";

import { posix } from "node:path";

/** @import { Node, SourceFile } from "typescript/unstable/ast" */
/** @import { Project } from "typescript/unstable/sync" */

/** @param {string} file @param {string} owner @param {Project} project @returns {boolean} */
const belongsToOwner = (file, owner, project) => {
  let directory = posix.dirname(file);
  while (directory.startsWith(`${owner}/`)) {
    const view = posix.join(directory, `${posix.basename(directory)}.tsx`);
    if (project.program.getSourceFile(view)) {
      return false;
    }

    directory = posix.dirname(directory);
  }

  return directory === owner;
};

/** @param {Node} node @param {Project} project @param {Set<Node>} imports @returns {boolean} */
const forwardsImport = (node, project, imports) => {
  if (ts.isImportTypeNode(node)) {
    return imports.has(node.argument);
  }

  let name = ts.isTypeReferenceNode(node) ? node.typeName : node;
  while (ts.isQualifiedName(name)) {
    name = name.left;
  }

  if (!ts.isIdentifier(name) && !ts.isExportSpecifier(name)) {
    return false;
  }

  const checker = project.checker;
  const symbol = ts.isExportSpecifier(name)
    ? checker.getExportSpecifierLocalTargetSymbol(name)
    : checker.getSymbolAtLocation(name);
  let declaration = symbol?.declarations[0]?.resolve();
  while (declaration && !imports.has(declaration)) {
    declaration = declaration.parent;
  }

  return Boolean(declaration);
};

/**
 * @param {SourceFile} sourceFile
 * @param {Project} project
 * @param {(node: Node, message: string) => void} report
 * @returns {void}
 */
export const checkLogic = (sourceFile, project, report) => {
  const root = `${posix.dirname(project.id)}/src/`;
  const privateImports = new Set();
  const exportMessage = "Реэкспорт из logic/ за пределы каталога запрещён.";
  const imports = sourceFile.imports;
  const symbols = project.checker.getSymbolAtLocation(imports);
  for (const [index, specifier] of imports.entries()) {
    const target = symbols[index]?.declarations.find(
      (declaration) => declaration.kind === ts.SyntaxKind.SourceFile,
    )?.path;
    const boundary = target?.lastIndexOf("/logic/") ?? -1;
    if (!target?.startsWith(root) || boundary < root.length - 1) {
      continue;
    }

    const owner = target.slice(0, boundary);
    const internal = sourceFile.path.startsWith(`${owner}/logic/`);
    if (!belongsToOwner(sourceFile.path, owner, project)) {
      report(specifier, "Нельзя импортировать из logic/ другого компонента.");
    } else if (
      ts.isStringLiteralLikeNode(specifier) &&
      !/^\.{1,2}(?:\/|$)/.test(specifier.text)
    ) {
      report(specifier, "Для импорта из logic/ используй относительный путь.");
    }

    if (!internal) {
      const declaration = specifier.parent;
      if (ts.isExportDeclaration(declaration)) {
        report(specifier, exportMessage);
      } else {
        privateImports.add(
          ts.isExternalModuleReference(declaration)
            ? declaration.parent
            : declaration,
        );
      }
    }
  }

  if (!privateImports.size) {
    return;
  }

  const exports = [];
  for (const statement of sourceFile.statements) {
    const clause = ts.isExportDeclaration(statement) && statement.exportClause;
    if (clause && ts.isNamedExports(clause) && !statement.moduleSpecifier) {
      exports.push(...clause.elements);
    } else if (ts.isExportAssignment(statement)) {
      exports.push(statement.expression);
    } else if (
      ts.isTypeAliasDeclaration(statement) &&
      statement.modifiers?.some(ts.isExportKeyword)
    ) {
      exports.push(statement.type);
    }
  }

  for (const node of exports) {
    if (forwardsImport(node, project, privateImports)) {
      report(node, exportMessage);
    }
  }
};
