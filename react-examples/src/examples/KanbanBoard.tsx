import { useState, useCallback, useEffect } from 'react';

const cards = [
  { id: 1, title: 'React 18', color: 'bg-blue-500', tags: ['Concurrent', 'Transitions'] },
  { id: 2, title: 'React 19', color: 'bg-purple-500', tags: ['use()', 'Actions'] },
  { id: 3, title: 'TailwindCSS', color: 'bg-teal-500', tags: ['Utility-first', 'Responsive'] },
  { id: 4, title: 'TypeScript', color: 'bg-indigo-500', tags: ['Type-safe', 'DX'] },
  { id: 5, title: 'Vite', color: 'bg-yellow-500', tags: ['Fast', 'HMR'] },
  { id: 6, title: 'ESLint', color: 'bg-orange-500', tags: ['Linting', 'Quality'] },
  { id: 7, title: 'React Router', color: 'bg-pink-500', tags: ['Navigation', 'SPA'] },
  { id: 8, title: 'Zustand', color: 'bg-green-500', tags: ['State', 'Minimal'] },
  { id: 9, title: 'Framer Motion', color: 'bg-red-500', tags: ['Animation', 'Gestures'] },
];

export default function KanbanBoard() {
  const [columns, setColumns] = useState({
    backlog: ['React 18', 'React 19', 'TailwindCSS'],
    progress: ['TypeScript', 'Vite'],
    done: ['ESLint'],
  });
  const [dragging, setDragging] = useState<string | null>(null);

  const handleDragStart = useCallback((task: string) => {
    setDragging(task);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback((column: string) => {
    if (!dragging) return;
    setColumns((prev) => {
      const next = { ...prev };
      // Remove from source
      for (const col of Object.keys(next)) {
        next[col as keyof typeof next] = next[col as keyof typeof next].filter((t) => t !== dragging);
      }
      // Add to target
      next[column as keyof typeof next] = [...next[column as keyof typeof next], dragging];
      return next;
    });
    setDragging(null);
  }, [dragging]);

  const colMeta = [
    { key: 'backlog' as const, label: 'Backlog', bg: 'bg-gray-100', border: 'border-gray-300' },
    { key: 'progress' as const, label: 'In Progress', bg: 'bg-blue-50', border: 'border-blue-300' },
    { key: 'done' as const, label: 'Done', bg: 'bg-green-50', border: 'border-green-300' },
  ];

  return (
    <div className="mx-auto max-w-5xl p-6">
      <h2 className="mb-4 text-3xl font-bold text-gray-900">Kanban Board (Drag & Drop)</h2>
      <p className="mb-6 text-gray-600">
        Drag cards between columns. Uses native HTML drag-and-drop with <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-primary-600">useState</code> and <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-primary-600">useCallback</code>.
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        {colMeta.map((col) => (
          <div
            key={col.key}
            className={`rounded-xl border-2 border-dashed ${col.border} ${col.bg} p-4 transition-colors ${
              dragging ? 'border-primary-400' : ''
            }`}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(col.key)}
          >
            <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-700">
              {col.label}
              <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-600">
                {columns[col.key].length}
              </span>
            </h3>
            <div className="space-y-2">
              {columns[col.key].map((task) => {
                const card = cards.find((c) => c.title === task);
                return (
                  <div
                    key={task}
                    draggable
                    onDragStart={() => handleDragStart(task)}
                    className={`cursor-grab rounded-lg bg-white p-3 shadow-sm transition active:cursor-grabbing ${
                      dragging === task ? 'opacity-50' : 'hover:shadow-md'
                    }`}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <div className={`h-3 w-3 rounded-full ${card?.color || 'bg-gray-400'}`} />
                      <span className="font-medium text-gray-800">{task}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {card?.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
              {columns[col.key].length === 0 && (
                <p className="py-8 text-center text-sm text-gray-400">Drop here</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
