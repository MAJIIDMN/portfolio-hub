# 🎬 Video Moment Search

> Search moments in long videos with natural language, get chapter summaries, and jump straight to the timestamp.

![demo](docs/images/demo.gif)

## Results (N queries, M hours of video)
| Signal | Recall@1 | Recall@5 | mIoU |
|---|---|---|---|
| Transcript only | | | |
| Transcript + visual captions | | | |
| + Visual embeddings | | | |

## Pipeline
ASR (timestamps) → scene detection → keyframe captions → index → retrieval → player

## Run
```bash
uv sync && make ingest VIDEO=path/to/video.mp4 && make serve
```
