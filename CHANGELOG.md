# Changelog

## 0.2.0 — 2026-12-29

- Read per-model credit surcharges from `models.list()` through `model_surcharges`.
- Use Grok in live visibility checks and raw prompt runs. Save prompt history with an optional `brand_id`.
- Update credit estimates in the documentation for groups of three engines, model tiers and web search.
- Mark legacy tracker endpoints as retired. Use the reports API for recurring checks.

## 0.1.0 — 2026-09-20

- Initial Trackee Python SDK based on the PostPeer Python architecture.
- Typed synchronous and asynchronous clients for all 50 OpenAPI operations.
- HTTPX transport, configurable retries, typed errors, and Pydantic models.
- Reproducible code generation, validation tests, and package CI.
