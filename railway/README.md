# Railway Setup (Ollama + API) for englishPWA

This folder adds a separate backend for production/mobile use, without changing your current local Netlify flow.

## What was added

- `railway/api/server.js`: HTTP API with `POST /api/conversation` and `GET /health`
- `railway/api/Dockerfile`: container for API service
- `railway/api/package.json`: start script
- `railway/api/.env.example`: API env template
- `railway/ollama/Dockerfile`: container for Ollama service
- `railway/ollama/entrypoint.sh`: starts Ollama and preloads models

## 1) Create Railway project

1. Open Railway dashboard.
2. Create a **new project**.
3. Connect this GitHub repo.

## 2) Add the Ollama service

1. New Service -> Deploy from Repo.
2. Service name: `ollama`.
3. Root Directory: `railway/ollama`.
4. Railway will build from `railway/ollama/Dockerfile`.
5. Add a **Volume** mounted at `/root/.ollama` (important for model persistence).
6. Set env var:
   - `OLLAMA_PRELOAD_MODELS=llama3.2:latest,deepseek-r1:latest`

Notes:
- First deploy can take time because models are pulled.
- Keep this service private (no public domain required).

## 3) Add the API service

1. New Service -> Deploy from Repo.
2. Service name: `api`.
3. Root Directory: `railway/api`.
4. Railway will build from `railway/api/Dockerfile`.
5. Set env vars:
   - `HOST=0.0.0.0`
   - `PORT=3000`
   - `CORS_ORIGIN=*` (replace with your real frontend domain later)
   - `OLLAMA_BASE_URL=http://ollama.railway.internal:11434`
   - `OLLAMA_CONVERSATION_MODEL=llama3.2:latest`
   - `OLLAMA_CONVERSATION_MODEL_FALLBACKS=llama3.2:latest,deepseek-r1:latest`
   - `OLLAMA_TIMEOUT_MS=12000`

## 4) Expose API publicly

1. Open `api` service settings.
2. Generate Railway domain (`*.up.railway.app`).
3. Verify health:
   - `GET https://<your-api-domain>/health`

Expected example response:

```json
{
  "ok": true,
  "service": "englishpwa-railway-api",
  "provider": "ollama"
}
```

## 5) Connect frontend to Railway API

You now have runtime override support in this project.

Edit `runtime-config.js` at project root and set:

```js
window.ENGLISH_PWA_CONVERSATION_API_URL = "https://<your-api-domain>/api/conversation";
```

If this line is not set, app uses local Netlify function as before.

## 6) Test end-to-end

Use this curl against Railway API:

```bash
curl -X POST "https://<your-api-domain>/api/conversation" \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"system","content":"You are a restaurant customer."},{"role":"user","content":"Good evening, do you have a reservation?"}]}'
```

Expected: JSON with `reply`, `modelUsed`, `provider: "ollama"`.

## 7) Hardening before sharing with others

- Set `CORS_ORIGIN` to your real frontend domain (not `*`).
- Keep Ollama service private.
- Add monitoring/log alerts in Railway.
- Consider reducing model size if latency/cost is high.

## Troubleshooting

- API returns `502 Network error while calling Ollama`:
  - Check `OLLAMA_BASE_URL` is `http://ollama.railway.internal:11434`
  - Verify `ollama` service is healthy and running.
- Slow first response:
  - Model cold start or still pulling.
- 404 on API:
  - Use exact path `POST /api/conversation`.

