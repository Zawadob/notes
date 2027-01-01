import { memo } from 'react';
import type { Note } from '../../api/notes';

type Props = {
  note: Note;
  isFavorite: boolean;
  onToggle: (note: Note) => void;
  onDelete: (id: string) => void;
  onFavorite: (id: string) => void;
  onOpen: (note: Note) => void;
};

// memo: skip re-rendering this row when its props haven't changed
export const NoteItem = memo(function NoteItem({
  note,
  isFavorite,
  onToggle,
  onDelete,
  onFavorite,
  onOpen,
}: Props) {
  return (
    <li className={note.done ? 'note done' : 'note'}>
      <input
        type="checkbox"
        checked={note.done}
        onChange={() => onToggle(note)}
        aria-label={`Mark "${note.title}" as ${note.done ? 'not done' : 'done'}`}
      />
      <button className="link" onClick={() => onOpen(note)}>
        {note.title}
      </button>
      <button
        className="text-btn"
        onClick={() => onFavorite(note.id)}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? `Remove "${note.title}" from favorites` : `Add "${note.title}" to favorites`}
      >
        {isFavorite ? 'saved' : 'save'}
      </button>
      <button className="text-btn muted" onClick={() => onDelete(note.id)} aria-label={`Delete "${note.title}"`}>
        remove
      </button>
    </li>
  );
});
