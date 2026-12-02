import * as ts from "typescript/unstable/ast";

const { SyntaxKind: Kind } = ts;
const fieldKinds = [Kind.PropertyDeclaration, Kind.Parameter];
/** @typedef {(call: ts.CallExpression) => string | undefined} MobxFunction */

/** @param {ts.Node} node @returns {boolean | undefined} */
const hasLogic = (node) =>
  ts.isFunctionLikeDeclaration(node) ||
  ts.isCallExpression(node) ||
  ts.isBinaryExpression(node) ||
  ts.isConditionalExpression(node) ||
  ts.isPostfixUnaryExpression(node) ||
  (ts.isPrefixUnaryExpression(node) &&
    [Kind.PlusPlusToken, Kind.MinusMinusToken].includes(node.operator)) ||
  node.forEachChild(hasLogic);

/** @param {ts.ClassElement | ts.ParameterDeclaration} member @returns {boolean} */
const isPrivateField = (member) =>
  fieldKinds.includes(member.kind) &&
  (member.name.kind === Kind.PrivateIdentifier ||
    !!member.modifiers?.some(ts.isPrivateKeyword));

/** @param {ts.Expression | undefined} field @param {Set<string>} fields @returns {boolean} */
const isField = (field, fields) =>
  field?.kind === Kind.PropertyAccessExpression &&
  ts.isThisExpression(field.expression) &&
  fields.has(field.name.text);

/** @param {ts.Statement | undefined} statement @param {Set<string>} fields @returns {ts.Expression | undefined} */
const assignedValue = (statement, fields) => {
  const expr = statement?.expression;
  if (
    statement?.kind === Kind.ExpressionStatement &&
    expr.operatorToken?.kind === Kind.EqualsToken &&
    isField(expr.left, fields)
  ) {
    return ts.skipOuterExpressions(expr.right);
  }
};

/** @param {ts.Statement} statement @param {Set<string>} fields @param {MobxFunction} getMobxFunction @returns {boolean} */
const isSetup = (statement, fields, getMobxFunction) => {
  const call = statement.expression;
  if (ts.isExpressionStatement(statement) && ts.isCallExpression(call)) {
    const mobxSetup =
      ["makeObservable", "makeAutoObservable"].includes(
        getMobxFunction(call),
      ) && call.arguments[0]?.kind === Kind.ThisKeyword;

    return (
      (ts.isSuperExpression(call.expression) || mobxSetup) &&
      !call.arguments.some(hasLogic)
    );
  }

  const value = assignedValue(statement, fields);

  return !!value && !hasLogic(value);
};

/** @param {ts.MethodDeclaration} method @param {ts.Statement | undefined} only @param {Set<string>} fields @returns {boolean} */
const isSetter = (method, only, fields) => {
  const [parameter] = method.parameters;
  const value = assignedValue(only, fields);

  return (
    method.name.text?.startsWith("set") &&
    !method.asteriskToken &&
    !method.modifiers?.some(ts.isAsyncKeyword) &&
    method.parameters.length === 1 &&
    !parameter.initializer &&
    !parameter.dotDotDotToken &&
    value?.kind === Kind.Identifier &&
    value.text === parameter.name.text
  );
};

/** @param {ts.ClassDeclaration | ts.ClassExpression} node @param {(node: ts.Node, message: string) => void} report @param {MobxFunction} getMobxFunction @returns {void} */
export const checkStore = (node, report, getMobxFunction) => {
  const members = node.members.flatMap((member) =>
    ts.isConstructorDeclaration(member)
      ? [member, ...member.parameters]
      : [member],
  );
  const privateFields = members.filter(isPrivateField);
  const fields = new Set(privateFields.map((field) => field.name.text));
  for (const member of members) {
    const statements = member.body?.statements;
    const only = statements?.length === 1 ? statements[0] : undefined;
    if (ts.isConstructorDeclaration(member)) {
      for (const statement of statements ?? []) {
        if (!isSetup(statement, fields, getMobxFunction)) {
          report(statement, "Вынесите логику из конструктора стора.");
        }
      }
    } else if (fieldKinds.includes(member.kind)) {
      const field = member.kind !== Kind.Parameter || member.modifiers?.length;
      if (field && !isPrivateField(member)) {
        report(member, "Поле стора должно быть приватным.");
      }

      if (member.initializer && hasLogic(member.initializer)) {
        report(member, "Вычисляйте начальное значение вне стора.");
      }
    } else if (ts.isGetAccessorDeclaration(member)) {
      const read = only?.kind === Kind.ReturnStatement && only.expression;
      if (!read || !isField(ts.skipOuterExpressions(read), fields)) {
        report(member, "Геттер должен возвращать одно приватное поле.");
      }
    } else if (
      !ts.isSemicolonClassElement(member) &&
      !(ts.isMethodDeclaration(member) && isSetter(member, only, fields))
    ) {
      report(member, "Метод set должен присваивать полю переданный аргумент.");
    }
  }
};
