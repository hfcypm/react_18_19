import { useActionState } from 'react';

interface FormState {
  message: string;
  status: 'idle' | 'success' | 'error';
}

// Simulate an async form action
async function subscribeAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const email = formData.get('email') as string;
  const agree = formData.get('agree');

  if (!email || !email.includes('@')) {
    return { message: 'Please enter a valid email address.', status: 'error' };
  }
  if (!agree) {
    return { message: 'You must agree to the terms.', status: 'error' };
  }

  // Simulate network request
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return { message: `Successfully subscribed ${email}!`, status: 'success' };
}

const initialState: FormState = { message: '', status: 'idle' };

export default function ActionsDemo() {
  const [state, formAction, isPending] = useActionState(subscribeAction, initialState);

  const isError = state.status === 'error';
  const isSuccess = state.status === 'success';

  return (
    <div className="mx-auto max-w-lg p-6">
      <h2 className="mb-4 text-3xl font-bold text-gray-900">
        useActionState + Actions (React 19)
      </h2>

      <p className="mb-6 text-gray-600">
        React 19 introduces built-in form actions. <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-primary-600">useActionState</code>{' '}
        manages form state while an async action runs.
      </p>

      <form action={formAction} className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div>
          <label htmlFor="email-input" className="mb-1 block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            id="email-input"
            type="email"
            name="email"
            placeholder="you@example.com"
            disabled={isPending}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
          />
        </div>

        <label className="flex items-start gap-2">
          <input
            type="checkbox"
            name="agree"
            disabled={isPending}
            className="mt-1 h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 disabled:cursor-not-allowed"
          />
          <span className="text-sm text-gray-700">
            I agree to receive the newsletter and accept the terms of service.
          </span>
        </label>

        <button
          type="submit"
          disabled={isPending}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-600 py-2.5 font-semibold text-white shadow transition hover:bg-primary-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending && (
            <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          )}
          {isPending ? 'Subscribing...' : 'Subscribe'}
        </button>

        {state.message && (
          <div
            className={`rounded-lg p-3 text-sm font-medium ${
              isError
                ? 'border border-red-200 bg-red-50 text-red-700'
                : 'border border-green-200 bg-green-50 text-green-700'
            }`}
          >
            {state.message}
          </div>
        )}
      </form>
    </div>
  );
}
