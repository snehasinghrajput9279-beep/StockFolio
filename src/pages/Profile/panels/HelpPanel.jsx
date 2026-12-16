import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Button from "../../../components/ui/Button";
import { useToast } from "../../../hooks/useToast";
import styles from "./Panel.module.css";

const FAQS = [
  {
    question: "Is this real money?",
    answer: "No. InvestorAi is a demo. Balances, orders and baskets are stored only in your browser.",
  },
  {
    question: "How is my basket allocated?",
    answer: "Choose an equal split, or set a custom amount or percentage per stock. The total must equal 100%.",
  },
  {
    question: "Can I change a confirmed basket?",
    answer: "Yes. Editing stocks or allocation moves the basket back to draft until you confirm it again.",
  },
  {
    question: "Where does the market data come from?",
    answer: "Prices and charts use fixed sample data so the app works offline. They are not live quotes.",
  },
];

export default function HelpPanel({ onDone }) {
  const { notify } = useToast();
  const [message, setMessage] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (!message.trim()) return;
    notify("Message sent. Our team will reply by email.");
    onDone();
  };

  return (
    <div className={styles.stack}>
      <div>
        {FAQS.map((faq) => (
          <details key={faq.question} className={styles.faq}>
            <summary>
              {faq.question}
              <ChevronDown size={16} />
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>

      <form className={styles.form} onSubmit={submit}>
        <label className={styles.select} htmlFor="support-message">
          Still need help?
        </label>
        <textarea
          id="support-message"
          className={styles.textarea}
          placeholder="Describe your question"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
        <div className={styles.actions}>
          <Button type="submit" disabled={!message.trim()}>
            Send message
          </Button>
        </div>
      </form>
    </div>
  );
}
