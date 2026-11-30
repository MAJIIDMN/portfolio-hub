# 🌊 Real-Time Feature Platform

> Windowed features from an event stream for millisecond fraud scoring, with automatic checks of online vs offline feature consistency.

## Results
| Metric | Value |
|---|---|
| Feature freshness p95 | |
| Scoring latency p95 | |
| Throughput (events/s) | |
| Online vs offline skew | |

## Architecture
<!-- diagram -->

## Run
```bash
docker compose up -d          # redpanda, redis, processor, api
make produce RATE=2000        # send events
make train                    # point-in-time training
make skew-check
```
