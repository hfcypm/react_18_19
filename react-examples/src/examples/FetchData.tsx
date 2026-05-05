import { useEffect, useRef, useState } from 'react';

export default function FetchData() {
  const [data, setData] = useState<{ name: string; email: string; phone: string; website: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState(1);
  const abortRef = useRef<AbortController | null>(null);

  const fetchUser = async (id: number) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setData(json);
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== 'AbortError') {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser(userId);
    return () => abortRef.current?.abort();
  }, [userId]);

  return (
    <div className="mx-auto max-w-lg p-6">
      <h2 className="mb-4 text-3xl font-bold text-gray-900">
        Fetch Data (useEffect + AbortController)
      </h2>

      <div className="mb-6 flex items-center gap-3">
        <label htmlFor="user-id" className="text-sm font-medium text-gray-700">User ID:</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((id) => (
            <button
              key={id}
              onClick={() => setUserId(id)}
              className={`h-9 w-9 rounded-lg text-sm font-semibold transition active:scale-95 ${
                id === userId
                  ? 'bg-primary-600 text-white shadow'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {id}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center rounded-xl border border-gray-200 bg-white py-16 shadow-sm">
          <svg className="h-8 w-8 animate-spin text-primary-600" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          Error: {error}
        </div>
      )}

      {data && !loading && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 text-xl font-bold text-primary-700">
              {data.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">{data.name}</h3>
              <p className="text-sm text-gray-500">User #{userId}</p>
            </div>
          </div>
          <dl className="space-y-3 divide-y divide-gray-100">
            <div className="flex justify-between pt-2">
              <dt className="text-sm text-gray-500">Email</dt>
              <dd className="text-sm font-medium text-gray-900">{data.email}</dd>
            </div>
            <div className="flex justify-between pt-3">
              <dt className="text-sm text-gray-500">Phone</dt>
              <dd className="text-sm font-medium text-gray-900">{data.phone}</dd>
            </div>
            <div className="flex justify-between pt-3">
              <dt className="text-sm text-gray-500">Website</dt>
              <dd className="text-sm font-medium text-primary-600">{data.website}</dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}
