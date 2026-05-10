import { useCallback, useEffect, useRef, useState } from 'react';
import ChatChrome from './components/ChatChrome.jsx';
import ReasoningOverlay from './components/ReasoningOverlay.jsx';
import RenderedCanvas from './components/RenderedCanvas.jsx';
import { seedHtml } from './lib/seedHtml.js';

const STORAGE_KEY = 'self-building-website:html';
const POLL_INTERVAL_MS = 60_000;
const OVERLAY_MS = 10_000;

const initialMessages = [
  {
    id: 'm0',
    role: 'assistant',
    text: 'The canvas is live. Send a direction and I will stage the next HTML revision.',
  },
];

export default function App() {
  const [html, setHtml] = useState(() => localStorage.getItem(STORAGE_KEY) || seedHtml);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [collapsed, setCollapsed] = useState(false);
  const [evolving, setEvolving] = useState(false);
  const [pendingHtml, setPendingHtml] = useState(null);
  const [overlay, setOverlay] = useState({ visible: false, summary: '', reasoning: '' });
  const [isTransitioning, setIsTransitioning] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, html);
  }, [html]);

  const captureScreenshot = useCallback(async () => {
    if (!canvasRef.current) return null;

    try {
      const html2canvas = (await import('html2canvas')).default;
      const canvas = await html2canvas(canvasRef.current, {
        backgroundColor: null,
        scale: Math.min(window.devicePixelRatio || 1, 2),
      });
      return canvas.toDataURL('image/png');
    } catch {
      return null;
    }
  }, []);

  const applyRevision = useCallback((revision) => {
    setPendingHtml(revision.html);
    setOverlay({
      visible: true,
      summary: revision.summary,
      reasoning: revision.reasoning,
    });
    setMessages((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        role: 'assistant',
        text: revision.summary,
      },
    ]);
  }, []);

  useEffect(() => {
    if (!overlay.visible || !pendingHtml) return undefined;

    const timer = window.setTimeout(() => {
      setOverlay((current) => ({ ...current, visible: false }));
      setIsTransitioning(true);
      window.setTimeout(() => {
        setHtml(pendingHtml);
        setPendingHtml(null);
        setIsTransitioning(false);
      }, 280);
    }, OVERLAY_MS);

    return () => window.clearTimeout(timer);
  }, [overlay.visible, pendingHtml]);

  const requestEvolution = useCallback(
    async ({ message = '', mode = 'poll' } = {}) => {
      if (evolving) return;
      setEvolving(true);

      try {
        const screenshot = await captureScreenshot();
        const response = await fetch('/api/evolve', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ html, message, mode, screenshot }),
        });

        if (!response.ok) {
          throw new Error(`Evolution request failed: ${response.status}`);
        }

        const revision = await response.json();
        applyRevision(revision);
      } catch (error) {
        setMessages((current) => [
          ...current,
          {
            id: crypto.randomUUID(),
            role: 'assistant',
            text: error.message,
          },
        ]);
      } finally {
        setEvolving(false);
      }
    },
    [applyRevision, captureScreenshot, evolving, html]
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      requestEvolution({ mode: 'poll' });
    }, POLL_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [requestEvolution]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = input.trim();
    if (!message || evolving) return;

    setMessages((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        role: 'user',
        text: message,
      },
    ]);
    setInput('');
    requestEvolution({ message, mode: 'feedback' });
  };

  return (
    <div className="app-shell">
      <main className={`workspace ${collapsed ? 'chat-collapsed' : ''}`}>
        <RenderedCanvas ref={canvasRef} html={html} isTransitioning={isTransitioning} />
        <ReasoningOverlay
          visible={overlay.visible}
          reasoning={overlay.reasoning}
          summary={overlay.summary}
        />
      </main>

      <ChatChrome
        collapsed={collapsed}
        evolving={evolving}
        input={input}
        messages={messages}
        onInputChange={setInput}
        onSubmit={handleSubmit}
        onToggle={() => setCollapsed((current) => !current)}
      />
    </div>
  );
}
