# Nuxt test-utils + Vitest 5 repro

Minimal Nuxt 4.7.1 app scaffolded with `create nuxt` (minimal template), using
`@nuxt/test-utils@4.5.0` and `vitest@5.1.2` with `happy-dom`.

## Setup

Install dependencies (this also runs `nuxt prepare` via `postinstall`):

```bash
pnpm install
# or
npm install
```

## Test

```bash
pnpm test
# or
npm test
```

## Branch `repro/nuxt-e1005`

This branch adds `app/plugins/broken.client.ts`, a client plugin that throws
`Plugin initialization exploded`. The test still passes, while stderr only
prints `[NUXT_E1005]` without the underlying error message or stack trace.
