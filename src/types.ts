export type RevengeGame = {
    id: string;
    date: string;              // "YYYY-MM-DD"
    player: string;            // "Jrue Holiday"
    team: string;              // "BOS"
    opponent: string;          // "MIL"
    homeTeam: string;          // "BOS"
    spicy: 1 | 2 | 3;  // how big of a deal
    result?: { teamScore: number; oppScore: number };  // if played
    playerStats?: { pts: number; reb: number; ast: number }; // if played
  };

export type SortField = "date" | "player" | "spicy";
export type SortDirection = "asc" | "desc";

export interface SortState {
  field: SortField;
  direction: SortDirection;
}
