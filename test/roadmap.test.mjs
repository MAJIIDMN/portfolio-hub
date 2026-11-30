import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { monthRange, parseRoadmap, tokens } from "../src/lib/roadmap.mjs";

const catalog = JSON.parse(readFileSync(new URL("../src/data/catalog.json", import.meta.url)));
const slugs = catalog.topics.map((t) => t.slug);
const roadmap = parseRoadmap(readFileSync(new URL("../content/ROADMAP.md", import.meta.url), "utf8"), slugs);

test("reads month ranges", () => {
  assert.deepEqual(monthRange("Month 1"), [1, 1]);
  assert.deepEqual(monthRange("Months 2–3"), [2, 3]);
  assert.equal(monthRange("Soon"), null);
});

test("turns backticked slugs into project tokens", () => {
  const t = tokens("`rag/grounded-rag-abstention` MVP, see `EXPERIMENT_LOG.md`", new Set(slugs));
  assert.deepEqual(t[0], { type: "project", slug: "grounded-rag-abstention" });
  assert.deepEqual(t[2], { type: "code", value: "EXPERIMENT_LOG.md" });
});

test("parses the real roadmap into six months with projects", () => {
  assert.equal(roadmap.months.length, 6);
  assert.deepEqual(roadmap.months.map((m) => m.month), [1, 2, 3, 4, 5, 6]);
  assert.ok(roadmap.months.every((m) => m.focus.length > 0 && m.output.length > 0));
  assert.ok(roadmap.months[2].projects.includes("mcp-server-open-data"));
});

test("parses slots, the open-source track and the weekly rhythm", () => {
  assert.equal(roadmap.slots.length, 6);
  assert.ok(roadmap.slots.every((s) => s.primary.some((t) => t.type === "project")));
  assert.equal(roadmap.openSource.length, 3);
  assert.deepEqual(roadmap.months[0].openSource.range, [1, 1]);
  assert.equal(roadmap.rhythm.length, 3);
  assert.ok(roadmap.tip.length > 0);
});
