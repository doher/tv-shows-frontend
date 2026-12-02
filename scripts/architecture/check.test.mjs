import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./check.mjs", import.meta.url));

test("проверяет архитектурные границы на исходниках из tsconfig", (t) => {
  const root = mkdtempSync(join(tmpdir(), "component-architecture-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  /** @param {string} path @param {string} source @returns {void} */
  const write = (path, source) => {
    const file = join(root, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, source);
  };
  /** @returns {import("node:child_process").SpawnSyncReturns<string>} */
  const check = () =>
    spawnSync(process.execPath, [script], { cwd: root, encoding: "utf8" });
  write(
    "tsconfig.json",
    JSON.stringify({
      compilerOptions: {
        module: "ESNext",
        moduleResolution: "Bundler",
        paths: { "@panel/*": ["./src/Panel/*"] },
      },
      include: ["src"],
    }),
  );
  write(
    "src/Panel/Panel.tsx",
    'import { read } from "./logic/usePresenter"; export const Panel = () => read();',
  );
  write(
    "src/Panel/logic/data.ts",
    "export type Value = number; export const read = () => 1;",
  );
  write("src/Panel/logic/usePresenter.ts", 'export { read } from "./data";');
  write("src/Panel/Child/Child.tsx", "export const Child = () => null;");
  write(
    "node_modules/mobx/index.d.ts",
    "export declare function makeAutoObservable<T>(value: T): T;",
  );
  write(
    "src/Panel/logic/stores/counterStore.ts",
    `import { makeAutoObservable as observe } from "mobx";
    export class CounterStore {
    #value = 0;
    constructor() { observe(this); }
    get count() { return this.#value; }
    setCount(next: number) { this.#value = next; }
  }`,
  );

  const valid = check();
  assert.equal(valid.status, 0, valid.stderr);

  const violations = {
    "Child/types.ts": 'import type { Value } from "../logic/data";',
    "Child/load.ts": 'export const load = () => import("@panel/logic/data");',
    "Child/state.ts": 'export type Row = import("../logic/data").Value;',
    "exports.ts": 'export { read } from "./logic/data";',
    "types.ts":
      'import type { Value } from "./logic/data"; export type { Value };',
    "alias.ts":
      'import type { Value } from "./logic/data"; export type Row = Value;',
    "inlineAlias.ts": 'export type Row = import("./logic/data").Value;',
    "logic/stores/objectStore.ts":
      'import { makeAutoObservable as observe } from "mobx"; export const objectStore = observe({ count: 0 });',
  };
  for (const [file, source] of Object.entries(violations)) {
    write(`src/Panel/${file}`, source);
  }

  const invalidMembers = [
    "get count() { return this.amount + 1; }",
    "setCount(value: number) { this.amount = Math.abs(value); }",
    "reset() { this.amount = 0; }",
    "public total = 0;",
    "private calculate() { return this.amount * 2; }",
    "constructor() { this.calculate(); }",
  ];
  const header = ["class InvalidStore {", "private amount = 0;"];
  write(
    "src/Panel/logic/stores/invalidStore.ts",
    [...header, ...invalidMembers, "}"].join("\n"),
  );

  const invalid = check();
  assert.equal(invalid.status, 1, invalid.stderr);
  const diagnostics = invalid.stderr.replaceAll("\\", "/");
  for (const file of Object.keys(violations)) {
    assert.ok(diagnostics.includes(`src/Panel/${file}:`), diagnostics);
  }

  for (const index of invalidMembers.keys()) {
    const line = header.length + index + 1;
    assert.ok(diagnostics.includes(`invalidStore.ts:${line}:`), diagnostics);
  }
});
