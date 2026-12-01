# Tabular Foundation Models vs Gradient Boosting

**Level:** ⭐⭐ · **Role:** Data Scientist · **Estimate:** 2–3 weeks

Tabular data finally has its "foundation model moment": models such as **TabPFN-2.5, TabICL and TabDPT** predict on a new table **in context, with no training or tuning**, and report strong wins over default XGBoost on small and medium datasets. Test that claim honestly on public benchmarks and on a realistic business problem. The key question: **when should a data scientist reach for a tabular foundation model instead of a tuned gradient-boosting model?**

## Why it matters
- Gradient boosting has dominated tabular ML for a decade. A credible, independent comparison is exactly what hiring managers want a DS to be able to do.
- It covers the whole DS toolkit: benchmarking, statistics, calibration, interpretability, fairness and deployment cost.
- Results are cheap to produce: most runs fit on a laptop or a single free GPU.

## Skills demonstrated
Benchmark design, cross-validation and repeated splits, hyperparameter tuning (Optuna), statistical comparison across many datasets (critical-difference diagrams, Wilcoxon), probability calibration, SHAP-style explanations, fairness metrics, latency/memory profiling.

## Scope
**MVP**
- Models: TabPFN (current version), one more tabular FM (TabICL or TabDPT), **XGBoost, LightGBM, CatBoost** (default and tuned), logistic/linear baseline.
- Data: a subset of **TabArena** or OpenML-CC18 datasets (classification + regression, varied size), plus one end-to-end business case (e.g. churn or credit default).
- Metrics: ROC-AUC / log-loss / RMSE, calibration (ECE), fit + predict time, memory.
- Comparison across datasets with ranks and a critical-difference diagram.
- A decision guide: "use X when n < ..., features ..., latency budget ..."

**Stretch**
- Fairness check across sensitive groups (in-context learners can inherit dataset bias differently).
- Behaviour at the edges: >100k rows, many categorical features, missing values, distribution shift.
- Ensembles: FM + boosting stacked.
- Serve the best model behind an API and measure real inference cost.

## Architecture
```
Benchmark datasets (TabArena / OpenML)  +  business case
        │
  repeated CV splits ─► models: TabPFN · TabICL · XGB · LGBM · CatBoost (default/tuned)
        │
  metrics + time + memory ─► rank analysis ─► decision guide + report
```

## Tech stack
`tabpfn`, `tabicl`, XGBoost, LightGBM, CatBoost, scikit-learn, Optuna, OpenML / TabArena, `autorank` or `scikit-posthocs`, SHAP, Fairlearn, MLflow.

## Milestones
1. **Week 1:** Benchmark harness, baselines, dataset selection fixed in advance.
2. **Week 2:** Foundation models, tuning budget for boosting, full runs.
3. **Week 3:** Statistics, calibration, business case, decision guide, write-up.

## Evaluation
| Metric | Notes |
|---|---|
| Mean rank & win rate vs tuned boosting | Across datasets, with significance |
| Calibration (ECE, log-loss) | Do probabilities mean what they say? |
| Total time (tune + fit + predict) | Including the tuning budget for boosting |
| Peak memory / GPU need | Practical constraints |
| Business metric on the case study | e.g. expected profit at the chosen threshold |

## Common pitfalls
- Comparing a foundation model with *default* boosting only. Include a fair tuning budget.
- Ignoring licenses: some tabular FM weights restrict commercial use. Check before recommending.
- Test-set leakage through preprocessing fitted on all data.
- Declaring a winner from a handful of datasets.

## Open-source angle
- Release the harness so new tabular models can be added with one config file.
- Submit results or fixes to TabArena / the model repos.
- Publish the decision guide as a blog post with all raw results.

## How to present it
- **CV:** "Benchmarked tabular foundation models vs tuned gradient boosting on N datasets; FM won X% under 10k rows with zero tuning, boosting won above Y rows; produced a model-selection guide."

## References
- TabPFN-2.5 technical report (Prior Labs, 2025) and TabPFN v2 (Nature, 2025)
- TabICL, TabDPT papers
- TabArena living benchmark
- Related: `data-science-ml/fraud-anomaly-detection`
