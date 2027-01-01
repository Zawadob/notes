import { createClient } from '@supabase/supabase-js';

export type Note = {
  id: string;
  title: string;
  body: string;
  done: boolean;
  createdAt: string;
};

export type NewNote = Pick<Note, 'title' | 'body'>;

// How a note looks in the Supabase table (column names use snake_case)
type NoteRow = {
  id: string;
  title: string;
  body: string;
  done: boolean;
  created_at: string;
};

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_KEY;

const supabase = url && key ? createClient(url, key) : null;

function db() {
  if (!supabase) throw new Error('Missing Supabase settings (VITE_SUPABASE_URL and VITE_SUPABASE_KEY)');
  return supabase.from('notes');
}

const toNote = (row: NoteRow): Note => ({
  id: row.id,
  title: row.title,
  body: row.body,
  done: row.done,
  createdAt: row.created_at,
});

export const notesApi = {
  list: async (): Promise<Note[]> => {
    const { data, error } = await db().select('*').order('created_at');
    if (error) throw new Error(error.message);
    return (data as NoteRow[]).map(toNote);
  },

  create: async (note: NewNote): Promise<Note> => {
    const { data, error } = await db().insert({ title: note.title, body: note.body }).select().single();
    if (error) throw new Error(error.message);
    return toNote(data as NoteRow);
  },

  toggle: async (note: Note): Promise<Note> => {
    const { data, error } = await db().update({ done: !note.done }).eq('id', note.id).select().single();
    if (error) throw new Error(error.message);
    return toNote(data as NoteRow);
  },

  remove: async (id: string): Promise<void> => {
    const { error } = await db().delete().eq('id', id);
    if (error) throw new Error(error.message);
  },
};
