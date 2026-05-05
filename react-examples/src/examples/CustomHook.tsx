import { useState, useEffect } from 'react';

function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore write errors
    }
  }, [key, value]);

  return [value, setValue] as const;
}

export default function CustomHookDemo() {
  const [name, setName] = useLocalStorage('user-name', '');
  const [age, setAge] = useLocalStorage('user-age', 0);
  const [showSaved, setShowSaved] = useState(false);

  const handleSave = () => {
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  return (
    <div className="mx-auto max-w-lg p-6">
      <h2 className="mb-4 text-3xl font-bold text-gray-900">
        Custom Hook (useLocalStorage)
      </h2>

      <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          />
        </div>

        <div>
          <label htmlFor="age" className="mb-1 block text-sm font-medium text-gray-700">
            Age
          </label>
          <input
            id="age"
            type="number"
            value={age || ''}
            onChange={(e) => setAge(Number(e.target.value))}
            placeholder="Enter your age"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full rounded-lg bg-primary-600 py-2 font-semibold text-white shadow transition hover:bg-primary-700 active:scale-95"
        >
          Save to localStorage
        </button>

        {showSaved && (
          <p className="rounded-lg bg-green-50 py-2 text-center text-sm font-medium text-green-700">
            Data saved to localStorage! Refresh the page to verify persistence.
          </p>
        )}

        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-sm text-gray-500">Stored values:</p>
          <pre className="mt-1 font-mono text-sm text-gray-800">
            {JSON.stringify({ name, age }, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
