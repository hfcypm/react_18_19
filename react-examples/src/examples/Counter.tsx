import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-8">
      <h2 className="text-3xl font-bold text-gray-900">Counter (useState)</h2>
      <div className="text-7xl font-mono font-bold text-primary-600 tabular-nums">
        {count}
      </div>
      <div className="flex gap-4">
        <button
          onClick={() => setCount((c) => c - 1)}
          className="rounded-lg bg-red-500 px-6 py-3 text-lg font-semibold text-white shadow transition hover:bg-red-600 active:scale-95"
        >
          - 1
        </button>
        <button
          onClick={() => setCount(0)}
          className="rounded-lg bg-gray-500 px-6 py-3 text-lg font-semibold text-white shadow transition hover:bg-gray-600 active:scale-95"
        >
          Reset
        </button>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="rounded-lg bg-primary-600 px-6 py-3 text-lg font-semibold text-white shadow transition hover:bg-primary-700 active:scale-95"
        >
          + 1
        </button>
      </div>
    </div>
  );
}
