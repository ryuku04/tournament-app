import { useState } from "react";
import BattleScene from "./components/BattleScene";
import CharacterIcon from "./components/CharacterIcon";
import PatternSelect from "./components/PatternSelect";
import TournamentBracket from "./components/TournamentBracket";
import WinnerScreen from "./components/WinnerScreen";
import { useTournament } from "./hooks/useTournament";
import { getPattern } from "./characters";
import styles from "./App.module.css";

function App() {
  const [patternId, setPatternId] = useState(null);

  if (!patternId) {
    return (
      <div className={styles.app}>
        <header className={styles.header}>
          <h1 className={styles.title}>トーナメントバトル！</h1>
        </header>
        <main className={styles.main}>
          <PatternSelect onSelect={setPatternId} />
        </main>
      </div>
    );
  }

  return <Tournament patternId={patternId} onBack={() => setPatternId(null)} />;
}

function Tournament({ patternId, onBack }) {
  const pattern = getPattern(patternId);
  const {
    rounds,
    currentRound,
    currentMatchIndex,
    currentMatch,
    phase,
    champion,
    matchLabel,
    startBattle,
    resolveBattle,
    advanceToNext,
  } = useTournament(patternId);

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>{pattern.name}トーナメント</h1>
      </header>

      {phase === "champion" && champion ? (
        <WinnerScreen champion={champion} onReset={onBack} />
      ) : (
        <main className={styles.main}>
          <TournamentBracket
            rounds={rounds}
            currentRound={currentRound}
            currentMatchIndex={currentMatchIndex}
          />

          {phase === "idle" && currentMatch && (
            <div className={styles.battleStart}>
              <p className={styles.matchLabel}>{matchLabel}</p>
              <div className={styles.matchPreview}>
                <div className={styles.previewCard}>
                  <CharacterIcon
                    emoji={currentMatch.player1.emoji}
                    color={currentMatch.player1.color}
                    className={styles.previewImage}
                  />
                  <span className={styles.previewName}>
                    {currentMatch.player1.name}
                  </span>
                  <span className={styles.previewPower}>
                    パワー {currentMatch.player1.power}
                  </span>
                </div>
                <span className={styles.previewVs}>VS</span>
                <div className={styles.previewCard}>
                  <CharacterIcon
                    emoji={currentMatch.player2.emoji}
                    color={currentMatch.player2.color}
                    className={styles.previewImage}
                  />
                  <span className={styles.previewName}>
                    {currentMatch.player2.name}
                  </span>
                  <span className={styles.previewPower}>
                    パワー {currentMatch.player2.power}
                  </span>
                </div>
              </div>
              <button className={styles.battleButton} onClick={startBattle}>
                バトルスタート！
              </button>
            </div>
          )}

          {phase === "battling" && currentMatch && (
            <BattleScene
              match={currentMatch}
              onResolveBattle={resolveBattle}
              onBattleEnd={advanceToNext}
            />
          )}
        </main>
      )}
    </div>
  );
}

export default App;
