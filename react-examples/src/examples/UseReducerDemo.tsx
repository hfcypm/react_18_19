import { useReducer, useRef, type FormEvent } from 'react';

type Action =
  | { type: 'ADD'; text: string }
  | { type: 'TOGGLE'; id: number }
  | { type: 'DELETE'; id: number }
  | { type: 'CLEAR_COMPLETED' };

interface Task {
  id: number;
  text: string;
  completed: boolean;
  createdAt: number;
}

function taskReducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case 'ADD':
      return [
        ...state,
        { id: Date.now(), text: action.text, completed: false, createdAt: Date.now() },
      ];
    case 'TOGGLE':
      return state.map((t) => (t.id === action.id ? { ...t, completed: !t.completed } : t));
    case 'DELETE':
      return state.filter((t) => t.id !== action.id);
    case 'CLEAR_COMPLETED':
      return state.filter((t) => !t.completed);
    default:
      return state;
  }
}

export default function UseReducerDemo() {
  const [tasks, dispatch] = useReducer(taskReducer, []);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = inputRef.current?.value.trim();
    if (text) {
      dispatch({ type: 'ADD', text });
      inputRef.current!.value = '';
    }
  };

  const completed = tasks.filter((t) => t.completed).length;
  const progress = tasks.length > 0 ? (completed / tasks.length) * 100 : 0;

  return (
    <div className="mx-auto max-w-xl p-6">
      <h2 className="mb-4 text-3xl font-bold text-gray-900">
        useReducer (React 18)
      </h2>

      <p className="mb-4 text-gray-600">
        A more powerful alternative to <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-primary-600">useState</code> for complex state logic with reducers.
      </p>

      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          ref={inputRef}
          type="text"
          placeholder="Add a task..."
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
        />
        <button
          type="submit"
          className="rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white shadow transition hover:bg-primary-700 active:scale-95"
        >
          Add Task
        </button>
      </form>

      {/* Progress bar */}
      {tasks.length > 0 && (
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>{completed}/{tasks.length} completed</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-green-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Task list */}
      <ul className="space-y-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm"
          >
            <button
              onClick={() => dispatch({ type: 'TOGGLE', id: task.id })}
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
                task.completed
                  ? 'border-green-500 bg-green-500 text-white'
                  : 'border-gray-300 hover:border-primary-500'
              }`}
            >
              {task.completed && (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
            <span
              className={`flex-1 ${task.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}
            >
              {task.text}
            </span>
            <button
              onClick={() => dispatch({ type: 'DELETE', id: task.id })}
              className="rounded p-1 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </li>
        ))}
      </ul>

      {completed > 0 && (
        <button
          onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}
          className="mt-4 text-sm text-primary-600 hover:text-primary-700 hover:underline"
        >
          Clear {completed} completed task{completed > 1 ? 's' : ''}
        </button>
      )}

      {tasks.length === 0 && (
        <p className="py-8 text-center text-gray-400">No tasks yet. Add one above!</p>
      )}
    </div>
  );
}
