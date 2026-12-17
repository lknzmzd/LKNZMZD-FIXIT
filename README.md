# LKNZMZD FIXIT v0.1.0

A local-first, safety-first technical troubleshooting prototype.

## Run locally

Requires Python 3 for the development server (no dependencies).
From the repository root:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000. On Windows, use `py` if `python` is unavailable.

## Test

Node.js 18+:
```sh
node --test tests/engine.test.mjs
```

## Current scope
- Equipment intake and symptom description.
- Local photo preview (JPEG/PNG/WebP, 8 MB maximum); **no image analysis**.
- Conservative English-language keyword rules and explicit danger screening, defaulting to unknown.
- Possible causes, non-invasive next steps, unverified parts candidates and downloadable JSON report.
- No uploads, persistent storage, third-party APIs, accounts or telemetry.

## Limits
A negative keyword screen cannot establish safety; spelling, language, unknown hazards and model-specific issues may evade it. Rules are illustrative, not professionally validated, and not a substitute for manufacturer support. Do not use for emergency decisions, hazardous repairs or purchasing parts without compatibility verification. No license grant is currently specified.

See [roadmap](docs/ROADMAP.md).
