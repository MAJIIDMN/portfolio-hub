# 🔐 Verifiable ML Inference with Zero-Knowledge Proofs

> Prove that a specific model produced a specific output, keep the input private, and verify the proof in a smart contract, with a cost study across model sizes.

## Results
| Model size | Proving time | Peak memory | Proof size | Verify gas | Accuracy Δ (quantized) |
|---|---|---|---|---|---|
| Signed server response (baseline) | – | – | – | | 0 |
| Small | | | | | |
| Medium | | | | | |
| Large | | | | | |

## Quickstart
```bash
uv sync && uv run python train.py
uv run python prove.py --model models/small.onnx
forge script script/DeployVerifier.s.sol --rpc-url $TESTNET_RPC
```
