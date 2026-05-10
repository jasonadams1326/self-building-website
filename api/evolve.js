const palettes = [
  { name: 'moss', accent: '#8fa66b', second: '#cf775f', wash: '#f5f3ee' },
  { name: 'cyan', accent: '#83b7bd', second: '#1f1f1f', wash: '#f3f7f6' },
  { name: 'clay', accent: '#cf775f', second: '#8fa66b', wash: '#fbf2ec' },
  { name: 'ink', accent: '#1f1f1f', second: '#83b7bd', wash: '#f7f4ec' },
];

function escapeHtml(value = '') {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function buildHtml({ message, mode, previousHtmlLength }) {
  const palette = palettes[Math.floor(Math.random() * palettes.length)];
  const timestamp = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'America/Chicago',
  });
  const direction =
    message?.trim() ||
    'Run a quiet autonomous pass: tighten hierarchy, rebalance rhythm, and leave a trace.';

  return `
<main class="generated-site" data-version="${Date.now()}" style="--accent:${palette.accent};--second:${palette.second};--wash:${palette.wash};background:linear-gradient(135deg,var(--wash),#fffdf8);">
  <section class="generated-hero">
    <div class="hero-kicker">${escapeHtml(mode)} revision · ${escapeHtml(timestamp)}</div>
    <h1 style="color:var(--accent)">Self-Building Website</h1>
    <p>
      ${escapeHtml(direction)}
    </p>
    <div class="hero-actions">
      <span>Palette: ${escapeHtml(palette.name)}</span>
      <span>HTML observed: ${previousHtmlLength.toLocaleString()} chars</span>
    </div>
  </section>

  <section class="generated-grid">
    <article>
      <span>capture</span>
      <h2>Browser memory</h2>
      <p>The page preserves the latest rendered HTML locally and ships it with each evolution request.</p>
    </article>
    <article>
      <span>reason</span>
      <h2>Change notes</h2>
      <p>Every revision stages an explanation before replacing the visible HTML.</p>
    </article>
    <article>
      <span>next</span>
      <h2>LLM adapter</h2>
      <p>The API boundary is ready for Claude, OpenAI, or another model worker.</p>
    </article>
  </section>
</main>`;
}

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { html = '', message = '', mode = 'feedback' } = req.body || {};
  const nextHtml = buildHtml({
    message,
    mode,
    previousHtmlLength: html.length,
  });

  return res.status(200).json({
    html: nextHtml,
    summary: message ? 'Feedback revision staged' : 'Autonomous revision staged',
    reasoning:
      'I replaced the canvas with a complete HTML fragment, preserved the core self-building concept, and varied the visual system so the page visibly evolves.',
    receivedScreenshot: Boolean(req.body?.screenshot),
  });
}
