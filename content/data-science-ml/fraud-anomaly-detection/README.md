# 🕵️ Fraud Detection with Cost-Based Thresholds

> Fraud detection with temporal validation, the right metrics for imbalanced data, thresholds that minimize business cost, and SHAP for investigators.

> **Built:** [fraud-anomaly-detection](https://github.com/MAJIIDMN/fraud-anomaly-detection) on the ULB credit-card data (284,807 transactions) with a temporal split: gradient boosting reaches PR-AUC 0.775, cost-based thresholds lower the total cost, and unsupervised detectors reach only 0.03. It runs on [tabkit](https://github.com/MAJIIDMN/tabkit).

## Results (temporal test set)
| Model | PR-AUC | Recall @ 1% FPR | Precision@N | Total cost |
|---|---|---|---|---|
| Logistic regression | | | | |
| Isolation Forest | | | | |
| LightGBM | | | | |
| LightGBM + velocity features | | | | |

## Threshold
| Threshold | Missed fraud | False declines | Total cost |
|---|---|---|---|
| 0.5 (default) | | | |
| Cost-optimal | | | |

![shap](docs/images/shap_example.png)

## Reproduce
```bash
uv sync && make data && make train && make eval && make app
```
