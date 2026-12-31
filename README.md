# Real or AI 🔍

Detect whether images, videos, or audio are AI-generated or human-created.

| Media | Provider | Model |
|---|---|---|
| **Image** | [Reality Defender](https://realitydefender.com) | Ensemble deepfake detector |
| **Video** | [DOSafe](https://dos.ai/dosafe) | 7-layer AI video pipeline |
| **Audio** | [Modulate](https://modulate.ai) | Velma-2 synthetic voice detection |

---

## Setup

### 1. Install

```bash
npm install
```

### 2. Get API keys

**Reality Defender** (image) — free tier: 50 scans/month
1. Sign up at [app.realitydefender.ai](https://app.realitydefender.ai)
2. Settings → Manage API Keys → Create
3. Set `REALITY_DEFENDER_API_KEY`

**DOSafe** (video) — free daily allowance
1. Visit [dos.ai/dosafe](https://dos.ai/dosafe) or [dosafe.io](https://dosafe.io)
2. Contact team for an API key with the `detect` scope
3. Set `DOSAFE_API_KEY`

**Modulate** (audio) — #1 on HuggingFace Speech Arena
1. Sign up at [console.modulate.ai](https://console.modulate.ai)
2. Copy API key from dashboard
3. Set `MODULATE_API_KEY`

### 3. Configure

```bash
cp .env.example .env.local
# Fill in your three API keys
```

### 4. Run

```bash
npm run dev      # → http://localhost:3000
npm run build    # production build
```

---

## Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Add all three env vars under **Vercel Dashboard → Settings → Environment Variables**.

---

## Notes

- Results are probabilistic — not definitive proof.
- Files are processed server-side and never stored permanently.
- All API keys are server-side only — never sent to the browser.
