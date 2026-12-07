# Verifiable ML Inference with Zero-Knowledge Proofs

**Level:** ⭐⭐⭐ · **Role:** ML Engineer / AI Engineer · **Estimate:** 3–4 weeks

Prove that **a specific model produced a specific output** without revealing the inputs or the weights, and verify that proof in a smart contract. Start with a small classifier (credit scoring, fraud flag or image class), generate zero-knowledge proofs of its inference with a zkML toolkit, and map the cost curve as the model grows. The key question: **what can you prove today, how fast, and at what cost compared with simply trusting the server?**

## Why it matters
- zkML moved from research toward use in 2026: proof systems became faster and post-quantum (for example Lattice Jolt), and LLM-scale provers appeared. Reports describe x402, ERC-8004 and zkML together as the base of an on-chain AI economy.
- "Prove your model ran honestly" is a natural fit for an AI/ML portfolio: it joins model work with cryptography and systems benchmarking.
- Most claims in this space are vague; a careful cost-versus-size study is genuinely useful.

## Skills demonstrated
Model export (ONNX), quantization for circuits, zkML toolchains (EZKL or Jolt Atlas), proving and verification keys, on-chain verifier contracts, privacy design (public vs private inputs), benchmarking proving time, memory and gas, ML accuracy under quantization.

## Scope
**MVP**
- Train a small model on a public dataset; export to ONNX; quantize for proving.
- Generate and verify proofs off-chain; deploy a verifier contract to a testnet and verify on-chain.
- Choose what is public (output, model hash) and what is private (input features).
- A size sweep: 3–5 model sizes; measure proving time, memory, proof size, verification gas and accuracy loss from quantization.
- **Baseline:** plain server inference with a signed response (trust the operator).

**Stretch**
- Compare two zkML stacks on the same models.
- Use the proof as the "validation" step for the agent marketplace in `web/agent-identity-reputation`.
- Prove a tiny transformer layer and extrapolate costs honestly.
- GPU proving vs CPU proving cost per proof.

## Architecture
```
Dataset ─► train ─► ONNX ─► quantize ─► circuit setup (keys)
Request (private input) ─► prover ─► output + proof
                                     │
              off-chain verify ◄─────┴─────► on-chain verifier contract (testnet)
Benchmark harness: model size × stack ─► time, memory, proof size, gas, accuracy
```

## Tech stack
PyTorch or scikit-learn, ONNX, EZKL and/or Jolt Atlas, Foundry for the verifier contract, an EVM L2 testnet, Python for benchmarking, optional GPU for proving.

## Milestones
1. **Week 1:** Model, ONNX export, first proof verified off-chain.
2. **Week 2:** On-chain verifier on testnet; public/private input design.
3. **Week 3:** Size sweep and benchmarks; quantization accuracy analysis.
4. **Week 4:** Second stack or agent integration (stretch), write-up.

## Evaluation
| Metric | Notes |
|---|---|
| Proving time and peak memory | Per model size, CPU and GPU if available |
| Proof size and verification time | Off-chain |
| Verification gas | On the chosen testnet/L2 |
| Accuracy change from quantization | vs float model |
| Cost per proof | Compute cost estimate vs value of the decision |

## Common pitfalls
- Claiming "privacy" while the input is a public input of the circuit.
- Proving a model nobody can link to a published hash, so the proof says nothing useful.
- Reporting proving time for the toy model only and implying it scales.
- Ignoring quantization: the proven model is not the float model you evaluated.

## Open-source angle
- Publish the benchmark harness and the size-sweep data.
- Contribute examples, docs or bug reports to the zkML toolkit you use.
- Write the cost study as a blog post with reproducible scripts.

## How to present it
- **CV:** "Generated zero-knowledge proofs of ML inference and verified them on-chain; mapped proving cost across N model sizes (X s and Y MB proof at Z parameters) with W% accuracy loss from quantization."

## References
- "The Definitive Guide to ZKML (2026)", ICME
- EZKL and Jolt documentation
- Hemi, "The Onchain AI Economy" (Oct 2026)
- Related: `web/agent-identity-reputation`, `finetuning-slm/on-device-edge-ai`, `mlops/llm-inference-optimization`
