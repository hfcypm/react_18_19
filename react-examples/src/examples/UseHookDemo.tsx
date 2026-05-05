import { use, useState, createContext, type ReactNode, Suspense } from 'react';

// --- use() with Context ---
const UserContext = createContext<{ name: string; role: string } | null>(null);

function ProfileCard() {
  const user = use(UserContext);
  if (!user) return <p className="text-gray-500">No user context available.</p>;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-lg font-bold text-primary-700">
          {user.name.charAt(0)}
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">{user.name}</h3>
          <p className="text-sm text-gray-500">{user.role}</p>
        </div>
      </div>
      <p className="text-sm text-gray-600">
        This component reads context via <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs text-primary-600">use()</code> instead of <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs text-gray-600">useContext()</code>.
      </p>
    </div>
  );
}

// --- use() with Promise ---
interface Repo {
  id: number;
  name: string;
  description: string;
  stargazers_count: number;
  language: string;
}

const repoPromise = fetch('https://api.github.com/repos/facebook/react')
  .then((r) => r.json()) as Promise<Repo>;

function RepoInfo() {
  const repo = use(repoPromise);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">{repo.name}</h3>
        <span className="flex items-center gap-1 rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700">
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          {repo.stargazers_count.toLocaleString()}
        </span>
      </div>
      <p className="mb-3 text-sm text-gray-600">{repo.description}</p>
      <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
        {repo.language}
      </span>
    </div>
  );
}

export default function UseHookDemo() {
  const [showContext, setShowContext] = useState(true);

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h2 className="mb-4 text-3xl font-bold text-gray-900">use() Hook (React 19)</h2>

      <p className="mb-6 text-gray-600">
        React 19 introduces <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-primary-600">use()</code>, a new hook for reading resources like Promises and Context directly.
      </p>

      {/* use() with Context */}
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-3">
          <h3 className="text-xl font-semibold text-gray-900">use() with Context</h3>
          <button
            onClick={() => setShowContext(!showContext)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition active:scale-95 ${
              showContext
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {showContext ? 'Active' : 'Null'}
          </button>
        </div>
        <UserContext.Provider value={showContext ? { name: 'Alice Chen', role: 'Senior Engineer' } : null}>
          <ProfileCard />
        </UserContext.Provider>
      </div>

      {/* use() with Promise */}
      <div>
        <h3 className="mb-4 text-xl font-semibold text-gray-900">use() with Promise</h3>
        <Suspense
          fallback={
            <div className="flex items-center justify-center rounded-xl border border-gray-200 bg-white py-16 shadow-sm">
              <svg className="h-8 w-8 animate-spin text-primary-600" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
          }
        >
          <RepoInfo />
        </Suspense>
      </div>
    </div>
  );
}
