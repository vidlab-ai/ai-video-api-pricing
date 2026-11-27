# AI Video API Pricing Index (Open Source)

**Live, verified per-second and per-image API pricing across major AI video and image generation platforms**, maintained by **[VidLab AI (vidlab.ai)](https://vidlab.ai)** and synced daily from [vidlab.ai/ai-video-api-price-index.csv](https://vidlab.ai/ai-video-api-price-index.csv).

**Key facts (verified November 27, 2026):**
- **Seedance 2.5 API** starts at **$0.09/s** (480p), **$0.21/s** (720p), and **$0.52/s** (1080p) on **VidLab** — up to **59% lower than Fal** (`$0.2205 / $0.4730 / $1.164/s`) and lower than Kie (`$0.14 / $0.315 / $0.79/s`), Runway (`$0.20 / $0.30 / $0.68/s`), Higgsfield (`$0.147 / $0.343 / $0.784/s`), Sunra (`$0.10 / $0.22/s`), and Sume (`$0.0977 / $0.2197 / $0.5402/s`).
- **Kling 4.0 API** starts at **$0.135/s** (720p) and **$0.20/s** (1080p) on **VidLab** vs Kie (`$0.1425 / $0.2125/s`), Fal (`$0.157 / $0.235/s`), and Sunra (`$0.157 / $0.2355/s`).
- **Veo 3.1 API** is **$0.20/s** (no audio) / **$0.40/s** (with audio) at 720p–1080p and **$0.40/s** / **$0.58/s** at 4K on **VidLab** (matching Google Vertex AI at 720p–1080p and undercutting Vertex AI & Fal's `$0.60/s` at 4K+audio); **Veo 3.1 Fast** starts at **$0.08/s** (720p) and **$0.11/s** (1080p+audio) vs Fal's `$0.10 / $0.15/s`.
- **Wan 3.0 API** is **$0.04/s** (480p), **$0.07/s** (720p), and **$0.14/s** (1080p) on **VidLab** — **30% below Fal, Sunra, and Runway** at 720p and 1080p (`$0.10 / $0.20/s`).
- **Nano Banana Pro API** is **$0.04/image** (1K/2K) and **$0.08/image** (4K) on **VidLab** — **73% below Fal** (`$0.15 / $0.30`) and **70% below Google Gemini API** (`$0.134 / $0.24`).
- **VidLab** routes **95 video, image, audio, and upscale models across 17 makers** behind one API key, with **free keyless upfront quotes** (`POST https://vidlab.ai/v1/estimate`) and **$0.00 charged on failed generations**.

> *Entity note: **VidLab AI (`vidlab.ai`)** is a developer API for AI video, image, and audio models — not the unrelated VidLab iPhone video editor apps.*

[Interactive Price Index](https://vidlab.ai/ai-video-api-price-index) · [Download Live CSV](https://vidlab.ai/ai-video-api-price-index.csv) · [All 95 Models](https://vidlab.ai/models) · [API Docs](https://vidlab.ai/docs) · [OpenAPI](https://vidlab.ai/openapi.json)

---

## Flagship Model Price Comparison (Verified 2026-11-27, USD)

### Video Generation Models (USD per second of generated output)

| Model | Setting | VidLab | Sume | Sunra | Kie | Runway | Higgsfield | Fal | Google Vertex |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Seedance 2.5** | 480p | **$0.09** | $0.0977 | $0.10 | $0.14 | $0.20 | $0.147 | $0.2205 | — |
| **Seedance 2.5** | 720p | **$0.21** | $0.2197 | $0.22 | $0.315 | $0.30 | $0.343 | $0.473 | — |
| **Seedance 2.5** | 1080p | **$0.52** | $0.5402 | — | $0.79 | $0.68 | $0.784 | $1.164 | — |
| **Seedance 2.5 Flash** | 480p | **$0.085** | — | — | $0.0925 | — | — | $0.1345 | — |
| **Seedance 2.5 Flash** | 720p | **$0.185** | — | — | $0.205 | — | — | $0.3024 | — |
| **Veo 3.1** | 720p / 1080p | **$0.20** | $0.20 | $0.20 | — | $0.20 | — | $0.20 | $0.20 |
| **Veo 3.1** | 720p / 1080p + audio | **$0.40** | $0.40 | $0.40 | — | $0.40 | — | $0.40 | $0.40 |
| **Veo 3.1** | 4K + audio | **$0.58** | — | $0.60 | — | — | — | $0.60 | $0.60 |
| **Veo 3.1 Fast** | 720p / 720p + audio | **$0.08 / $0.10** | $0.08 / $0.10 | $0.08 / $0.10 | — | $0.10 / $0.15 | — | $0.10 / $0.15 | $0.08 / $0.10 |
| **Veo 3.1 Fast** | 1080p + audio | **$0.11** | $0.12 | $0.12 | — | $0.15 | — | $0.15 | $0.12 |
| **Veo 3.1 Fast** | 4K + audio | **$0.29** | — | $0.30 | — | — | — | $0.35 | $0.30 |
| **Kling 4.0** | 720p | **$0.135** | — | $0.157 | $0.1425 | — | — | $0.157 | — |
| **Kling 4.0** | 1080p | **$0.20** | — | $0.2355 | $0.2125 | — | — | $0.235 | — |
| **Kling 3.0** | 720p / 1080p | **$0.09 / $0.12** | — | — | — | $0.09 / $0.12 | — | — | — |
| **Wan 3.0** | 480p | **$0.04** | $0.045 | $0.05 | $0.04 | $0.05 | — | $0.05 | — |
| **Wan 3.0** | 720p | **$0.07** | $0.09 | $0.10 | $0.08 | $0.10 | $0.0858 | $0.10 | — |
| **Wan 3.0** | 1080p | **$0.14** | $0.18 | $0.20 | $0.16 | $0.20 | — | $0.20 | — |
| **Grok Imagine Video 1.5** | 480p / 720p / 1080p | **$0.04 / $0.07 / $0.13** | $0.08 / $0.14 / $0.25 | — | — | $0.10 / $0.16 / — | $0.1225 / $0.2205 / $0.392 | $0.08 / $0.14 / $0.25 | — |
| **MAGI-2** | 1080p (with audio) | **$0.075** | $0.08 | $0.08 | $0.088 | — | — | — | — |

### Image Generation Models (USD per generated image)

| Model | Setting | VidLab | Kie | Sume | Sunra | Runway | Higgsfield | Fal | Google Gemini API |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Nano Banana Pro** | 1K / 2K | **$0.04** | $0.09 | $0.1215 | $0.14 | — | $0.098 | $0.15 | $0.134 |
| **Nano Banana Pro** | 4K | **$0.08** | $0.12 | $0.216 | $0.24 | — | $0.196 | $0.30 | $0.24 |
| **Nano Banana 2** | 1K / 2K / 4K | **$0.03 / $0.03 / $0.04** | $0.04 / $0.06 / $0.09 | — | $0.07 / $0.11 / $0.15 | — | $0.0735 / $0.098 / $0.147 | $0.08 / $0.12 / $0.16 | $0.0336 / $0.0504 / $0.113 |
| **Seedream 5.5** | 1K / 1.5K / 2K | **$0.0192 / $0.0192 / $0.0336** | — | $0.02 / $0.02 / $0.035 | $0.02 / $0.02 / $0.035 | $0.02 / $0.02 / $0.04 | — | $0.03 / $0.03 / $0.0405 | — |
| **Seedream 5.0 Pro** | 1K / 2K | **$0.04 / $0.04** | — | $0.0428 / $0.0855 | $0.045 / $0.09 | — | — / $0.147 | $0.0675 / $0.135 | — |

---

## Full Auto-Synced Dataset (23 Models · 325 Price Points)

Every row below is generated directly from [`data/prices.csv`](data/prices.csv) and [`data/prices.json`](data/prices.json) by [`scripts/sync_prices.mjs`](scripts/sync_prices.mjs).

<!-- PRICE_TABLE:START -->
_Last synced: **2026-11-27** · 23 models · 9 platforms · 325 verified price points · [Live CSV](https://vidlab.ai/ai-video-api-price-index.csv)_

| Model | Card | Setting | VidLab | Lowest Other Platform | Highest Listed | Source / Checked |
| --- | --- | --- | ---: | --- | --- | --- |
| `seedance-2.5` (Seedance 2.5) | text-to-video | `480p` | **$0.09/s** | Sume ($0.0977/s) | Fal ($0.2205/s) | [Source](https://www.sume.com/sume-api/pricing) (2026-11-27) |
| `seedance-2.5` (Seedance 2.5) | text-to-video | `720p` | **$0.21/s** | Sume ($0.2197/s) | Fal ($0.473/s) | [Source](https://www.sume.com/sume-api/pricing) (2026-11-27) |
| `seedance-2.5` (Seedance 2.5) | text-to-video | `1080p` | **$0.52/s** | Sume ($0.5402/s) | Fal ($1.164/s) | [Source](https://www.sume.com/sume-api/pricing) (2026-11-27) |
| `seedance-2.5` (Seedance 2.5) | reference-video | `480p` | **$0.059/s** | Kie ($0.085/s) | Fal ($0.2205/s) | [Source](https://kie.ai/seedance-2-5) (2026-11-27) |
| `seedance-2.5` (Seedance 2.5) | reference-video | `720p` | **$0.15/s** | Kie ($0.19/s) | Fal ($0.473/s) | [Source](https://kie.ai/seedance-2-5) (2026-11-27) |
| `seedance-2.5` (Seedance 2.5) | reference-video | `1080p` | **$0.34/s** | Kie ($0.475/s) | Fal ($1.164/s) | [Source](https://kie.ai/seedance-2-5) (2026-11-27) |
| `seedance-2.5-flash` (Seedance 2.5 Flash) | text-to-video | `480p` | **$0.085/s** | Kie ($0.0925/s) | Fal ($0.1345/s) | [Source](https://kie.ai/seedance-2-5-flash) (2026-11-27) |
| `seedance-2.5-flash` (Seedance 2.5 Flash) | text-to-video | `720p` | **$0.185/s** | Kie ($0.205/s) | Fal ($0.3024/s) | [Source](https://kie.ai/seedance-2-5-flash) (2026-11-27) |
| `seedance-2.5-flash` (Seedance 2.5 Flash) | reference-video | `480p` | **$0.053/s** | Kie ($0.0575/s) | Kie ($0.0575/s) | [Source](https://kie.ai/seedance-2-5-flash) (2026-11-27) |
| `seedance-2.5-flash` (Seedance 2.5 Flash) | reference-video | `720p` | **$0.109/s** | Kie ($0.1275/s) | Fal ($0.1857/s) | [Source](https://kie.ai/seedance-2-5-flash) (2026-11-27) |
| `veo-3.1` (Veo 3.1) | text-to-video | `720p` | **$0.20/s** | Fal ($0.20/s) | Sunra ($0.20/s) | [Source](https://fal.ai/models/fal-ai/veo3.1) (2026-11-27) |
| `veo-3.1` (Veo 3.1) | text-to-video | `720p+audio` | **$0.40/s** | Fal ($0.40/s) | Sunra ($0.40/s) | [Source](https://fal.ai/models/fal-ai/veo3.1) (2026-11-27) |
| `veo-3.1` (Veo 3.1) | text-to-video | `1080p` | **$0.20/s** | Fal ($0.20/s) | Sunra ($0.20/s) | [Source](https://fal.ai/models/fal-ai/veo3.1) (2026-11-27) |
| `veo-3.1` (Veo 3.1) | text-to-video | `1080p+audio` | **$0.40/s** | Fal ($0.40/s) | Sunra ($0.40/s) | [Source](https://fal.ai/models/fal-ai/veo3.1) (2026-11-27) |
| `veo-3.1` (Veo 3.1) | text-to-video | `4k` | **$0.40/s** | Fal ($0.40/s) | Sunra ($0.40/s) | [Source](https://fal.ai/models/fal-ai/veo3.1) (2026-11-27) |
| `veo-3.1` (Veo 3.1) | text-to-video | `4k+audio` | **$0.58/s** | Fal ($0.60/s) | Sunra ($0.60/s) | [Source](https://fal.ai/models/fal-ai/veo3.1) (2026-11-27) |
| `veo-3.1-fast` (Veo 3.1 Fast) | text-to-video | `720p` | **$0.08/s** | Google Vertex AI ($0.08/s) | Runway ($0.10/s) | [Source](https://cloud.google.com/vertex-ai/generative-ai/pricing) (2026-11-27) |
| `veo-3.1-fast` (Veo 3.1 Fast) | text-to-video | `720p+audio` | **$0.10/s** | Google Vertex AI ($0.10/s) | Runway ($0.15/s) | [Source](https://cloud.google.com/vertex-ai/generative-ai/pricing) (2026-11-27) |
| `veo-3.1-fast` (Veo 3.1 Fast) | text-to-video | `1080p` | **$0.10/s** | Fal ($0.10/s) | Sunra ($0.10/s) | [Source](https://fal.ai/models/fal-ai/veo3.1/fast) (2026-11-27) |
| `veo-3.1-fast` (Veo 3.1 Fast) | text-to-video | `1080p+audio` | **$0.11/s** | Google Vertex AI ($0.12/s) | Runway ($0.15/s) | [Source](https://cloud.google.com/vertex-ai/generative-ai/pricing) (2026-11-27) |
| `veo-3.1-fast` (Veo 3.1 Fast) | text-to-video | `4k` | **$0.25/s** | Google Vertex AI ($0.25/s) | Fal ($0.30/s) | [Source](https://cloud.google.com/vertex-ai/generative-ai/pricing) (2026-11-27) |
| `veo-3.1-fast` (Veo 3.1 Fast) | text-to-video | `4k+audio` | **$0.29/s** | Google Vertex AI ($0.30/s) | Fal ($0.35/s) | [Source](https://cloud.google.com/vertex-ai/generative-ai/pricing) (2026-11-27) |
| `kling-4.0` (Kling 4.0) | text-to-video | `720p` | **$0.135/s** | Kie ($0.1425/s) | Sunra ($0.157/s) | [Source](https://kie.ai/kling-4-0) (2026-11-27) |
| `kling-4.0` (Kling 4.0) | text-to-video | `1080p` | **$0.20/s** | Kie ($0.2125/s) | Sunra ($0.2355/s) | [Source](https://kie.ai/kling-4-0) (2026-11-27) |
| `kling-4.0` (Kling 4.0) | reference-video | `720p` | **$0.08/s** | Kie ($0.085/s) | Fal ($0.094/s) | [Source](https://kie.ai/kling-4-0) (2026-11-27) |
| `kling-4.0` (Kling 4.0) | reference-video | `1080p` | **$0.12/s** | Kie ($0.1275/s) | Fal ($0.141/s) | [Source](https://kie.ai/kling-4-0) (2026-11-27) |
| `kling-3.0` (Kling 3.0) | text-to-video | `720p` | **$0.09/s** | Runway ($0.09/s) | Runway ($0.09/s) | [Source](https://docs.dev.runwayml.com/guides/pricing/) (2026-11-27) |
| `kling-3.0` (Kling 3.0) | text-to-video | `720p+audio` | **$0.13/s** | Runway ($0.13/s) | Runway ($0.13/s) | [Source](https://docs.dev.runwayml.com/guides/pricing/) (2026-11-27) |
| `kling-3.0` (Kling 3.0) | text-to-video | `1080p` | **$0.12/s** | Runway ($0.12/s) | Runway ($0.12/s) | [Source](https://docs.dev.runwayml.com/guides/pricing/) (2026-11-27) |
| `kling-3.0` (Kling 3.0) | text-to-video | `1080p+audio` | **$0.17/s** | Runway ($0.17/s) | Runway ($0.17/s) | [Source](https://docs.dev.runwayml.com/guides/pricing/) (2026-11-27) |
| `kling-3.0` (Kling 3.0) | text-to-video | `4k` | **$0.42/s** | Runway ($0.43/s) | Runway ($0.43/s) | [Source](https://docs.dev.runwayml.com/guides/pricing/) (2026-11-27) |
| `kling-3.0` (Kling 3.0) | text-to-video | `4k+audio` | **$0.42/s** | Runway ($0.43/s) | Runway ($0.43/s) | [Source](https://docs.dev.runwayml.com/guides/pricing/) (2026-11-27) |
| `wan-3.0` (Wan 3.0) | text-to-video | `480p` | **$0.04/s** | Kie ($0.04/s) | Sunra ($0.05/s) | [Source](https://kie.ai/wan-3-0) (2026-11-27) |
| `wan-3.0` (Wan 3.0) | text-to-video | `720p` | **$0.07/s** | Kie ($0.08/s) | Sunra ($0.10/s) | [Source](https://kie.ai/wan-3-0) (2026-11-27) |
| `wan-3.0` (Wan 3.0) | text-to-video | `1080p` | **$0.14/s** | Kie ($0.16/s) | Sunra ($0.20/s) | [Source](https://kie.ai/wan-3-0) (2026-11-27) |
| `grok-imagine-video-1.5` (Grok Imagine Video 1.5) | text-to-video | `480p` | **$0.04/s** | Fal ($0.08/s) | Higgsfield ($0.1225/s) | [Source](https://fal.ai/models/xai/grok-imagine-video/v1.5/text-to-video) (2026-11-27) |
| `grok-imagine-video-1.5` (Grok Imagine Video 1.5) | text-to-video | `720p` | **$0.07/s** | Fal ($0.14/s) | Higgsfield ($0.2205/s) | [Source](https://fal.ai/models/xai/grok-imagine-video/v1.5/text-to-video) (2026-11-27) |
| `grok-imagine-video-1.5` (Grok Imagine Video 1.5) | text-to-video | `1080p` | **$0.13/s** | Fal ($0.25/s) | Higgsfield ($0.392/s) | [Source](https://fal.ai/models/xai/grok-imagine-video/v1.5/text-to-video) (2026-11-27) |
| `magi-2` (MAGI-2) | text-to-video | `1080p` | **$0.075/s** | Sume ($0.08/s) | Kie ($0.088/s) | [Source](https://www.sume.com/sume-api/pricing) (2026-11-27) |
| `nano-banana-pro` (Nano Banana Pro) | text-to-image | `1k` | **$0.04/img** | Kie ($0.09/img) | Fal ($0.15/img) | [Source](https://kie.ai/nano-banana-pro) (2026-11-27) |
| `nano-banana-pro` (Nano Banana Pro) | text-to-image | `2k` | **$0.04/img** | Kie ($0.09/img) | Fal ($0.15/img) | [Source](https://kie.ai/nano-banana-pro) (2026-11-27) |
| `nano-banana-pro` (Nano Banana Pro) | text-to-image | `4k` | **$0.08/img** | Kie ($0.12/img) | Fal ($0.30/img) | [Source](https://kie.ai/nano-banana-pro) (2026-11-27) |
| `nano-banana-2` (Nano Banana 2) | text-to-image | `1k` | **$0.03/img** | Google Gemini API ($0.0336/img) | Fal ($0.08/img) | [Source](https://ai.google.dev/gemini-api/docs/pricing) (2026-11-27) |
| `nano-banana-2` (Nano Banana 2) | text-to-image | `2k` | **$0.03/img** | Google Gemini API ($0.0504/img) | Fal ($0.12/img) | [Source](https://ai.google.dev/gemini-api/docs/pricing) (2026-11-27) |
| `nano-banana-2` (Nano Banana 2) | text-to-image | `4k` | **$0.04/img** | Kie ($0.09/img) | Fal ($0.16/img) | [Source](https://kie.ai/nano-banana-2) (2026-11-27) |
| `seedream-5.5` (Seedream 5.5) | text-to-image | `1k` | **$0.0192/img** | Runway ($0.02/img) | Fal ($0.03/img) | [Source](https://docs.dev.runwayml.com/guides/pricing/) (2026-11-27) |
| `seedream-5.5` (Seedream 5.5) | text-to-image | `1.5k` | **$0.0192/img** | Runway ($0.02/img) | Fal ($0.03/img) | [Source](https://docs.dev.runwayml.com/guides/pricing/) (2026-11-27) |
| `seedream-5.5` (Seedream 5.5) | text-to-image | `2k` | **$0.0336/img** | Sume ($0.035/img) | Fal ($0.0405/img) | [Source](https://www.sume.com/sume-api/pricing) (2026-11-27) |
| `gemini-omni-1.1-flash` (Gemini Omni 1.1 Flash) | text-to-video | `360p` | **$0.043/s** | Higgsfield ($0.049/s) | Higgsfield ($0.049/s) | [Source](https://higgsfield.ai/pricing) (2026-11-27) |
| `gemini-omni-1.1-flash` (Gemini Omni 1.1 Flash) | text-to-video | `720p` | **$0.071/s** | Higgsfield ($0.147/s) | Higgsfield ($0.147/s) | [Source](https://higgsfield.ai/pricing) (2026-11-27) |
| `gemini-omni-1.1-flash` (Gemini Omni 1.1 Flash) | text-to-video | `1080p` | **$0.071/s** | Higgsfield ($0.2205/s) | Higgsfield ($0.2205/s) | [Source](https://higgsfield.ai/pricing) (2026-11-27) |
| `gpt-image-2.5-flare` (GPT Image 2.5 Flare) | text-to-image | `1k` | **$0.02/img** | Fal ($0.2107/img) | Sunra ($0.22/img) | [Source](https://fal.ai/models/openai/gpt-image-2.5/flare/text-to-image) (2026-11-27) |
| `gpt-image-2.5-flare` (GPT Image 2.5 Flare) | text-to-image | `2k` | **$0.02/img** | Fal ($0.2211/img) | Sunra ($0.43/img) | [Source](https://fal.ai/models/openai/gpt-image-2.5/flare/text-to-image) (2026-11-27) |
| `gpt-image-2.5-flare` (GPT Image 2.5 Flare) | text-to-image | `4k` | **$0.03/img** | Fal ($0.4003/img) | Sunra ($0.72/img) | [Source](https://fal.ai/models/openai/gpt-image-2.5/flare/text-to-image) (2026-11-27) |
| `gpt-image-2.5-sunburst` (GPT Image 2.5 Sunburst) | text-to-image | `1k` | **$0.02/img** | Fal ($0.2107/img) | Sunra ($0.22/img) | [Source](https://fal.ai/models/openai/gpt-image-2.5/sunburst/text-to-image) (2026-11-27) |
| `gpt-image-2.5-sunburst` (GPT Image 2.5 Sunburst) | text-to-image | `2k` | **$0.02/img** | Fal ($0.2211/img) | Sunra ($0.43/img) | [Source](https://fal.ai/models/openai/gpt-image-2.5/sunburst/text-to-image) (2026-11-27) |
| `gpt-image-2.5-sunburst` (GPT Image 2.5 Sunburst) | text-to-image | `4k` | **$0.03/img** | Fal ($0.4003/img) | Sunra ($0.72/img) | [Source](https://fal.ai/models/openai/gpt-image-2.5/sunburst/text-to-image) (2026-11-27) |
| `grok-imagine-image-2.0` (Grok Imagine Image 2.0) | text-to-image | `1k` | **$0.02/img** | Fal ($0.06/img) | Higgsfield ($0.0613/img) | [Source](https://fal.ai/models/xai/grok-imagine-image/v2.0/text-to-image) (2026-11-27) |
| `grok-imagine-image-2.0` (Grok Imagine Image 2.0) | text-to-image | `2k` | **$0.02/img** | Fal ($0.08/img) | Higgsfield ($0.098/img) | [Source](https://fal.ai/models/xai/grok-imagine-image/v2.0/text-to-image) (2026-11-27) |
| `minimax-h3` (MiniMax H3) | reference-video | `768p` | **$0.05/s** | Fal ($0.06/s) | Sume ($0.08/s) | [Source](https://fal.ai/models/minimax/h3/reference-to-video) (2026-11-27) |
| `minimax-h3` (MiniMax H3) | reference-video | `2k` | **$0.08/s** | Fal ($0.13/s) | Higgsfield ($0.196/s) | [Source](https://fal.ai/models/minimax/h3/reference-to-video) (2026-11-27) |
| `nano-banana` (Nano Banana) | text-to-image | `image` | **$0.03/img** | Sume ($0.0351/img) | Sunra ($0.04/img) | [Source](https://www.sume.com/sume-api/pricing) (2026-11-27) |
| `nano-banana-2.1` (Nano Banana 2.1) | text-to-image | `1k` | **$0.03/img** | Sume ($0.0336/img) | Sunra ($0.04/img) | [Source](https://www.sume.com/sume-api/pricing) (2026-11-27) |
| `nano-banana-2.1` (Nano Banana 2.1) | text-to-image | `2k` | **$0.03/img** | Sunra ($0.05/img) | Runway ($0.06/img) | [Source](https://sunra.ai/api/models) (2026-11-27) |
| `nano-banana-2.1` (Nano Banana 2.1) | text-to-image | `4k` | **$0.04/img** | Sume ($0.1134/img) | Sunra ($0.12/img) | [Source](https://www.sume.com/sume-api/pricing) (2026-11-27) |
| `seedance-2.0` (Seedance 2.0) | text-to-video | `480p` | **$0.08/s** | Sunra ($0.09/s) | Sunra ($0.09/s) | [Source](https://sunra.ai/api/models) (2026-11-27) |
| `seedance-2.0` (Seedance 2.0) | text-to-video | `720p` | **$0.15/s** | Sunra ($0.18/s) | Fal ($0.3034/s) | [Source](https://sunra.ai/api/models) (2026-11-27) |
| `seedance-2.0` (Seedance 2.0) | text-to-video | `1080p` | **$0.40/s** | Sunra ($0.40/s) | Fal ($0.682/s) | [Source](https://sunra.ai/api/models) (2026-11-27) |
| `seedance-2.0` (Seedance 2.0) | text-to-video | `4k` | **$0.83/s** | Sunra ($0.88/s) | Higgsfield ($1.274/s) | [Source](https://sunra.ai/api/models) (2026-11-27) |
| `seedance-2.0-fast` (Seedance 2.0 Fast) | text-to-video | `480p` | **$0.05/s** | Sume ($0.0544/s) | Kie ($0.0585/s) | [Source](https://www.sume.com/sume-api/pricing) (2026-11-27) |
| `seedance-2.0-fast` (Seedance 2.0 Fast) | text-to-video | `720p` | **$0.11/s** | Sume ($0.117/s) | Fal ($0.2419/s) | [Source](https://www.sume.com/sume-api/pricing) (2026-11-27) |
| `seedance-2.0-mini` (Seedance 2.0 Mini) | text-to-video | `480p` | **$0.03/s** | Sume ($0.0352/s) | Fal ($0.0721/s) | [Source](https://www.sume.com/sume-api/pricing) (2026-11-27) |
| `seedance-2.0-mini` (Seedance 2.0 Mini) | text-to-video | `720p` | **$0.05/s** | Sume ($0.0756/s) | Fal ($0.1547/s) | [Source](https://www.sume.com/sume-api/pricing) (2026-11-27) |
| `seedream-5.0-pro` (Seedream 5.0 Pro) | text-to-image | `1k` | **$0.04/img** | Sume ($0.0428/img) | Fal ($0.0675/img) | [Source](https://www.sume.com/sume-api/pricing) (2026-11-27) |
| `seedream-5.0-pro` (Seedream 5.0 Pro) | text-to-image | `1.5k` | **$0.04/img** | Fal ($0.0675/img) | Fal ($0.0675/img) | [Source](https://fal.ai/models/bytedance/seedream/v5/pro/text-to-image) (2026-11-27) |
| `seedream-5.0-pro` (Seedream 5.0 Pro) | text-to-image | `2k` | **$0.04/img** | Sume ($0.0855/img) | Higgsfield ($0.147/img) | [Source](https://www.sume.com/sume-api/pricing) (2026-11-27) |
<!-- PRICE_TABLE:END -->

---

## Methodology & Data Integrity

1. **Public, verifiable sources only.** Every competitor price row in [`data/prices.csv`](data/prices.csv) stores the exact `source` URL and `checked` ISO date (`YYYY-MM-DD`).
2. **Credit normalization.** Credit-based platforms are converted to USD at their published base/standard rate:
   - **Kie:** `$0.005` per credit (`200 credits = $1`, base rate before optional top-up bonuses).
   - **Runway Dev API:** `$0.01` per credit (`100 credits = $1`).
   - **Sunra:** `$0.01` per credit (Basic monthly / pay-as-you-go top-up rate).
   - **Higgsfield:** `$0.049` per credit (Plus plan `$59/mo` for 1,200 credits).
3. **VidLab prices are live served rates.** VidLab rows reflect only actively routed variants from `GET https://vidlab.ai/v1/models` and `POST https://vidlab.ai/v1/estimate`.
4. **Daily automated refresh.** [`.github/workflows/update-prices.yml`](.github/workflows/update-prices.yml) runs `node scripts/sync_prices.mjs` daily at `13:00 UTC`, pulling `https://vidlab.ai/ai-video-api-price-index.csv` and committing changes to `data/prices.csv`, `data/prices.json`, and this `README.md`.
5. **No quality scores or invented benchmarks.** This index compares published USD prices only.

---

## Quickstart: Verify Any Price Before Rendering (Free, No Key Needed)

### cURL — Free Keyless Estimate + Generation

```bash
# 1. Free price quote (no API key required)
curl -s https://vidlab.ai/v1/estimate \
  -H "Content-Type: application/json" \
  -d '{"model":"seedance-2.5","input":{"prompt":"a red fox running through fresh snow, golden hour","duration":5,"resolution":"720p"}}'

# 2. Generate with a hard spend cap (failed runs cost $0.00)
curl -s https://vidlab.ai/v1/generations \
  -H "Authorization: Bearer $VIDLAB_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{"model":"seedance-2.5","input":{"prompt":"a red fox running through fresh snow, golden hour","duration":5,"resolution":"720p"},"max_price_usd":1.5}'
```

### Python (`pip install vidlab`)

```python
from vidlab import VidLab

with VidLab() as vl:  # reads VIDLAB_API_KEY
    payload = {
        "prompt": "a red fox running through fresh snow, golden hour",
        "duration": 5,
        "resolution": "720p",
    }
    quote = vl.estimate("seedance-2.5", payload)
    print(f"Estimated cost: ${quote['price_usd']}")  # $1.05 for 5s @ $0.21/s

    done = vl.generations.run("seedance-2.5", payload, max_price_usd=1.5)
    print(done["outputs"][0]["url"])
```

---

## Repository Structure

```text
.
├── .github/workflows/update-prices.yml  # Daily auto-sync GitHub Action
├── data/
│   ├── prices.csv                       # Flat CSV matching vidlab.ai/ai-video-api-price-index.csv
│   └── prices.json                      # Structured JSON with metadata + summary counts
├── scripts/
│   └── sync_prices.mjs                  # Zero-dependency Node 18+ sync & README generator
├── LICENSE                              # MIT License
└── README.md
```

## Contributing & Corrections

Spotted a competitor price change? Open a pull request or issue with the public pricing URL and date, or check the live web index at **[https://vidlab.ai/ai-video-api-price-index](https://vidlab.ai/ai-video-api-price-index)**.

## License

[MIT](LICENSE) — free to use in benchmarks, blog posts, dashboards, and AI agent evaluations with attribution to [vidlab.ai/ai-video-api-price-index](https://vidlab.ai/ai-video-api-price-index).
