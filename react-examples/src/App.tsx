import { useState, lazy, Suspense, type ComponentType } from 'react';

const examples: { id: string; label: string; category: string; component: ComponentType }[] = [
  { id: 'counter', label: 'Counter', category: 'React 18', component: lazy(() => import('./examples/Counter')) },
  { id: 'todo', label: 'Todo List', category: 'React 18', component: lazy(() => import('./examples/TodoList')) },
  { id: 'theme', label: 'Theme Switcher', category: 'React 18', component: lazy(() => import('./examples/ThemeSwitcher')) },
  { id: 'custom-hook', label: 'useLocalStorage', category: 'React 18', component: lazy(() => import('./examples/CustomHook')) },
  { id: 'reducer', label: 'useReducer', category: 'React 18', component: lazy(() => import('./examples/UseReducerDemo')) },
  { id: 'transition', label: 'useTransition', category: 'React 18', component: lazy(() => import('./examples/UseTransitionDemo')) },
  { id: 'deferred', label: 'useDeferredValue', category: 'React 18', component: lazy(() => import('./examples/UseDeferredValueDemo')) },
  { id: 'use-id', label: 'useId', category: 'React 18', component: lazy(() => import('./examples/UseIdDemo')) },
  { id: 'fetch', label: 'Fetch Data', category: 'React 18', component: lazy(() => import('./examples/FetchData')) },
  { id: 'use', label: 'use() Hook', category: 'React 19', component: lazy(() => import('./examples/UseHookDemo')) },
  { id: 'actions', label: 'useActionState', category: 'React 19', component: lazy(() => import('./examples/ActionsDemo')) },
  { id: 'optimistic', label: 'useOptimistic', category: 'React 19', component: lazy(() => import('./examples/OptimisticUIDemo')) },
  { id: 'kanban', label: 'Kanban Board', category: '综合案例', component: lazy(() => import('./examples/KanbanBoard')) },
  { id: 'life', label: 'Game of Life', category: '综合案例', component: lazy(() => import('./examples/GameOfLife')) },
];

const categories = ['全部', 'React 18', 'React 19', '综合案例'];

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="flex flex-col items-center gap-3">
        <svg className="h-10 w-10 animate-spin text-primary-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <p className="text-sm text-gray-500">Loading component...</p>
      </div>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(examples[0].id);
  const [activeCategory, setActiveCategory] = useState('全部');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = activeCategory === '全部' ? examples : examples.filter((e) => e.category === activeCategory);
  const currentExample = examples.find((e) => e.id === selected);
  const CurrentComponent = currentExample?.component;

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-72 transform border-r border-gray-200 bg-white shadow-lg transition-transform duration-300 lg:relative lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:w-72'
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="border-b border-gray-200 p-5">
            <h1 className="text-xl font-bold text-gray-900">React Examples</h1>
            <p className="mt-1 text-sm text-gray-500">React 18 & 19 + TailwindCSS</p>
          </div>

          {/* Category filter */}
          <div className="flex gap-1 border-b border-gray-200 px-4 py-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  activeCategory === cat
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Examples list */}
          <nav className="flex-1 overflow-y-auto p-3">
            {filtered.map((example) => (
              <button
                key={example.id}
                onClick={() => {
                  setSelected(example.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                  selected === example.id
                    ? 'bg-primary-50 font-medium text-primary-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    example.category === 'React 19'
                      ? 'bg-purple-500'
                      : example.category === 'React 18'
                        ? 'bg-blue-500'
                        : 'bg-green-500'
                  }`}
                />
                <span className="truncate">{example.label}</span>
                <span className="ml-auto shrink-0 text-xs text-gray-400">{example.category}</span>
              </button>
            ))}
          </nav>

          {/* Footer */}
          <div className="border-t border-gray-200 p-4 text-xs text-gray-400">
            <span className="rounded-full bg-blue-100 px-2 py-0.5 text-blue-600">18</span>
            {' '}
            <span className="rounded-full bg-purple-100 px-2 py-0.5 text-purple-600">19</span>
            {' '}
            <span className="rounded-full bg-green-100 px-2 py-0.5 text-green-600">综合</span>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        {/* Mobile header */}
        <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <h1 className="font-semibold text-gray-900">{currentExample?.label}</h1>
        </div>

        {/* Content */}
        <Suspense fallback={<LoadingFallback />}>
          {CurrentComponent ? <CurrentComponent /> : <LoadingFallback />}
        </Suspense>
      </main>
    </div>
  );
}
