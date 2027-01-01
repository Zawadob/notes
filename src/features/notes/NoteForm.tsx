import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { NewNote } from '../../api/notes';

// One schema = validation rules + the TypeScript type
export const noteSchema = z.object({
  title: z.string().trim().min(3, 'Title must be at least 3 characters').max(60, 'Title is too long'),
  body: z.string().trim().max(200, 'Keep it under 200 characters'),
});

type NoteFormValues = z.infer<typeof noteSchema>;

type Props = {
  onSubmit: (note: NewNote) => Promise<unknown>;
};

export function NoteForm({ onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NoteFormValues>({
    resolver: zodResolver(noteSchema),
    defaultValues: { title: '', body: '' },
  });

  async function submit(values: NoteFormValues) {
    await onSubmit(values);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="section note-form" noValidate>
      <h2 className="section-title">new note</h2>

      <label htmlFor="title">Title</label>
      <input id="title" {...register('title')} aria-invalid={!!errors.title} />
      {errors.title && <p className="field-error">{errors.title.message}</p>}

      <label htmlFor="body">Details</label>
      <textarea id="body" rows={3} {...register('body')} aria-invalid={!!errors.body} />
      {errors.body && <p className="field-error">{errors.body.message}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving…' : 'Add note'}
      </button>
    </form>
  );
}
