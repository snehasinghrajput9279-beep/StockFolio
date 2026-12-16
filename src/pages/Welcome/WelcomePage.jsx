import { ListChecks, PieChart, SlidersHorizontal } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import AssistantBox from "./components/AssistantBox";
import { STEPS } from "./content";
import HeroSection from "./sections/HeroSection";
import SectorsSection from "./sections/SectorsSection";
import styles from "./WelcomePage.module.css";

const CURRENT_YEAR = new Date().getFullYear();
const STEP_ICONS = [ListChecks, SlidersHorizontal, PieChart];

export default function WelcomePage() {
  const { isAuthenticated } = useAuth();
  const startPath = isAuthenticated ? "/home" : "/login";

  return (
    <div className={styles.page}>
      <HeroSection isAuthenticated={isAuthenticated} />
      <SectorsSection />

      <section id="how-it-works" className={styles.steps}>
        <p className={styles.eyebrow}>How it works</p>
        <h2 className={styles.sectionTitle}>From idea to basket in minutes</h2>
        <div className={styles.stepsGrid}>
          {STEPS.map(({ title, text }, index) => {
            const Icon = STEP_ICONS[index];
            return (
              <article key={title} className={styles.step}>
                <span className={styles.stepIcon}>
                  <Icon size={18} />
                </span>
                <p className={styles.stepNumber}>Step {index + 1}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="ask" className={styles.ask}>
        <div className={styles.askCopy}>
          <p className={styles.askEyebrow}>Ask InvestorAi</p>
          <h2>Questions before you start?</h2>
          <p>Ask about a sector, a company, allocation splits or SIPs.</p>
        </div>
        <div className={styles.askBox}>
          <AssistantBox ctaPath={startPath} />
        </div>
        <div className={styles.horizon} aria-hidden="true" />
      </section>

      <footer className={styles.footer}>
        <span>© {CURRENT_YEAR} InvestorAi</span>
        <span>Sample data for demonstration only. Not investment advice.</span>
      </footer>
    </div>
  );
}
