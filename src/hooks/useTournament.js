import { useCallback, useMemo, useState } from "react";
import { generateCharacters } from "../characters";

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function createInitialBracket(players) {
  const matches = [];
  for (let i = 0; i < players.length; i += 2) {
    matches.push({
      player1: players[i],
      player2: players[i + 1],
      winner: null,
    });
  }
  return matches;
}

function calcBattlePower(basePower) {
  const randomBonus = Math.floor(Math.random() * 41) - 20;
  return basePower + randomBonus;
}

const ROUND_NAMES = ["じゅんじゅんけっしょう", "じゅんけっしょう", "けっしょう"];

export function useTournament(patternId) {
  const [shuffledCharacters] = useState(() =>
    shuffleArray(generateCharacters(patternId))
  );
  const [rounds, setRounds] = useState(() => [
    createInitialBracket(shuffledCharacters),
  ]);
  const [currentRound, setCurrentRound] = useState(0);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [phase, setPhase] = useState("idle");
  const [champion, setChampion] = useState(null);
  const [battleResult, setBattleResult] = useState(null);

  const currentMatch = useMemo(() => {
    if (currentRound >= rounds.length) return null;
    return rounds[currentRound][currentMatchIndex] ?? null;
  }, [rounds, currentRound, currentMatchIndex]);

  const roundName = ROUND_NAMES[currentRound] ?? "";

  const matchLabel = useMemo(() => {
    if (!currentMatch) return "";
    const roundMatches = rounds[currentRound];
    return `${roundName} だい${currentMatchIndex + 1}しあい（ぜん${roundMatches.length}しあい）`;
  }, [currentMatch, currentRound, currentMatchIndex, rounds, roundName]);

  const startBattle = useCallback(() => {
    if (!currentMatch || phase === "battling") return;
    setPhase("battling");
    setBattleResult(null);
  }, [currentMatch, phase]);

  const resolveBattle = useCallback(() => {
    if (!currentMatch) return;

    const p1Power = calcBattlePower(currentMatch.player1.power);
    const p2Power = calcBattlePower(currentMatch.player2.power);
    const winner = p1Power >= p2Power ? currentMatch.player1 : currentMatch.player2;

    const resultData = { winner, p1Power, p2Power };
    setBattleResult(resultData);

    setRounds((prev) => {
      const updated = prev.map((round) => round.map((m) => ({ ...m })));
      updated[currentRound][currentMatchIndex].winner = winner;
      return updated;
    });

    return resultData;
  }, [currentMatch, currentRound, currentMatchIndex]);

  const advanceToNext = useCallback(() => {
    const roundMatches = rounds[currentRound];
    const nextMatchIndex = currentMatchIndex + 1;

    if (nextMatchIndex < roundMatches.length) {
      setCurrentMatchIndex(nextMatchIndex);
      setPhase("idle");
      setBattleResult(null);
      return;
    }

    const winners = rounds[currentRound].map((m) => m.winner);
    if (!winners[winners.length - 1]) {
      const updatedRounds = [...rounds];
      updatedRounds[currentRound][currentMatchIndex].winner = battleResult?.winner;
      const updatedWinners = updatedRounds[currentRound].map((m) => m.winner);
      winners.splice(0, winners.length, ...updatedWinners);
    }

    if (winners.length === 1) {
      setChampion(winners[0]);
      setPhase("champion");
      setBattleResult(null);
      return;
    }

    const nextRound = createInitialBracket(winners);
    setRounds((prev) => [...prev, nextRound]);
    setCurrentRound((r) => r + 1);
    setCurrentMatchIndex(0);
    setPhase("idle");
    setBattleResult(null);
  }, [rounds, currentRound, currentMatchIndex, battleResult]);

  return {
    rounds,
    currentRound,
    currentMatchIndex,
    currentMatch,
    phase,
    champion,
    battleResult,
    roundName,
    matchLabel,
    startBattle,
    resolveBattle,
    advanceToNext,
  };
}
