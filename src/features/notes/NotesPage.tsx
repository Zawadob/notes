import { lazy, Suspense, useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import type { Note } from '../../api/notes';
import { useDebounce } from '../../shared/hooks/useDebounce';
import { useFavorites } from '../favorites/favoritesStore';
import { applyFilters, filtersReducer, initialFilters, type SortOrder, type StatusFilter } from './filtersReducer';
import { NoteForm } from './NoteForm';
import { NoteItem } from './NoteItem';
import { useCreateNote, useDeleteNote, useNotes, useToggleNote } from './useNotes';

// Code splitting: this component's code loads only when first needed
const NoteDetails = lazy(() => import('./NoteDetails'));

const STATUSES: StatusFilter[] = ['all', 'active', 'done', 'favorites'];

export function NotesPage() {
  const { data: notes } = useNotes();
  const createNote = useCreateNote();
  const toggleNote = useToggleNote();
  const deleteNote = useDeleteNote();

  const favoriteIds = useFavorites((s) => s.ids); // selector: only re-render when ids change
  const toggleFavorite = useFavorites((s) => s.toggle);

  const [filters, dispatch] = useReducer(filtersReducer, initialFilters);
  const [selected, setSelected] = useState<Note | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const debouncedQuery = useDebounce(filters.query, 300);

  // Focus the search box once, on first render
  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  // Derived data: calculated during render, never copied into state
  const visibleNotes = useMemo(
    () => applyFilters(notes, { status: filters.status, sort: filters.sort, query: debouncedQuery }, favoriteIds),
    [notes, filters.status, filters.sort, debouncedQuery, favoriteIds],
  );
  const remaining = notes.filter((n) => !n.done).length;

  // Stable callbacks so memoized <NoteItem> rows don't re-render on every keystroke
  const handleToggle = useCallback((note: Note) => toggleNote.mutate(note), [toggleNote.mutate]);
  const handleDelete = useCallback((id: string) => deleteNote.mutate(id), [deleteNote.mutate]);
  const handleClose = useCallback(() => setSelected(null), []);

  return (
    <div className="layout">
      <NoteForm onSubmit={(note) => createNote.mutateAsync(note)} />

      <section className="section">
        <div className="toolbar">
          <label htmlFor="search" className="sr-only">
            Search notes
          </label>
          <input
            id="search"
            ref={searchRef}
            placeholder="search"
            value={filters.query}
            onChange={(e) => dispatch({ type: 'setQuery', query: e.target.value })}
          />

          <label htmlFor="sort" className="sr-only">
            Sort
          </label>
          <select
            id="sort"
            value={filters.sort}
            onChange={(e) => dispatch({ type: 'setSort', sort: e.target.value as SortOrder })}
          >
            <option value="newest">sort: newest</option>
            <option value="oldest">sort: oldest</option>
            <option value="title">sort: a–z</option>
          </select>
        </div>

        <div className="tabs" role="group" aria-label="Filter notes">
          {STATUSES.map((status) => (
            <button
              key={status}
              aria-pressed={filters.status === status}
              onClick={() => dispatch({ type: 'setStatus', status })}
            >
              {status}
            </button>
          ))}
          <button className="text-btn muted underline" onClick={() => dispatch({ type: 'reset' })}>
            Reset
          </button>
        </div>

        {deleteNote.isError && <p role="alert" className="field-error">delete failed. the note was restored.</p>}

        {visibleNotes.length > 0 ? (
          <ul className="notes">
            {visibleNotes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                isFavorite={favoriteIds.includes(note.id)}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onFavorite={toggleFavorite}
                onOpen={setSelected}
              />
            ))}
          </ul>
        ) : (
          <p className="muted empty">{notes.length === 0 ? 'no notes yet. add one.' : 'no notes match your filters.'}</p>
        )}

        <p className="muted">
          {remaining} of {notes.length} left
        </p>
      </section>

      {selected && (
        <Suspense fallback={<div className="backdrop muted">loading…</div>}>
          <NoteDetails note={selected} onClose={handleClose} />
        </Suspense>
      )}
    </div>
  );
}
