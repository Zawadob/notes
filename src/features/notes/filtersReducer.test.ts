import type { Note } from '../../api/notes';
import { applyFilters, filtersReducer, initialFilters } from './filtersReducer';

const notes: Note[] = [
  { id: '1', title: 'Banana', body: '', done: true, createdAt: '2026-01-01T00:00:00.000Z' },
  { id: '2', title: 'Apple', body: 'fruit', done: false, createdAt: '2026-01-03T00:00:00.000Z' },
  { id: '3', title: 'Cherry', body: '', done: false, createdAt: '2026-01-02T00:00:00.000Z' },
];

describe('filtersReducer', () => {
  it('returns a new object and never mutates the old state', () => {
    const next = filtersReducer(initialFilters, { type: 'setStatus', status: 'done' });
    expect(next).not.toBe(initialFilters);
    expect(initialFilters.status).toBe('all');
    expect(next.status).toBe('done');
  });
});

describe('applyFilters', () => {
  it('filters by status and search text', () => {
    const result = applyFilters(notes, { status: 'active', sort: 'title', query: 'fru' }, []);
    expect(result.map((n) => n.id)).toEqual(['2']);
  });

  it('sorts newest first without mutating the input array', () => {
    const before = [...notes];
    const result = applyFilters(notes, { ...initialFilters }, []);
    expect(result.map((n) => n.id)).toEqual(['2', '3', '1']);
    expect(notes).toEqual(before);
  });

  it('shows only favorites', () => {
    const result = applyFilters(notes, { ...initialFilters, status: 'favorites' }, ['3']);
    expect(result.map((n) => n.title)).toEqual(['Cherry']);
  });
});
