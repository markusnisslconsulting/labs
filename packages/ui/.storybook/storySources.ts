import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { storyNameFromExport, toId } from "storybook/internal/csf";
import ts from "typescript";

function parse(path: string) {
  return ts.createSourceFile(
    path,
    readFileSync(path, "utf8"),
    ts.ScriptTarget.Latest,
    true,
  );
}

function property(object: ts.Expression, key: string) {
  if (ts.isSatisfiesExpression(object)) object = object.expression;
  if (!ts.isObjectLiteralExpression(object)) return;
  for (const prop of object.properties)
    if (ts.isPropertyAssignment(prop) && prop.name.getText() === key)
      return prop.initializer;
}

function bindings(file: ts.SourceFile) {
  const names = new Map<string, ts.Statement>();
  for (const node of file.statements) {
    if (
      (ts.isFunctionDeclaration(node) ||
        ts.isTypeAliasDeclaration(node) ||
        ts.isInterfaceDeclaration(node)) &&
      node.name
    )
      names.set(node.name.text, node);
    if (ts.isVariableStatement(node))
      for (const decl of node.declarationList.declarations)
        if (ts.isObjectBindingPattern(decl.name)) {
          for (const part of decl.name.elements)
            names.set(part.name.getText(), node);
        } else names.set(decl.name.getText(), node);
  }
  return names;
}

// Read TSX before Vite minifies helper names. Only follow example code, never
// component internals, test functions or the Storybook configuration object.
function snippet(render: ts.Expression, local: Map<string, ts.Statement>) {
  if (!ts.isArrowFunction(render) && !ts.isFunctionExpression(render)) return;
  let body: ts.Node = render.body;
  if (ts.isParenthesizedExpression(body)) body = body.expression;
  const dependencies = new Set<ts.Statement>();
  function visit(node: ts.Node) {
    if (ts.isIdentifier(node)) {
      const match = local.get(node.text);
      if (match && !dependencies.has(match)) {
        dependencies.add(match);
        visit(match);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(body);
  const helpers = [...dependencies].map((node) => node.getText());
  if (ts.isJsxSelfClosingElement(body) && local.has(body.tagName.getText()))
    return helpers.join("\n\n");
  const source = ts.isBlock(body) ? render.getText() : body.getText();
  const indent = source.split("\n").at(-1)?.match(/^ +/)?.[0] ?? "";
  return [source.replaceAll("\n" + indent, "\n"), ...helpers].join("\n\n");
}

export function storySources(root: string, watch: (path: string) => void) {
  const sources: Record<string, string> = {};
  const examples = new Map<string, ts.Statement>();
  for (const folder of [
    "src/examples",
    ".storybook/examples",
    ".storybook/brand",
  ]) {
    const dir = join(root, folder);
    for (const file of readdirSync(dir).filter(
      (name) => name.endsWith(".tsx") && !name.endsWith(".stories.tsx"),
    )) {
      const path = join(dir, file);
      watch(path);
      for (const [id, node] of bindings(parse(path))) {
        examples.set(id, node);
        if (file === "MainPage.tsx" && ts.isFunctionDeclaration(node))
          sources["section:" + id] = node.getText();
      }
    }
  }
  for (const dir of ["components", "examples", "guides", "foundations"]) {
    const folder = join(root, "src", dir);
    for (const file of readdirSync(folder).filter((name) =>
      name.endsWith(".stories.tsx"),
    )) {
      const path = join(folder, file);
      watch(path);
      const parsed = parse(path);
      const local = new Map<string, ts.Statement>();
      const stories = new Map<string, ts.Expression>();
      const names = bindings(parsed);
      const usesExamples = parsed.statements.some(
        (node) =>
          ts.isImportDeclaration(node) &&
          ts.isStringLiteral(node.moduleSpecifier) &&
          /\/(examples|brand)\//.test(
            resolve(folder, node.moduleSpecifier.text),
          ),
      );
      if (usesExamples)
        for (const [name, value] of examples) local.set(name, value);
      let id = "";
      for (const [name, node] of names) {
        const value =
          ts.isVariableStatement(node) &&
          node.declarationList.declarations[0]?.initializer;
        if (name === "meta" && value) {
          const key = property(value, "id") ?? property(value, "title");
          if (key && ts.isStringLiteral(key)) id = key.text;
        } else if (
          value &&
          ts.isVariableStatement(node) &&
          node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
        ) {
          const render = property(value, "render");
          if (render) stories.set(name, value);
        } else local.set(name, node);
      }
      if (!id) continue;
      for (const [name, story] of stories) {
        const render = property(story, "render")!;
        const shared =
          ts.isPropertyAccessExpression(render) &&
          ts.isIdentifier(render.expression) &&
          render.name.text === "render"
            ? stories.get(render.expression.text)
            : undefined;
        let code = snippet(
          shared ? property(shared, "render")! : render,
          local,
        );
        const args = property(story, "args");
        if (code && args && code.includes("{...args}")) {
          if (code.endsWith("{...args} />") && !code.includes("\n")) continue;
          code = "const args = " + args.getText() + ";\n\n" + code;
        }
        if (code) sources[toId(id, storyNameFromExport(name))] = code;
      }
    }
  }
  return sources;
}
