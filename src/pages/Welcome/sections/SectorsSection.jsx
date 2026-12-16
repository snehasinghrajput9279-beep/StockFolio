import { INVESTOR_TAGS, REVEAL_LINES, SECTOR_CARDS } from "../content";
import ScrollRevealText from "../components/ScrollRevealText";
import styles from "./SectorsSection.module.css";

const MERIDIANS = [90, 230, 380, 540, 720];

export default function SectorsSection() {
  return (
    <section id="sectors" className={styles.section}>
      <svg className={styles.globe} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <line x1="720" y1="-40" x2="720" y2="940" />
        {MERIDIANS.map((rx) => (
          <ellipse key={rx} cx="720" cy="450" rx={rx} ry="620" />
        ))}
      </svg>

      {SECTOR_CARDS.map(({ label, icon: Icon, position, tilt, delay }) => (
        <div key={label} className={styles.cardWrap} style={{ ...position, animationDelay: delay }} aria-hidden="true">
          <div className={styles.card} style={{ transform: `perspective(700px) ${tilt}` }}>
            <span className={styles.cardLabel}>{label}</span>
            <Icon size={34} strokeWidth={1.5} className={styles.cardIcon} />
          </div>
        </div>
      ))}

      <div className={styles.content}>
        {INVESTOR_TAGS.map((tag) => (
          <span key={tag.name} className={styles.tag} style={tag.position}>
            <span className={styles.tagAvatar}>{tag.name[0]}</span>
            <span className={styles.tagName}>{tag.name}</span>
            <span className={styles.tagDot}>·</span>
            {tag.role}
          </span>
        ))}
        <ScrollRevealText lines={REVEAL_LINES} />
      </div>
    </section>
  );
}
