import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, ChevronDown, Sparkles } from "lucide-react";
import { ASSISTANT_SUGGESTIONS, answerQuestion } from "../../../lib/assistant";
import clsx from "../../../lib/clsx";
import styles from "./AssistantBox.module.css";

const REPLY_DELAY_MS = 650;

export default function AssistantBox({ ctaPath }) {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const threadRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  useEffect(() => {
    const thread = threadRef.current;
    if (thread) thread.scrollTo({ top: thread.scrollHeight, behavior: "smooth" });
  }, [messages, isThinking]);

  const ask = (question) => {
    const text = question.trim();
    if (!text || isThinking) return;

    setIsOpen(true);
    setDraft("");
    setIsThinking(true);
    setMessages((current) => [...current, { id: Date.now(), role: "user", text }]);

    timerRef.current = window.setTimeout(() => {
      setMessages((current) => [...current, { id: Date.now() + 1, role: "assistant", ...answerQuestion(text) }]);
      setIsThinking(false);
    }, REPLY_DELAY_MS);
  };

  return (
    <div className={clsx(styles.box, isOpen && styles.open)}>
      <div className={styles.panel} aria-hidden={!isOpen} inert={!isOpen}>
        <div className={styles.panelInner}>
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>
            <Sparkles size={14} />
            Ask InvestorAi
          </span>
          <button type="button" className={styles.collapse} onClick={() => setIsOpen(false)} aria-label="Collapse assistant">
            <ChevronDown size={16} />
          </button>
        </div>

        <div className={styles.thread} ref={threadRef}>
          {messages.map((message) =>
            message.role === "user" ? (
              <p key={message.id} className={styles.userMessage}>
                {message.text}
              </p>
            ) : (
              <div key={message.id} className={styles.reply}>
                <span className={styles.replyLabel}>InvestorAi</span>
                <p>{message.text}</p>
                {message.stocks.length > 0 && (
                  <ul className={styles.results}>
                    {message.stocks.map((stock) => (
                      <li key={stock.symbol}>
                        <span>
                          <strong>{stock.symbol}</strong>
                          <small>{stock.name}</small>
                        </span>
                        <span className={styles.quote}>
                          <strong className="tabular">{stock.price}</strong>
                          <small className={clsx("tabular", stock.positive ? styles.up : styles.down)}>{stock.change}</small>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                <Link to={ctaPath} className={styles.replyLink}>
                  Start building a basket
                </Link>
              </div>
            )
          )}
          {isThinking && (
            <div className={styles.thinking} aria-label="Preparing answer">
              <span />
              <span />
              <span />
            </div>
          )}
        </div>
        </div>
      </div>

      <form
        className={styles.inputRow}
        onSubmit={(event) => {
          event.preventDefault();
          ask(draft);
        }}
      >
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onFocus={() => messages.length && setIsOpen(true)}
          placeholder="Ask about a stock, sector or basket"
          aria-label="Ask InvestorAi"
        />
        <button type="submit" className={styles.send} disabled={!draft.trim() || isThinking} aria-label="Send">
          <ArrowUp size={16} />
        </button>
      </form>

      <div className={styles.suggestions}>
        {ASSISTANT_SUGGESTIONS.map((suggestion) => (
          <button key={suggestion} type="button" onClick={() => ask(suggestion)} disabled={isThinking}>
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
