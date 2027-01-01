import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { notesApi, type Note, type NewNote } from '../../api/notes';

const NOTES_KEY = ['notes'] as const;

/** Reads notes from the server cache. Suspends while loading, throws to the error boundary on failure. */
export function useNotes() {
  return useSuspenseQuery({ queryKey: NOTES_KEY, queryFn: notesApi.list });
}

export function useCreateNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (note: NewNote) => notesApi.create(note),
    // The cached list is now out of date, so refetch it
    onSuccess: () => queryClient.invalidateQueries({ queryKey: NOTES_KEY }),
  });
}

export function useToggleNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (note: Note) => notesApi.toggle(note),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: NOTES_KEY }),
  });
}

/** Optimistic delete: the note disappears at once and comes back if the server fails. */
export function useDeleteNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => notesApi.remove(id),

    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: NOTES_KEY }); // stop a refetch overwriting us
      const previous = queryClient.getQueryData<Note[]>(NOTES_KEY); // snapshot for rollback
      queryClient.setQueryData<Note[]>(NOTES_KEY, (old = []) => old.filter((n) => n.id !== id));
      return { previous };
    },

    onError: (_error, _id, context) => {
      if (context?.previous) queryClient.setQueryData(NOTES_KEY, context.previous); // rollback
    },

    onSettled: () => queryClient.invalidateQueries({ queryKey: NOTES_KEY }), // resync with server
  });
}
