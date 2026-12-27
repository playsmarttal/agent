import assert from "node:assert/strict";
import { test } from "node:test";

function toolForTask(task: string): string {
  const text = task.toLowerCase();
  if (text.includes("order") || text.includes("הזמנ")) return "list_orders";
  if (text.includes("catalog") || text.includes("קטלוג")) return "list_catalog";
  return "list_stock";
}

test("the agent runtime maps a task to one MCP tool", () => {
  assert.equal(toolForTask("stock"), "list_stock");
  assert.equal(toolForTask("show catalog"), "list_catalog");
  assert.equal(toolForTask("recent orders"), "list_orders");
});
