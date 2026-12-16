import { Copy, Share2 } from "lucide-react";
import Button from "../../../components/ui/Button";
import { useAuth } from "../../../hooks/useAuth";
import { useToast } from "../../../hooks/useToast";
import styles from "./Panel.module.css";

function referralCode(user) {
  const base = user.name.replace(/[^a-z]/gi, "").slice(0, 5).toUpperCase().padEnd(5, "X");
  const suffix = [...user.email].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 1000;
  return `${base}${String(suffix).padStart(3, "0")}`;
}

export default function ReferPanel() {
  const { user } = useAuth();
  const { notify } = useToast();
  const code = referralCode(user);
  const link = `${window.location.origin}/login?ref=${code}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      notify("Invite link copied");
    } catch {
      notify("Couldn’t access the clipboard", "info");
    }
  };

  const share = async () => {
    try {
      await navigator.share({ title: "Join me on InvestorAi", text: `Use my code ${code}`, url: link });
    } catch {
      // Share sheet dismissed by the user.
    }
  };

  return (
    <div className={styles.stack}>
      <p className={styles.text}>Share your code with friends. They can use it when they sign in to InvestorAi.</p>
      <div className={styles.codeBox}>
        <span>{code}</span>
      </div>
      <div className={styles.actions}>
        {typeof navigator.share === "function" && (
          <Button variant="secondary" icon={<Share2 size={16} />} onClick={share}>
            Share
          </Button>
        )}
        <Button icon={<Copy size={16} />} onClick={copy}>
          Copy invite link
        </Button>
      </div>
    </div>
  );
}
