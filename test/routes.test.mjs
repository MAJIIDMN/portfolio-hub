import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveLink, routeForSource } from "../src/lib/routes.mjs";

test("maps project guides and drafts", () => {
  assert.equal(routeForSource("rag/grounded-rag-abstention/GUIDELINE.md"), "/projects/rag/grounded-rag-abstention/");
  assert.equal(routeForSource("rag/grounded-rag-abstention/README.md"), "/projects/rag/grounded-rag-abstention/readme/");
});

test("maps hub documents and templates", () => {
  assert.equal(routeForSource("README.md"), "/");
  assert.equal(routeForSource("ROADMAP.md"), "/roadmap/");
  assert.equal(routeForSource("_templates"), "/templates/");
  assert.equal(routeForSource("_templates/OPEN_SOURCE_PLAYBOOK.md"), "/templates/open-source-playbook/");
});

test("resolves relative links from the file that contains them", () => {
  assert.equal(resolveLink("README.md", "./rag/visual-document-rag"), "/projects/rag/visual-document-rag/");
  assert.equal(resolveLink("mlops/README.md", "./kubernetes-model-serving"), "/projects/mlops/kubernetes-model-serving/");
  assert.equal(resolveLink("README.md", "./index.html"), "/");
  assert.equal(resolveLink("ROADMAP.md", "./_templates/PROJECT_CHECKLIST.md#done"), "/templates/project-checklist/#done");
});

test("returns null for files that only exist in a built project repo", () => {
  assert.equal(resolveLink("rag/grounded-rag-abstention/README.md", "CONTRIBUTING.md"), null);
  assert.equal(resolveLink("rag/grounded-rag-abstention/README.md", "docs/RUNBOOK.md"), null);
  assert.equal(resolveLink("README.md", "../outside.md"), null);
});
