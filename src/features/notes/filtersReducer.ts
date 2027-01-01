import type { Note } from '../../api/notes';

export type StatusFilter = 'all' | 'active' | 'done' | 'favorites';
export type SortOrder = 'newest' | 'oldest' | 'title';

export type FiltersState = { query: string; status: StatusFilter; sort: SortOrder };

export type FiltersAction =
  | { type: 'setQuery'; query: string }
  | { type: 'setStatus'; status: StatusFilter }
  | { type: 'setSort'; sort: SortOrder }
  | { type: 'reset' };

export const initialFilters: FiltersState = { query: '', status: 'all', sort: 'newest' };

// A reducer keeps related state changes in one place. It always returns a NEW object.
export function filtersReducer(state: FiltersState, action: FiltersAction): FiltersState {
  switch (action.type) {
    case 'setQuery':
      return { ...state, query: action.query };
    case 'setStatus':
      return { ...state, status: action.status };
    case 'setSort':
      return { ...state, sort: action.sort };
    case 'reset':
      return initialFilters;
  }
}

/** Pure function: derives the visible list from data + filters. Never stored in state. */
export function applyFilters(
  notes: Note[],
  filters: FiltersState,
  favoriteIds: string[],
): Note[] {
  const q = filters.query.trim().toLowerCase();

  const filtered = notes.filter((n) => {
    if (filters.status === 'active' && n.done) return false;
    if (filters.status === 'done' && !n.done) return false;
    if (filters.status === 'favorites' && !favoriteIds.includes(n.id)) return false;
    return q === '' || n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q);
  });

  // toSorted returns a copy; .sort() would mutate the cached array
  return filtered.toSorted((a, b) => {
    if (filters.sort === 'title') return a.title.localeCompare(b.title);
    const diff = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    return filters.sort === 'oldest' ? diff : -diff;
  });
}
