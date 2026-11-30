# Open-Source Playbook

How to make your portfolio visibly part of the global open-source ecosystem, not just a pile of private-looking repos.

## 1. Choose a license on purpose
| Situation | License |
|---|---|
| Default for code | MIT or Apache-2.0 (Apache-2.0 adds an explicit patent grant) |
| You want improvements to stay open | AGPL-3.0 / GPL-3.0 (limits corporate adoption) |
| Dataset you created | CC BY 4.0 (or CC0) |
| Model weights you fine-tuned | Follow the **base model's license** first; then pick a compatible one |

Always check upstream licenses: some datasets are non-commercial, some models restrict redistribution or use of outputs for training, and some APIs forbid it in their terms.

## 2. Make a repo others can use
- A README that lets someone run it in under 5 minutes
- `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, issue templates, PR template
- CI that runs lint and tests on every PR
- 3–5 labeled `good first issue` tickets
- Semantic versioning, tagged releases, and a `CHANGELOG.md`
- Responsible secrets handling (`.env.example`, secret scanning)

## 3. Release artifacts, not just code
| Artifact | Where | Notes |
|---|---|---|
| Python package | PyPI (`uv build && uv publish`) | Use Trusted Publishing from GitHub Actions |
| MCP server | PyPI / npm + MCP registries | Document install for several clients |
| Dataset / benchmark | Hugging Face Hub | Include a `DATASET_CARD.md` |
| Model | Hugging Face Hub | Include a `MODEL_CARD.md` and eval results |
| Demo | HF Spaces / Streamlit Cloud / Vercel | Link it at the top of the README |

## 4. Contribute upstream
Contributing to libraries you actually use is one of the strongest signals you can send.

1. **Pick** 3–5 projects from your stack (vLLM, LangGraph, Qdrant, MLflow, Ragas, scikit-learn, Hugging Face libraries, DoWhy/EconML, ...).
2. **Read** `CONTRIBUTING.md`, recent merged PRs, and the maintainers' review style.
3. **Start small:** docs fixes, typos in examples, missing tests, reproducible bug reports with a minimal repro.
4. **Move up:** fix a labeled `good first issue`, add an example/notebook, improve error messages, add a small feature after discussing it in an issue.
5. **Ask before big changes.** Open an issue or discussion first; maintainers are busy and prefer aligned proposals.
6. **Disclose AI assistance** if the project asks for it, and make sure you understand and can defend every line you submit. Never submit unreviewed generated code.

Realistic target: 2 merged small PRs within 3 months, 1 meaningful contribution within 6.

## 5. Find places to contribute
- GitHub search: `label:"good first issue" language:Python` plus the library name
- Issues in your own projects' dependencies that you hit while building
- Benchmarks and eval suites (lm-evaluation-harness, MTEB, GIFT-Eval, BIRD) accept new tasks and results
- Hugging Face model/dataset repos: fix cards, add evals, submit missing configs
- Community events: Hacktoberfest, Google Summer of Code, Outreachy, LFX Mentorship

## 6. Show it on your profile
- Pin your best 6 repos; keep the rest archived or private
- Link merged upstream PRs in your README or CV ("Merged: improve X in <project>, #1234")
- Write the case study and link repo, demo, dataset and model together

## 7. Etiquette
- Be patient and polite; maintainers are volunteers or have day jobs
- Follow the project's style, tests and commit conventions
- Respond to review comments quickly; do not abandon PRs
- Credit others, cite sources, and respect licenses
