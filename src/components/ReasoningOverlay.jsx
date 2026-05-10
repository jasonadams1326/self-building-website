import { CheckCircle2 } from 'lucide-react';

export default function ReasoningOverlay({ visible, reasoning, summary }) {
  return (
    <div className={`reasoning-overlay ${visible ? 'is-visible' : ''}`} aria-hidden={!visible}>
      <div className="reasoning-panel">
        <div className="reasoning-icon">
          <CheckCircle2 size={18} />
        </div>
        <div>
          <p className="reasoning-label">{summary}</p>
          <p className="reasoning-copy">{reasoning}</p>
        </div>
      </div>
    </div>
  );
}
