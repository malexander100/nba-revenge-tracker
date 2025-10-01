import type { RevengeGame, SortField, SortDirection, SortState } from "../types";

/**
 * Sort games by the specified field and direction
 */
export function sortGames(games: RevengeGame[], sortState: SortState): RevengeGame[] {
  const { field, direction } = sortState;
  
  return [...games].sort((a, b) => {
    let comparison = 0;
    
    switch (field) {
      case "date":
        comparison = sortByDate(a, b);
        break;
      case "player":
        comparison = sortByPlayer(a, b);
        break;
      case "spicy":
        comparison = sortBySpicy(a, b);
        break;
      default:
        return 0;
    }
    
    return direction === "asc" ? comparison : -comparison;
  });
}

/**
 * Sort by date (YYYY-MM-DD format)
 */
function sortByDate(a: RevengeGame, b: RevengeGame): number {
  return a.date.localeCompare(b.date);
}

/**
 * Sort by player name alphabetically
 */
function sortByPlayer(a: RevengeGame, b: RevengeGame): number {
  return a.player.localeCompare(b.player);
}

/**
 * Sort by spicy level (1, 2, 3)
 */
function sortBySpicy(a: RevengeGame, b: RevengeGame): number {
  return a.spicy - b.spicy;
}

/**
 * Get the default sort state
 */
export function getDefaultSortState(): SortState {
  return {
    field: "date",
    direction: "asc"
  };
}

