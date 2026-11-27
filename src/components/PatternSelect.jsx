import { PATTERNS } from "../characters";
import styles from "./PatternSelect.module.css";

export default function PatternSelect({ onSelect }) {
  return (
    <div className={styles.screen}>
      <h2 className={styles.heading}>パターンをえらぼう！</h2>
      <div className={styles.grid}>
        {PATTERNS.map((pattern) => (
          <button
            key={pattern.id}
            className={styles.card}
            onClick={() => onSelect(pattern.id)}
          >
            <span className={styles.cardIcon}>{pattern.icon}</span>
            <span className={styles.cardName}>{pattern.name}</span>
            <div className={styles.preview}>
              {pattern.characters.slice(0, 4).map((c, i) => (
                <span
                  key={i}
                  className={styles.previewDot}
                  style={{ background: c.color }}
                >
                  {c.emoji}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
