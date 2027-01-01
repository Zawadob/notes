import { useActionState } from 'react';

type FeedbackState = { status: 'idle' | 'error' | 'success'; message: string };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// React 19 action: receives the previous state + the form's data, returns the next state
async function sendFeedback(_prev: FeedbackState, formData: FormData): Promise<FeedbackState> {
  const message = String(formData.get('message') ?? '').trim();
  if (message.length < 5) return { status: 'error', message: 'Please write at least 5 characters.' };

  await wait(800); // pretend to call a server
  return { status: 'success', message: `Thanks! We received: "${message}"` };
}

export function FeedbackForm() {
  const [state, formAction, isPending] = useActionState<FeedbackState, FormData>(sendFeedback, {
    status: 'idle',
    message: '',
  });

  return (
    <form action={formAction} className="section feedback">
      <h2 className="section-title">feedback</h2>
      <label htmlFor="message">What do you think of this app?</label>
      <input id="message" name="message" />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Sending…' : 'Send'}
      </button>
      {state.status !== 'idle' && (
        <p role="status" className={state.status === 'error' ? 'field-error' : 'success'}>
          {state.message}
        </p>
      )}
    </form>
  );
}
