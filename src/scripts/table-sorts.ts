import type { RevengeGame, SortField, SortDirection, SortState } from "../types";
import { sortGames } from "../lib/sort";

// Get the current sort state from URL parameters
function getCurrentSortState(): SortState {
  const urlParams = new URLSearchParams(window.location.search);
  const field = (urlParams.get('sort') as SortField) || 'date';
  const direction = (urlParams.get('dir') as SortDirection) || 'asc';
  
  return { field, direction };
}

// Update the URL without page reload
function updateUrl(field: SortField, direction: SortDirection) {
  const url = new URL(window.location.href);
  url.searchParams.set('sort', field);
  url.searchParams.set('dir', direction);
  
  // Update URL without triggering page reload
  window.history.pushState({}, '', url.toString());
}

// Sort the table rows and update the DOM
function sortTable(field: SortField, direction: SortDirection) {
  const tbody = document.getElementById('games-tbody');
  if (!tbody) return;

  // Get all game data from the current DOM
  const gameElements = Array.from(tbody.children) as HTMLElement[];
  const games: RevengeGame[] = gameElements.map(element => {
    // Extract game data from data attributes
    const gameData = element.dataset.game;
    if (!gameData) {
      console.error('Missing data-game attribute on table row:', element);
      return null;
    }
    return JSON.parse(gameData);
  }).filter((game): game is RevengeGame => game !== null);

  // Sort the games using our existing sort function
  const sortedGames = sortGames(games, { field, direction });

  // Re-render the table with sorted data by reordering existing elements
  tbody.innerHTML = '';
  sortedGames.forEach(game => {
    const existingRow = gameElements.find(element => element.id === game.id);
    if (existingRow) {
      tbody.appendChild(existingRow);
    }
  });

  // Update sort indicators in header
  updateSortIndicators(field, direction);
}


// Update the sort indicators in the table header
function updateSortIndicators(field: SortField, direction: SortDirection) {
  const headers = document.querySelectorAll('th a[href*="sort="]');
  
  headers.forEach(header => {
    const href = header.getAttribute('href') || '';
    const isActive = href.includes(`sort=${field}`);
    
    // Update visual state - minimal styling
    const th = header.closest('th');
    if (th) {
      th.className = isActive 
        ? 'px-3 py-2 text-left text-xs uppercase tracking-wider text-blue-600 cursor-pointer hover:text-blue-700 transition-colors'
        : 'px-3 py-2 text-left text-xs uppercase tracking-wider text-slate-500 cursor-pointer hover:text-blue-600 transition-colors';
    }
    
    // Update sort icon
    const icon = header.querySelector('.sort-icon');
    if (icon) {
      if (isActive) {
        icon.textContent = direction === 'asc' ? '↑' : '↓';
      } else {
        icon.textContent = '↕';
      }
    }
  });
}

// Handle click events on sortable headers
function handleSortClick(event: Event) {
  event.preventDefault();
  
  const target = event.target as HTMLElement;
  const link = target.closest('a[href*="sort="]') as HTMLAnchorElement;
  
  if (!link) return;
  
  const href = link.getAttribute('href') || '';
  const url = new URL(href, window.location.origin);
  const field = url.searchParams.get('sort') as SortField;
  
  if (!field) return;
  
  // Get current sort state
  const currentSortState = getCurrentSortState();
  
  // Determine new direction based on current state
  let newDirection: SortDirection;
  if (field === currentSortState.field) {
    // Same field - toggle direction
    newDirection = currentSortState.direction === "asc" ? "desc" : "asc";
  } else {
    // Different field - start with ascending
    newDirection = "asc";
  }
  
  // Update URL
  updateUrl(field, newDirection);
  
  // Sort the table
  sortTable(field, newDirection);
}

// Initialize the client-side sorting
function initTableSorting() {
  // Get current sort state from URL
  const currentSortState = getCurrentSortState();
  
  // If URL has sort parameters, apply initial sorting
  if (window.location.search.includes('sort=')) {
    sortTable(currentSortState.field, currentSortState.direction);
  }
  
  // Show the table (it was hidden to prevent flash)
  const table = document.getElementById('games-table');
  if (table) {
    table.style.opacity = '1';
    table.style.transition = 'opacity 0.2s ease-in-out';
  }
  
  // Add click listeners to sortable headers
  document.addEventListener('click', handleSortClick);
  
  // Update sort indicators to match current state
  updateSortIndicators(currentSortState.field, currentSortState.direction);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTableSorting);
} else {
  initTableSorting();
}
