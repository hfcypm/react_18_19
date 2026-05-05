import { useOptimistic, useState, type FormEvent } from 'react';

interface Message {
  id: number;
  text: string;
  sending: boolean;
}

async function sendMessage(text: string): Promise<{ id: number }> {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return { id: Date.now() };
}

export default function OptimisticUIDemo() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'Hey! How are you?', sending: false },
    { id: 2, text: 'I am good, thanks! Working on React 19.', sending: false },
  ]);
  const [input, setInput] = useState('');

  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (prev: Message[], newText: string) => [
      ...prev,
      { id: Date.now(), text: newText, sending: true },
    ]
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const text = input;
    setInput('');

    addOptimisticMessage(text);

    const result = await sendMessage(text);

    setMessages((prev) =>
      prev.map((m) => (m.sending && m.text === text ? { ...m, id: result.id, sending: false } : m))
    );
  };

  return (
    <div className="mx-auto max-w-lg p-6">
      <h2 className="mb-4 text-3xl font-bold text-gray-900">
        useOptimistic (React 19)
      </h2>

      <p className="mb-6 text-gray-600">
        Show an optimistic update before the server responds, then reconcile when the real data arrives.
      </p>

      <div className="flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        {/* Messages */}
        <div className="flex max-h-80 flex-col gap-3 overflow-y-auto p-4">
          {optimisticMessages.map((msg) => (
            <div
              key={msg.id}
              className={`ml-auto max-w-[80%] self-end rounded-2xl px-4 py-2 ${
                msg.sending
                  ? 'bg-gray-200 text-gray-500'
                  : 'bg-primary-600 text-white'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              {msg.sending && (
                <div className="mt-1 flex items-center gap-1 text-xs">
                  <svg className="h-3 w-3 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Sending...
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="flex gap-2 border-t border-gray-200 p-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          />
          <button
            type="submit"
            className="rounded-full bg-primary-600 px-5 py-2 text-sm font-semibold text-white shadow transition hover:bg-primary-700 active:scale-95"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
