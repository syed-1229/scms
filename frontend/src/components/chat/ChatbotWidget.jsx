import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { publicApi } from "../../api/public.api";
import { IconChat, IconClose, IconSend } from "../ui/Icons";

const GREETING = {
  from: "bot",
  text: "Hi! I'm the help assistant. Ask me about attendance, fees, payments, results, announcements or how to contact the college.",
  links: [],
};

// Simple rule-based help assistant — answers come from the backend, no AI.
// Layouts key it by user so the conversation resets on login/logout.
function ChatbotWidget() {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [suggestions, setSuggestions] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open || suggestions.length) return;

    publicApi
      .chatbotSuggestions()
      .then((data) => setSuggestions(data?.suggestions || []))
      .catch(() => setSuggestions([]));
  }, [open, suggestions.length]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, sending]);

  const send = async (text) => {
    const message = text.trim();
    if (!message || sending) return;

    setMessages((prev) => [...prev, { from: "user", text: message, links: [] }]);
    setInput("");
    setSending(true);

    try {
      const data = await publicApi.chatbot(message);
      setMessages((prev) => [...prev, { from: "bot", text: data.reply, links: data.links || [] }]);
      if (data.suggestions) setSuggestions(data.suggestions);
    } catch {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Sorry, I couldn't reach the server. Please try again in a moment.", links: [] },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    send(input);
  };

  return (
    <>
      {open && (
        <div className="chat-panel glass-strong" role="dialog" aria-label="Help assistant">
          <div className="chat-head">
            <div>
              <div className="t">Help assistant</div>
              <div className="s">Quick answers about the portal</div>
            </div>
            <button
              type="button"
              className="modal-close"
              onClick={() => setOpen(false)}
              aria-label="Close help assistant"
            >
              <IconClose width={15} height={15} />
            </button>
          </div>

          <div className="chat-msgs" ref={listRef} aria-live="polite">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.from}`}>
                {msg.text}
                {msg.links.length > 0 && (
                  <div className="chat-links">
                    {msg.links.map((link) => (
                      <button
                        key={link.to}
                        type="button"
                        className="chip"
                        onClick={() => navigate(link.to)}
                      >
                        {link.label} →
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {sending && <div className="chat-msg bot text-muted">Typing…</div>}
          </div>

          {suggestions.length > 0 && (
            <div className="chat-suggestions">
              {suggestions.map((s) => (
                <button key={s} type="button" className="chip" onClick={() => send(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}

          <form className="chat-input" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              className="input"
              placeholder="Type your question…"
              value={input}
              maxLength={500}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Your question"
            />
            <button
              type="submit"
              className="btn btn-primary btn-icon"
              disabled={sending || !input.trim()}
              aria-label="Send"
            >
              <IconSend width={16} height={16} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chat-fab"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close help assistant" : "Open help assistant"}
      >
        {open ? <IconClose /> : <IconChat />}
      </button>
    </>
  );
}

export default ChatbotWidget;
