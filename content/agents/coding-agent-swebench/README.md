# 🛠️ Coding Agent on SWE-bench

> A minimal, readable coding agent that turns GitHub issues into patches inside a Docker sandbox, evaluated on SWE-bench Verified with honest ablations.

![trajectory](docs/images/trajectory.gif)

## Results (N instances, SWE-bench Verified subset)
| Variant | Resolve rate | 95% CI | Avg steps | Cost / resolved |
|---|---|---|---|---|
| No tools (issue → patch) | | | 1 | |
| Agent, no test execution | | | | |
| Agent + test execution | | | | |
| Agent + reproduction test first | | | | |

Instance IDs: [`data/subset.txt`](data/subset.txt)

## Quickstart
```bash
uv sync && cp .env.example .env
make run INSTANCE=astropy__astropy-12907
make eval SUBSET=data/subset.txt
```
