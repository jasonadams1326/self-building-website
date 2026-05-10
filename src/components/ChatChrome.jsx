import { Activity, ChevronLeft, ChevronRight, Send, Sparkles } from 'lucide-react';

export default function ChatChrome({
  collapsed,
  evolving,
  input,
  messages,
  onInputChange,
  onSubmit,
  onToggle,
}) {
  return (
    <aside className={`chat-chrome ${collapsed ? 'is-collapsed' : ''}`}>
      <button className="collapse-button" type="button" onClick={onToggle} aria-label="Toggle chat">
        {collapsed ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
      </button>

      {!collapsed && (
        <>
          <header className="chat-header">
            <div>
              <p className="eyebrow">self-building.website</p>
              <h1>Build Loop</h1>
            </div>
            <div className={`status-pill ${evolving ? 'is-busy' : ''}`}>
              <Activity size={14} />
              <span>{evolving ? 'evolving' : 'ready'}</span>
            </div>
          </header>

          <div className="message-list">
            {messages.map((message) => (
              <div className={`message ${message.role}`} key={message.id}>
                <span>{message.role === 'assistant' ? <Sparkles size={14} /> : null}</span>
                <p>{message.text}</p>
              </div>
            ))}
          </div>

          <form className="composer" onSubmit={onSubmit}>
            <textarea
              aria-label="Message"
              value={input}
              onChange={(event) => onInputChange(event.target.value)}
              placeholder="Tell the site what to become..."
              rows={3}
            />
            <button type="submit" aria-label="Send message" disabled={!input.trim() || evolving}>
              <Send size={18} />
            </button>
          </form>
        </>
      )}
    </aside>
  );
}
