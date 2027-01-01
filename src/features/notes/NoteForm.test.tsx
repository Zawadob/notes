import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NoteForm } from './NoteForm';

describe('NoteForm', () => {
  it('shows a validation error and does not submit when the title is too short', async () => {
    const onSubmit = vi.fn();
    render(<NoteForm onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText('Title'), 'Hi');
    await userEvent.click(screen.getByRole('button', { name: 'Add note' }));

    expect(await screen.findByText('Title must be at least 3 characters')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits valid values and clears the form', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<NoteForm onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText('Title'), 'Buy fabric');
    await userEvent.type(screen.getByLabelText('Details'), 'Denim, 3 metres');
    await userEvent.click(screen.getByRole('button', { name: 'Add note' }));

    expect(onSubmit).toHaveBeenCalledWith({ title: 'Buy fabric', body: 'Denim, 3 metres' });
    expect(screen.getByLabelText('Title')).toHaveValue('');
  });
});
