import type { RevengeGame } from "../types";


export const fmtResultWithWL = (r?: RevengeGame["result"]) => {
    if (!r) return { wlText: "--", scoreText: "", wlClasses: "text-gray-500" };
    const isWin = r.teamScore > r.oppScore;
    return {
        wlText: isWin ? "W" : "L",
        scoreText: `${r.teamScore}-${r.oppScore}`,
        wlClasses: isWin ? "text-green-600 font-semibold" : "text-red-600 font-semibold"
    };
};

export const fmtOpponent = (game: RevengeGame) => {
    const isHome = game.team === game.homeTeam;
    return isHome ? `vs. ${game.opponent}` : `@ ${game.opponent}`;
};

export const spicyClasses: Record<RevengeGame["spicy"], string> = {
    1: "bg-slate-100 text-slate-700 border-slate-200",
    2: "bg-lime-100 text-lime-700 border-lime-200",
    3: "bg-red-100 text-red-700 border-red-200",
  };