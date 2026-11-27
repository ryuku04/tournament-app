import CharacterIcon from "./CharacterIcon";
import styles from "./WinnerScreen.module.css";

export default function WinnerScreen({ champion, onReset }) {
  return (
    <div className={styles.winnerScreen}>
      <div className={styles.confetti} aria-hidden="true">
        {Array.from({ length: 30 }, (_, i) => (
          <span
            key={i}
            className={styles.confettiPiece}
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
              backgroundColor: ["#FF6B6B", "#FDCB6E", "#6C5CE7", "#00B894", "#0984E3", "#E17055"][
                i % 6
              ],
            }}
          />
        ))}
      </div>

      <h2 className={styles.title}>ゆうしょう！</h2>

      <div className={styles.championCard}>
        <CharacterIcon
          emoji={champion.emoji}
          color={champion.color}
          className={styles.championImage}
        />
        <span className={styles.crown}>&#x1F451;</span>
      </div>

      <p className={styles.championName}>{champion.name}</p>
      <p className={styles.subtitle}>おめでとう！</p>

      <button className={styles.resetButton} onClick={onReset}>
        もういちどあそぶ
      </button>
    </div>
  );
}
