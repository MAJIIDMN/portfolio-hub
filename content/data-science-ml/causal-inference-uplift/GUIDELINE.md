# Causal Inference & Uplift Modeling

**Level:** ⭐⭐⭐ · **Role:** Data Scientist · **Estimate:** 3–4 weeks

Answer a causal business question: **"Did this promotion/campaign actually increase purchases, and for whom?"** The project has two parts: (1) estimate average and heterogeneous effects with the right causal methods, (2) an **uplift model** to target only the customers who are truly influenced, plus an ROI simulation.

## Why it matters
- It is the DS skill with the highest business value and is **rare in portfolios** (most only show prediction).
- Separating correlation from impact is a mark of senior DS work; widely used in e-commerce, fintech and marketing.

## Skills demonstrated
Potential outcomes framework, DAGs & confounding, A/B test analysis, propensity scores (matching/IPW), doubly robust estimation, meta-learners (S/T/X/DR-learner), causal forests, uplift metrics (Qini, AUUC), sensitivity analysis, stakeholder communication.

## Scope
**MVP**
- **Part A: experimental data (RCT):** the **Hillstrom MineThatData** email campaign dataset or **Criteo Uplift**.
  - A/B analysis: average effect, CI, power.
  - Uplift models: T-learner, X-learner, DR-learner, causal forest → Qini curve.
  - A targeting policy: who gets the promotion, ROI vs sending to everyone.
- **Part B: observational data:** a dataset where treatment was not randomized (or a simulation from dataset A with artificial selection bias so the ground truth is known).
  - Draw the DAG, identify confounders.
  - Compare naive difference vs regression adjustment vs IPW vs doubly robust.
  - Sensitivity analysis (how strong must a hidden confounder be to flip the conclusion?).

**Stretch**
- Difference-in-differences / synthetic control on panel data (e.g. a policy change by region).
- CUPED for variance reduction in A/B tests.
- A "what-if" dashboard for stakeholders.

## Tech stack
DoWhy, EconML, CausalML, scikit-uplift, statsmodels, pandas, plotly, Streamlit.

## Milestones
1. **Week 1:** A/B analysis (Hillstrom/Criteo) + power analysis.
2. **Week 2:** Uplift models + Qini/AUUC + targeting policy + ROI.
3. **Week 3:** Observational part (semi-synthetic with ground truth) + sensitivity.
4. **Week 4:** A 1-page executive memo + dashboard + blog post.

## Evaluation
| Metric | Notes |
|---|---|
| ATE + CI | Average effect |
| Qini coefficient, AUUC | Uplift model quality |
| Incremental ROI of the targeting policy | vs send-to-all / random |
| Estimation bias (semi-synthetic) | Distance between estimate and true effect per method |

## Special deliverables
- An **executive memo** (1 page, business language): recommendation, impact, risks.
- A clean analysis notebook + `src/` module.

## Common pitfalls
- Evaluating an uplift model with ordinary accuracy/AUC; use Qini/AUUC.
- Controlling for post-treatment variables (bad controls).
- Causal claims from observational data without discussing assumptions and sensitivity.

## Open-source angle
- Contribute a tutorial, benchmark or bug fix to DoWhy, EconML or CausalML.
- Publish the semi-synthetic benchmark generator (known ground truth) as a small library so people can test estimators.
- Release the executive memo template and notebooks under a permissive license.

## How to present it
- **CV:** "Built uplift models (X-learner, causal forest) on 64k customers; the targeting policy raised incremental conversion per promo cost X× vs blasting everyone; validated causal estimators on semi-synthetic data (DR bias < Y%)."

## References
- *Causal Inference: The Mixtape* (Cunningham), *Causal Inference for the Brave and True* (Facure), both free online
- DoWhy, EconML, CausalML documentation
- Kohavi et al., *Trustworthy Online Controlled Experiments*
