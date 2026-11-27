import { Fragment } from "react";
import CharacterIcon from "./CharacterIcon";
import styles from "./TournamentBracket.module.css";

const ROUND_LABELS = ["じゅんじゅんけっしょう", "じゅんけっしょう", "けっしょう"];

export default function TournamentBracket({ rounds, currentRound, currentMatchIndex }) {
  const fullBracket = buildFullBracket(rounds);
  const reversed = [...fullBracket].reverse();
  const roundCount = fullBracket.length;

  return (
    <div className={styles.bracket}>
      {reversed.map((round, vi) => {
        const ri = roundCount - 1 - vi;
        return (
          <Fragment key={ri}>
            <div className={styles.roundRow}>
              <div className={styles.roundLabel}>{ROUND_LABELS[ri]}</div>
              <div className={styles.matchRow}>
                {round.map((match, mi) => (
                  <div key={mi} className={styles.matchCell}>
                    <MatchCard
                      match={match}
                      isCurrent={ri === currentRound && mi === currentMatchIndex}
                      hasOutput={ri < 2}
                      hasInput={ri > 0}
                    />
                  </div>
                ))}
              </div>
            </div>
            {ri > 0 && (
              <div className={styles.connectorRow}>
                {round.map((_, ci) => (
                  <div key={ci} className={styles.connectorGroup}>
                    <div className={styles.connectorLeft} />
                    <div className={styles.connectorRight} />
                  </div>
                ))}
              </div>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}

function buildFullBracket(rounds) {
  const qf = rounds[0];
  const sf = rounds[1] || [
    { player1: qf[0].winner, player2: qf[1].winner, winner: null },
    { player1: qf[2].winner, player2: qf[3].winner, winner: null },
  ];
  const f = rounds[2] || [
    { player1: sf[0]?.winner, player2: sf[1]?.winner, winner: null },
  ];
  return [qf, sf, f];
}

function MatchCard({ match, isCurrent, hasOutput, hasInput }) {
  const hasPlayers = match.player1 && match.player2;
  const isPlayed = hasPlayers && match.winner !== null;

  return (
    <div
      className={`${styles.matchCard} ${isCurrent ? styles.current : ""} ${
        isPlayed ? styles.played : ""
      } ${hasOutput ? styles.hasOutput : ""} ${hasInput ? styles.hasInput : ""}`}
    >
      <PlayerRow
        player={match.player1}
        isWinner={isPlayed && match.winner?.id === match.player1?.id}
        isLoser={isPlayed && match.winner?.id !== match.player1?.id}
      />
      <div className={styles.divider} />
      <PlayerRow
        player={match.player2}
        isWinner={isPlayed && match.winner?.id === match.player2?.id}
        isLoser={isPlayed && match.winner?.id !== match.player2?.id}
      />
    </div>
  );
}

function PlayerRow({ player, isWinner, isLoser }) {
  if (!player) {
    return (
      <div className={styles.playerRow}>
        <div className={styles.tbdIcon} />
        <span className={styles.tbd}>？？？</span>
      </div>
    );
  }
  return (
    <div
      className={`${styles.playerRow} ${isWinner ? styles.winner : ""} ${
        isLoser ? styles.loser : ""
      }`}
    >
      <CharacterIcon
        emoji={player.emoji}
        color={player.color}
        className={styles.playerImg}
      />
      <span className={styles.playerName}>{player.name}</span>
      <span className={styles.playerPower}>{player.power}</span>
    </div>
  );
}
