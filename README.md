# Self-Building Website

A Vercel-deployable starter for a website that mutates its own rendered HTML through chat feedback and scheduled browser observations.

## Current slice

- React + Vite frontend
- Minimal chat chrome
- Main canvas rendered from an HTML string with `dangerouslySetInnerHTML`
- Hidden screenshot capture hook using `html2canvas`
- 10-second reasoning overlay before swapping the HTML
- Vercel serverless `/api/evolve` stub so the deployed site can already revise itself

## Local development

```bash
npm install
npm run dev
```

## Deploy

```bash
vercel --prod
```

## Next architecture step

Replace `api/evolve.js` with a real worker boundary:

1. Store versions and threads in MongoDB Atlas or another persistent store.
2. Send `{ html, screenshot, message, mode }` to the chosen LLM SDK.
3. Require structured JSON: `{ html, reasoning, summary, playwrightTests }`.
4. Run Playwright checks before accepting the revision.
5. Rotate threads after the context budget is reached.
