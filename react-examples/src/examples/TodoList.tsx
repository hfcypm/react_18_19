/**
 * TodoList.tsx - 待办事项列表
 *
 * 功能说明：
 * - 展示 useState 和 useRef 的综合用法
 * - 支持新增、完成切换、删除操作
 * - 实时显示剩余未完成项数量
 *
 * 使用的 React API：
 * - useState: 管理待办列表和输入框状态
 * - useRef: 持久化存储下一个 ID，避免重新渲染时重置
 *
 * TailwindCSS 要点：
 * - space-y-2: 列表项垂直间距
 * - line-through: 已完成项的删除线效果
 * - 条件类名: 根据 done 状态动态切换样式
 */

import { useState, useRef, type FormEvent } from 'react';

/** 待办事项数据结构 */
interface Todo {
  id: number;       // 唯一标识
  text: string;     // 事项文本
  done: boolean;    // 是否已完成
}

/** 待办事项列表组件 - 展示 useState + useRef 的综合用法 */
export default function TodoList() {
  /** 待办事项列表，预置 3 条示例数据 */
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Learn React 18', done: true },
    { id: 2, text: 'Learn TailwindCSS', done: true },
    { id: 3, text: 'Build a project', done: false },
  ]);

  /** 输入框的当前值 */
  const [input, setInput] = useState('');

  /** 使用 useRef 存储下一个 ID，避免每次渲染重置 */
  const nextId = useRef(4);

  /**
   * 添加新的待办事项
   * @param e 表单提交事件
   */
  const addTodo = (e: FormEvent) => {
    e.preventDefault();
    // 忽略空输入
    if (!input.trim()) return;
    // 追加新事项，使用 useRef 保证 ID 唯一递增
    setTodos([...todos, { id: nextId.current++, text: input, done: false }]);
    // 清空输入框
    setInput('');
  };

  /**
   * 切换待办事项的完成状态
   * @param id 待办事项 ID
   */
  const toggleTodo = (id: number) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  /**
   * 删除指定的待办事项
   * @param id 待办事项 ID
   */
  const deleteTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // 计算剩余未完成项数量
  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div className="mx-auto max-w-xl p-6">
      {/* 标题 */}
      <h2 className="mb-4 text-3xl font-bold text-gray-900">Todo List (useState + useRef)</h2>

      {/* 添加事项表单 */}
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

      {/* 待办事项列表 */}
      <ul className="space-y-2">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm"
          >
            {/* 完成状态切换按钮 */}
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

            {/* 事项文本：已完成时显示删除线 */}
            <span
              className={`flex-1 ${todo.done ? 'text-gray-400 line-through' : 'text-gray-700'}`}
            >
              {todo.text}
            </span>

            {/* 删除按钮 */}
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

      {/* 剩余项统计 */}
      <p className="mt-4 text-sm text-gray-500">
        {remaining} item{remaining !== 1 ? 's' : ''} remaining
      </p>
    </div>
  );
}
