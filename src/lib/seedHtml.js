export const seedHtml = `
<main class="generated-site" data-version="seed">
  <section class="generated-hero">
    <div class="hero-kicker">autonomous site draft</div>
    <h1>Self-Building Website</h1>
    <p>
      A page that carries its own feedback loop: user notes, screenshots, HTML, tests,
      and daily revisions become the material for the next version.
    </p>
    <div class="hero-actions">
      <span>Current loop: idle</span>
      <span>Next check: browser poll</span>
    </div>
  </section>

  <section class="generated-grid">
    <article>
      <span>01</span>
      <h2>Render</h2>
      <p>The live page is treated as mutable HTML, not a fixed component tree.</p>
    </article>
    <article>
      <span>02</span>
      <h2>Observe</h2>
      <p>The browser can provide screenshots, DOM state, and user feedback.</p>
    </article>
    <article>
      <span>03</span>
      <h2>Evolve</h2>
      <p>An LLM worker proposes a complete replacement and explains the change.</p>
    </article>
  </section>
</main>
`;
