import { useEffect, useRef, useState } from "react";
import CharacterIcon from "./CharacterIcon";
import styles from "./BattleScene.module.css";

export default function BattleScene({ match, onResolveBattle, onBattleEnd }) {
  const [stage, setStage] = useState("intro");
  const [result, setResult] = useState(null);
  const timeoutRef = useRef(null);
  const resolveRef = useRef(onResolveBattle);
  resolveRef.current = onResolveBattle;

  const matchKey = `${match.player1.id}-${match.player2.id}`;

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setStage("intro");
    setResult(null);

    timeoutRef.current = setTimeout(() => {
      setStage("clash");

      timeoutRef.current = setTimeout(() => {
        const data = resolveRef.current();
        setResult(data);
        setStage("result");
      }, 1500);
    }, 800);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [matchKey]);

  const isP1Winner = result?.winner?.id === match.player1.id;
  const isP2Winner = result?.winner?.id === match.player2.id;

  return (
    <div className={styles.battleScene}>
      <div className={styles.arena}>
        <div
          className={`${styles.fighter} ${styles.left} ${
            stage === "clash" ? styles.chargeLeft : ""
          } ${stage === "result" && !isP1Winner ? styles.defeated : ""} ${
            stage === "result" && isP1Winner ? styles.victorious : ""
          }`}
        >
          <CharacterIcon
            emoji={match.player1.emoji}
            color={match.player1.color}
            className={styles.fighterImage}
          />
          <span className={styles.fighterName}>{match.player1.name}</span>
          <span className={styles.fighterPower}>パワー {match.player1.power}</span>
          {stage === "result" && result && (
            <span className={`${styles.battlePower} ${isP1Winner ? styles.battlePowerWin : styles.battlePowerLose}`}>
              {result.p1Power}
            </span>
          )}
        </div>

        <div className={styles.vsArea}>
          {stage === "intro" && <span className={styles.vs}>VS</span>}
          {stage === "clash" && <div className={styles.clashEffect} />}
          {stage === "result" && result && (
            <div className={styles.winBadge}>WIN!</div>
          )}
        </div>

        <div
          className={`${styles.fighter} ${styles.right} ${
            stage === "clash" ? styles.chargeRight : ""
          } ${stage === "result" && !isP2Winner ? styles.defeated : ""} ${
            stage === "result" && isP2Winner ? styles.victorious : ""
          }`}
        >
          <CharacterIcon
            emoji={match.player2.emoji}
            color={match.player2.color}
            className={styles.fighterImage}
          />
          <span className={styles.fighterName}>{match.player2.name}</span>
          <span className={styles.fighterPower}>パワー {match.player2.power}</span>
          {stage === "result" && result && (
            <span className={`${styles.battlePower} ${isP2Winner ? styles.battlePowerWin : styles.battlePowerLose}`}>
              {result.p2Power}
            </span>
          )}
        </div>
      </div>

      {stage === "result" && result && (
        <div className={styles.resultArea}>
          <p className={styles.resultText}>
            <strong>{result.winner.name}</strong> のかち！
          </p>
          <button className={styles.nextButton} onClick={onBattleEnd}>
            つぎへすすむ
          </button>
        </div>
      )}
    </div>
  );
}
