import { useState, useDeferredValue, useMemo } from 'react';

const words = [
  'apple', 'banana', 'cherry', 'date', 'elderberry', 'fig', 'grape', 'honeydew',
  'kiwi', 'lemon', 'mango', 'nectarine', 'orange', 'papaya', 'quince', 'raspberry',
  'strawberry', 'tangerine', 'ugli', 'vanilla', 'watermelon', 'ximenia', 'yuzu',
  'apricot', 'blueberry', 'coconut', 'dragonfruit', 'eggplant', 'feijoa',
  'gooseberry', 'huckleberry', 'jackfruit', 'kumquat', 'lime', 'mulberry',
];

// Simulate a slow render by generating extra work
function SlowList({ filter }: { filter: string }) {
  const items = useMemo(() => {
    const matched = words.filter((w) => w.includes(filter.toLowerCase()));
    // Add artificial computation to simulate slow rendering
    const result: React.ReactNode[] = [];
    for (const item of matched) {
      result.push(
        <li
          key={item}
          className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm"
        >
          <span className="font-medium text-gray-800 capitalize">{item}</span>
          <span className="text-xs text-gray-400">
            {Array.from({ length: 100 }, () => Math.random().toString(36)).join('').length} chars
          </span>
        </li>
      );
    }
    return result;
  }, [filter]);

  if (items.length === 0) {
    return <p className="py-8 text-center text-gray-500">No matching fruits found.</p>;
  }

  return <ul className="space-y-2">{items}</ul>;
}

export default function UseDeferredValueDemo() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  return (
    <div className="mx-auto max-w-lg p-6">
      <h2 className="mb-4 text-3xl font-bold text-gray-900">
        useDeferredValue (React 18)
      </h2>

      <p className="mb-4 text-gray-600">
        Type to search fruits. The list renders with a deferred value, keeping the input responsive.
      </p>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search fruits..."
        className="mb-6 w-full rounded-lg border border-gray-300 px-4 py-3 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
      />

      <div className="rounded-lg bg-gray-50 p-3 mb-4">
        <div className="flex justify-between text-xs text-gray-500">
          <span>Input value: <code className="font-mono text-primary-600">{query || '(empty)'}</code></span>
          <span>Deferred value: <code className="font-mono text-green-600">{deferredQuery || '(empty)'}</code></span>
        </div>
        {query !== deferredQuery && (
          <div className="mt-1 flex items-center gap-2 text-xs text-amber-600">
            <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Deferred update pending...
          </div>
        )}
      </div>

      <SlowList filter={deferredQuery} />
    </div>
  );
}
