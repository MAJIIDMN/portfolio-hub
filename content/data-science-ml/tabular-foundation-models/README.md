# 📊 Tabular Foundation Models vs Gradient Boosting

> An honest benchmark of in-context tabular models (TabPFN, TabICL) against tuned XGBoost, LightGBM and CatBoost, ending in a practical model-selection guide.

## Results (N datasets)
| Model | Mean rank | Win rate vs tuned CatBoost | ECE | Time (tune+fit+predict) |
|---|---|---|---|---|
| TabPFN | | | | |
| TabICL | | | | |
| CatBoost (tuned) | | – | | |
| XGBoost (tuned) | | | | |
| LightGBM (tuned) | | | | |

![critical difference](docs/images/cd_diagram.png)

## Quickstart
```bash
uv sync && make bench SUITE=configs/tabarena_lite.yaml && make report
```
