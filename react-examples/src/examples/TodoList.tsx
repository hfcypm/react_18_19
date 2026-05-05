import { useState, useRef, type FormEvent } from 'react';

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Learn React 18', done: true },
    { id: 2, text: 'Learn TailwindCSS', done: true },
    { id: 3, text: 'Build a project', done: false },
  ]);
  const [input, setInput] = useState('');
  const nextId = useRef(4);

  const addTodo = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTodos([...todos, { id: nextId.current++, text: input, done: false }]);
    setInput('');
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div className="mx-auto max-w-xl p-6">
      <h2 className="mb-4 text-3xl font-bold text-gray-900">Todo List (useState + useRef)</h2>

      <form onSubmit={addTodo} className="mb-6 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new todo..."
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
        />
        <button
          type="submit"
          className="rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white shadow transition hover:bg-primary-700 active:scale-95"
        >
          Add
        </button>
      </form>

      <ul className="space-y-2">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm"
          >
            <button
              onClick={() => toggleTodo(todo.id)}
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
                todo.done
                  ? 'border-green-500 bg-green-500 text-white'
                  : 'border-gray-300 hover:border-primary-500'
              }`}
            >
              {todo.done && (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
            <span
              className={`flex-1 ${todo.done ? 'text-gray-400 line-through' : 'text-gray-700'}`}
            >
              {todo.text}
            </span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="rounded p-1 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-sm text-gray-500">
        {remaining} item{remaining !== 1 ? 's' : ''} remaining
      </p>
    </div>
  );
}
