import { useState, useTransition, type ReactNode } from 'react';

// Generate a large list of items to demonstrate useTransition
function generateItems(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    name: `Item ${i + 1}`,
    description: `This is a description for item ${i + 1}. It contains some text to simulate real data.`,
    category: ['Electronics', 'Books', 'Clothing', 'Home', 'Sports'][i % 5],
  }));
}

const allItems = generateItems(5000);

function ItemList({ items }: { items: typeof allItems }) {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm"
        >
          <div>
            <span className="font-medium text-gray-900">{item.name}</span>
            <span className="ml-2 text-sm text-gray-500">{item.description}</span>
          </div>
          <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700">
            {item.category}
          </span>
        </div>
      ))}
    </div>
  );
}

function PendingOverlay({ isPending }: { isPending: boolean }) {
  if (!isPending) return null;
  return (
    <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-white/80 backdrop-blur-sm">
      <div className="flex items-center gap-3 rounded-lg bg-gray-900 px-5 py-3 text-white shadow-lg">
        <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <span className="font-medium">Rendering {allItems.length} items...</span>
      </div>
    </div>
  );
}

export default function UseTransitionDemo() {
  const [query, setQuery] = useState('');
  const [displayQuery, setDisplayQuery] = useState('');
  const [isPending, startTransition] = useTransition();

  const filteredItems = allItems.filter(
    (item) =>
      item.name.toLowerCase().includes(displayQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(displayQuery.toLowerCase())
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    startTransition(() => {
      setDisplayQuery(value);
    });
  };

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h2 className="mb-4 text-3xl font-bold text-gray-900">
        useTransition (React 18 Concurrent)
      </h2>

      <p className="mb-4 text-gray-600">
        Type to filter {allItems.length.toLocaleString()} items. The input stays responsive thanks to
        <code className="mx-1 rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-primary-600">
          useTransition
        </code>
        — it marks the list re-render as low priority.
      </p>

      <div className="relative mb-6">
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search items..."
          className="w-full rounded-lg border border-gray-300 px-4 py-3 pl-11 text-lg shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
        />
        <svg
          className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      <div className="relative">
        <PendingOverlay isPending={isPending} />
        <div className="max-h-[28rem] overflow-y-auto pr-1">
          {filteredItems.length > 0 ? (
            <ItemList items={filteredItems} />
          ) : (
            <p className="py-12 text-center text-gray-500">No items found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
