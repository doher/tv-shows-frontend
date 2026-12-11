import * as ts from "typescript/unstable/ast";
import { API, SymbolFlags } from "typescript/unstable/sync";

import { relative, resolve } from "node:path";
import { checkLogic } from "./checkLogic.mjs";
import { checkStore } from "./checkStore.mjs";

/** @import { Checker } from "typescript/unstable/sync" */

/**
 * @param {ts.Node} node
 * @param {string} message
 * @returns {void}
 */
const report = (node, message) => {
  const file = node.getSourceFile();
  const path = relative(process.cwd(), file.fileName);
  const { line, character } = file.getLineAndCharacterOfPosition(
    node.getStart(),
  );
  console.error(`${path}:${line + 1}:${character + 1} ${message}`);
  process.exitCode = 1;
};

/**
 * @param {Checker} checker
 * @param {ts.CallExpression} call
 * @returns {string | undefined}
 */
const mobxFunctionName = (checker, call) => {
  const imported = checker.getSymbolAtLocation(call.expression);
  if (!imported) {
    return;
  }

  const symbol =
    imported.flags & SymbolFlags.Alias
      ? checker.getAliasedSymbol(imported)
      : imported;
  if (
    symbol.declarations.some(({ path }) => path.includes("/node_modules/mobx/"))
  ) {
    return symbol.name;
  }
};

/**
 * @param {ts.Expression} value
 * @param {Checker} checker
 * @returns {boolean}
 */
const isObjectStore = (value, checker) => {
  const init = ts.skipOuterExpressions(value);
  if (ts.isObjectLiteralExpression(init)) {
    return true;
  }

  return (
    ts.isCallExpression(init) &&
    !!init.arguments[0] &&
    ts.isObjectLiteralExpression(init.arguments[0]) &&
    ["observable", "makeObservable", "makeAutoObservable"].includes(
      mobxFunctionName(checker, init),
    )
  );
};

/**
 * @param {ts.SourceFile} file
 * @param {Checker} checker
 * @returns {void}
 */
const checkStores = (file, checker) => {
  const storeFile = /\/stores\/|Store\.tsx?$/.test(file.fileName);
  /**
   * @param {ts.Node} node
   * @returns {void}
   */
  const visit = (node) => {
    if (ts.isClassDeclaration(node) || ts.isClassExpression(node)) {
      const names = [node.name?.text, node.parent?.name?.text];
      if (storeFile || names.some((name) => name?.endsWith("Store"))) {
        checkStore(node, report, (call) => mobxFunctionName(checker, call));
      }
    } else if (ts.isVariableDeclaration(node) || ts.isExportAssignment(node)) {
      const name = node.name?.text ?? "store";
      const candidate =
        name.endsWith("Store") || (name === "store" && storeFile);
      const value = node.initializer ?? node.expression;
      if (candidate && value && isObjectStore(value, checker)) {
        report(
          node,
          "Храните данные стора в приватных полях. Для доступа используйте геттеры и методы set.",
        );
      }
    }

    node.forEachChild(visit);
  };
  visit(file);
};

const config = resolve("tsconfig.json");
const api = new API();
try {
  const project = api
    .updateSnapshot({ openProjects: [config] })
    .getProject(config);
  for (const path of project.rootFiles) {
    const file = project.program.getSourceFile(path);
    checkLogic(file, project, report);
    checkStores(file, project.checker);
  }
} finally {
  api.close();
}
