import { useEffect, useRef } from 'react';
import type { Note } from '../../api/notes';

type Props = { note: Note; onClose: () => void };

// Loaded with React.lazy, so this code is only downloaded when a note is opened
export default function NoteDetails({ note, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus(); // move keyboard focus into the dialog

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey); // cleanup prevents leaked listeners
  }, [onClose]);

  return (
    <div className="backdrop" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-title"
        className="card dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="label">note</p>
        <h2 id="note-title" className="dialog-title">{note.title}</h2>
        <p>{note.body || <span className="muted">no details.</span>}</p>
        <p className="muted">
          {note.done ? 'done' : 'active'} · created {new Date(note.createdAt).toLocaleDateString()}
        </p>
        <button ref={closeRef} className="btn-outline wide" onClick={onClose}>
          close
        </button>
      </div>
    </div>
  );
}
