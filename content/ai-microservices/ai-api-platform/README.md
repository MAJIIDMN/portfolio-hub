# 🔑 Multi-Tenant AI API Platform

> The product layer around a model: API keys and tenants, distributed rate limits and quotas, async jobs with signed webhooks, and exact usage metering, built as microservices behind a gateway.

> **Built:** [ai-api-platform](https://github.com/MAJIIDMN/ai-api-platform) runs five services behind a gateway with scrypt-hashed keys, shared limits (a burst of 300 calls at 120/min let 122 to 124 through), durable jobs with signed webhooks (60 of 60 delivered with retries) and metering that matches the quota token for token. It uses a fake model on SQLite and runs on [gatewaykit](https://github.com/MAJIIDMN/gatewaykit).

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
