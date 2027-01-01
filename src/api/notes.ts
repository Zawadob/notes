export type Note = {
  id: string;
  title: string;
  body: string;
  done: boolean;
  createdAt: string;
};

export type NewNote = Pick<Note, 'title' | 'body'>;

const BASE_URL = 'http://localhost:3001/notes';

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  // fetch only rejects on network errors, so 404/500 must be checked by hand
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json() as Promise<T>;
}

export const notesApi = {
  list: () => request<Note[]>(BASE_URL),

  create: (note: NewNote) =>
    request<Note>(BASE_URL, {
      method: 'POST',
      body: JSON.stringify({
        ...note, // the server assigns the id
        done: false,
        createdAt: new Date().toISOString(),
      }),
    }),

  toggle: (note: Note) =>
    request<Note>(`${BASE_URL}/${note.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ done: !note.done }),
    }),

  remove: (id: string) => request<Note>(`${BASE_URL}/${id}`, { method: 'DELETE' }),
};
