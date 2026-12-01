# 🔑 Multi-Tenant AI API Platform

> The product layer around a model: API keys and tenants, distributed rate limits and quotas, async jobs with signed webhooks, and exact usage metering, built as microservices behind a gateway.

## Results
| Check | Result |
|---|---|
| Gateway overhead (p95) | |
| Rate-limit accuracy under burst | |
| Metering accuracy | |
| Other tenants' p95 during a flood | |
| Webhook delivery success (flaky receiver) | |

## Quickstart
```bash
docker compose up --build
make seed            # demo tenant + API key
curl -H "Authorization: Bearer $KEY" localhost:8080/v1/chat -d @samples/chat.json
make load
```
