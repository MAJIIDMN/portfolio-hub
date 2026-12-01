# Vision-Language-Action Robot Policy

**Level:** ⭐⭐⭐ · **Role:** ML Engineer / AI Engineer · **Estimate:** 4 weeks

Fine-tune a small open **vision-language-action (VLA)** model, such as SmolVLA (~450M parameters), so it follows natural-language instructions to control a robot arm, **in simulation first** and optionally on a low-cost real arm. Compare it with a classic imitation-learning policy. The key question: **how much does language-conditioned pretraining help a small robot policy generalize to new instructions and scenes?**

## Why it matters
- Embodied AI is one of the fastest-moving areas, and open, affordable stacks (LeRobot, SmolVLA, SO-101 arms) now let individuals do real work in it.
- It extends a multimodal portfolio from "understand images" to "act in the world".
- No hardware is required: public simulation benchmarks and community datasets are enough for a strong project.

## Skills demonstrated
Robot-learning datasets (episodes, observations, actions), imitation learning (ACT / diffusion policy), VLA fine-tuning, simulation benchmarks, success-rate evaluation over many seeds, generalization tests, inference latency on consumer hardware.

## Scope
**MVP**
- Simulation benchmark: e.g. **LIBERO** or Meta-World tasks through LeRobot.
- **Baseline:** an imitation-learning policy (ACT or diffusion policy) trained per task.
- **VLA:** fine-tune a pretrained SmolVLA (or similar small VLA) on the same demonstrations.
- Evaluation over many episodes and seeds: success rate on seen tasks, **unseen instructions** (paraphrases) and **unseen scene variations** (object colour/position).
- Videos of successes and failures; a short failure taxonomy.

**Stretch**
- Real hardware: record 50 demonstrations on an SO-101 arm and deploy the fine-tuned policy.
- Asynchronous inference to hide model latency; measure control frequency.
- Data scaling curve: success vs number of demonstrations (10, 25, 50, 100).
- Upload your dataset and model to the Hugging Face Hub in LeRobot format.

## Architecture
```
Demonstrations (LeRobot dataset: images + state + actions + instruction)
        │
   ┌────┴─────────────┐
   │                  │
ACT / diffusion    SmolVLA fine-tune (vision + language → action chunks)
   │                  │
   └──► Simulator (LIBERO / Meta-World) ─► success rate · generalization · latency
```

## Tech stack
LeRobot, SmolVLA (or another open VLA), PyTorch, LIBERO / Meta-World / MuJoCo, Hugging Face Hub, Weights & Biases or Trackio; optional SO-101 arm.

## Milestones
1. **Week 1:** LeRobot setup, simulator, evaluate a released checkpoint to validate the pipeline.
2. **Week 2:** Train the imitation-learning baseline.
3. **Week 3:** Fine-tune the VLA; seen vs unseen evaluation.
4. **Week 4:** Data scaling or real-arm stretch, videos, report.

## Evaluation
| Metric | Notes |
|---|---|
| Success rate (seen tasks) | Over ≥50 episodes per task, several seeds |
| Success rate (unseen instructions / scenes) | Generalization |
| Demonstrations needed for X% success | Data efficiency |
| Inference latency and control Hz | On a consumer GPU / laptop |

## Common pitfalls
- Reporting a handful of lucky episodes. Use many episodes and report confidence intervals.
- Evaluating on the training scenes only.
- Underestimating setup time for simulators and GPU drivers; validate with a released checkpoint first.
- Real-robot safety: low speed limits and an emergency stop.

## Open-source angle
- Publish datasets and fine-tuned models in LeRobot format on the Hub.
- Contribute docs, examples or bug fixes to LeRobot.
- Share the evaluation script so others can reproduce the numbers.

## How to present it
- **CV:** "Fine-tuned a 450M-parameter VLA (SmolVLA) in LeRobot; X% success on unseen instructions vs Y% for an ACT baseline; runs at Z Hz on a consumer GPU."

## References
- SmolVLA paper and Hugging Face blog (2025)
- LeRobot library and documentation
- LIBERO benchmark; ACT and Diffusion Policy papers
