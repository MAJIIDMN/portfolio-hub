# Fraud & Anomaly Detection with Cost-Based Thresholds

**Level:** ⭐⭐ · **Role:** Data Scientist · **Estimate:** 3 weeks

Detect fraudulent transactions in heavily imbalanced data (fraud < 1%), focusing on what is often missed: **temporal validation**, **the right metrics**, **business-cost-based thresholds**, **explainability** for investigators and a comparison of supervised vs anomaly-detection approaches.

## Why it matters
- Fintech and e-commerce worldwide need fraud detection; it is one of the most relevant DS topics.
- Many fraud portfolios boast "99.9% accuracy", which is misleading. Doing it properly instantly looks mature.

## Skills demonstrated
Imbalanced learning, transaction feature engineering (velocity, per-entity aggregates), temporal validation, PR-AUC, cost-sensitive thresholding, calibration, SHAP, unsupervised anomaly detection, (stretch) graph features.

## Scope
**MVP**
- Datasets: **IEEE-CIS Fraud Detection** (Kaggle), **PaySim** (synthetic mobile money), or Credit Card Fraud (ULB).
- Feature engineering: transaction frequency per card/device in time windows, deviation from habits, etc. (no leakage!).
- Models: logistic regression baseline → LightGBM/XGBoost; compare class weights vs undersampling vs SMOTE.
- Anomaly detection comparisons: Isolation Forest, autoencoder.
- Threshold: define a cost matrix (loss from missed fraud vs cost of review/false decline) → pick the threshold that minimizes total cost.
- Probability calibration + per-transaction SHAP.

**Stretch**
- Graph features (card–device–merchant) or a GNN.
- Review-team capacity simulation (only N transactions/day can be reviewed) → precision@N.
- A real-time scoring API + investigator dashboard.

## Tech stack
pandas/polars, scikit-learn, LightGBM/XGBoost, imbalanced-learn, SHAP, PyOD (anomaly), Optuna, MLflow, Streamlit.

## Milestones
1. **Week 1:** EDA, temporal split, baseline, evaluation harness.
2. **Week 2:** Feature engineering + GBDT + imbalance techniques + anomaly detection.
3. **Week 3:** Cost-based threshold, calibration, SHAP, dashboard, report.

## Evaluation
| Metric | Notes |
|---|---|
| PR-AUC (not accuracy) | Primary for imbalance |
| Recall at a fixed FPR / precision@N | Limited review capacity |
| Total business cost at the optimal threshold | Real impact |
| Brier score / reliability diagram | Calibration |
| Performance stability by month | Drift |

## Common pitfalls
- A random split, so aggregate features leak from the future.
- SMOTE applied before the split.
- Reporting only accuracy or ROC-AUC.
- Using the default 0.5 threshold.

## Open-source angle
- Contribute a fix or benchmark to PyOD, imbalanced-learn or SHAP; or add a new detector with tests.
- Release the feature-engineering library (velocity/window features) as a reusable package.
- Publish the cost-based thresholding utilities as a small tested module.

## How to present it
- **CV:** "Built a LightGBM fraud model with velocity features on 590k transactions; PR-AUC X (vs Y baseline); a cost-based threshold cut estimated loss by Z% versus the default threshold; SHAP for investigators."

## References
- *Fraud Detection Handbook* (Le Borgne et al., free online, ULB)
- Winning solutions of IEEE-CIS Fraud Detection on Kaggle
- SHAP, imbalanced-learn documentation
