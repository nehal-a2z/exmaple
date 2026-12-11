import test from "node:test";
import assert from "node:assert/strict";
import { pageItems } from "./pagination.mjs";

test("the second two-item page contains the third and fourth records", () => {
  assert.deepEqual(pageItems(["a", "b", "c", "d", "e"], 2, 2), ["c", "d"]);
});
