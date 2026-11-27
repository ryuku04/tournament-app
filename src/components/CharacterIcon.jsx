import styles from "./CharacterIcon.module.css";

export default function CharacterIcon({ emoji, color, className = "" }) {
  return (
    <div
      className={`${styles.icon} ${className}`}
      style={{ background: `radial-gradient(circle at 30% 30%, ${color}88, ${color})` }}
    >
      <span className={styles.emoji}>{emoji}</span>
    </div>
  );
}
