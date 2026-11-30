# Video Understanding & Moment Search

**Level:** ⭐⭐ · **Role:** AI Engineer · **Estimate:** 3 weeks

A system that indexes long videos (lectures, podcasts, meetings, conference talks, tutorials) so users can **search for moments** ("the part where the speaker explains inflation"), get **chapter summaries** and ask questions with clickable timestamps.

## Why it matters
- Video is abundant but hard to search. It is an easy-to-understand multimodal use case that demos well.
- It combines audio (ASR), vision (VLM/CLIP) and retrieval.

## Skills demonstrated
ASR with timestamps, scene/shot detection, multimodal embeddings, temporal chunking, retrieval + reranking, VLM captioning, temporal evaluation (IoU of moments).

## Scope
**MVP**
- Ingest videos (Creative Commons, public-domain, or your own: e.g. open conference talks, NASA or Blender Foundation videos, MIT OpenCourseWare).
- Timestamped transcription (faster-whisper, word-level).
- Segmentation: by scene (PySceneDetect) + by topic from the transcript.
- Index: text embeddings of the transcript + keyframe captions (VLM) per segment.
- Features: moment search, automatic chapter summaries, QA with timestamps.
- UI: a video player that jumps to the result's timestamp.

**Stretch**
- Visual embeddings (SigLIP/CLIP) for visual queries ("when the chart slide appears").
- Native video VLMs (Qwen-VL / Gemini) compared with the keyframe-caption pipeline.
- Diarization (who is speaking) with pyannote.

## Tech stack
faster-whisper / WhisperX, PySceneDetect, ffmpeg, a VLM (local Qwen-VL or an API), SigLIP/CLIP, Qdrant, FastAPI + a simple frontend (or Gradio), pyannote (stretch).

## Milestones
1. **Week 1:** Ingest pipeline (ASR + scenes + keyframe captions) for 10–20 videos.
2. **Week 2:** Index + moment search + chapter summaries; moment eval set.
3. **Week 3:** Player UI, multimodal-vs-text-only experiments, report.

## Evaluation
| Metric | Notes |
|---|---|
| Moment retrieval Recall@k (IoU ≥ 0.5) | Retrieved moments overlap the annotation |
| Text-only vs text+visual | Ablation |
| ASR WER | Transcript quality per language |
| Processing time per video hour & cost | Operations |

Build an eval set of 50–100 queries with annotated answer time ranges.

## Common pitfalls
- Downloading copyrighted videos without permission; use CC or your own.
- Segments so long that timestamps are imprecise.
- VLM cost per frame is high; sample keyframes per scene, not per second.

## Open-source angle
- Release the annotated moment-retrieval eval set (for CC videos) on Hugging Face.
- Package the ingest pipeline as a CLI (`video-index`) with a plugin interface for new models.
- Contribute fixes or examples to WhisperX or PySceneDetect.

## How to present it
- **CV:** "Built a video moment search engine (Whisper + VLM + Qdrant) over N hours of content; Recall@5 X% (IoU≥0.5), +Y points with visual signals."

## References
- Moment retrieval benchmarks: QVHighlights, Charades-STA
- WhisperX, PySceneDetect documentation
