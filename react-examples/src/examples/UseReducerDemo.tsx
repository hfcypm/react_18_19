/**
 * UseReducerDemo.tsx - useReducer 示例
 *
 * 功能说明：
 * - 展示 useReducer 处理复杂状态逻辑的用法
 * - 实现带进度条的任务管理
 * - 使用 reducer pattern 统一管理多种操作
 *
 * 使用的 React API：
 * - useReducer: 替代 useState 管理复杂状态
 * - useRef: 获取输入框引用，提交后清空
 *
 * TailwindCSS 要点：
 * - 进度条: 使用内联样式设置宽度百分比
 * - transition-all duration-300: 进度条平滑过渡
 * - divide-y: 列表项之间的分隔线
 */

import { useReducer, useRef, type FormEvent } from 'react';

/**
 * 定义 reducer 支持的所有 Action 类型
 * - ADD: 添加新任务
 * - TOGGLE: 切换任务完成状态
 * - DELETE: 删除任务
 * - CLEAR_COMPLETED: 清除所有已完成的任务
 */
type Action =
  | { type: 'ADD'; text: string }
  | { type: 'TOGGLE'; id: number }
  | { type: 'DELETE'; id: number }
  | { type: 'CLEAR_COMPLETED' };

/** 任务数据结构 */
interface Task {
  id: number;        // 唯一标识
  text: string;      // 任务文本
  completed: boolean; // 是否已完成
  createdAt: number; // 创建时间戳
}

/**
 * 任务 reducer 函数
 * 纯函数：接收当前状态和动作，返回新状态
 * @param state 当前任务列表
 * @param action 要执行的操作
 * @returns 新的任务列表
 */
function taskReducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    // 添加新任务
    case 'ADD':
      return [
        ...state,
        { id: Date.now(), text: action.text, completed: false, createdAt: Date.now() },
      ];
    // 切换任务的完成状态
    case 'TOGGLE':
      return state.map((t) => (t.id === action.id ? { ...t, completed: !t.completed } : t));
    // 删除指定任务
    case 'DELETE':
      return state.filter((t) => t.id !== action.id);
    // 清除所有已完成的任务
    case 'CLEAR_COMPLETED':
      return state.filter((t) => !t.completed);
    default:
      return state;
  }
}

/** useReducer 演示组件 */
export default function UseReducerDemo() {
  /**
   * 使用 useReducer 管理任务列表
   * tasks: 当前任务列表状态
   * dispatch: 派发 action 的函数
   */
  const [tasks, dispatch] = useReducer(taskReducer, []);

  /** 输入框引用，用于提交后清空值 */
  const inputRef = useRef<HTMLInputElement>(null);

  /**
   * 表单提交处理
   * 派发 ADD action 添加新任务
   */
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = inputRef.current?.value.trim();
    if (text) {
      dispatch({ type: 'ADD', text });
      inputRef.current!.value = '';
    }
  };

  // 计算已完成任务数量和完成进度百分比
  const completed = tasks.filter((t) => t.completed).length;
  const progress = tasks.length > 0 ? (completed / tasks.length) * 100 : 0;

  return (
    <div className="mx-auto max-w-xl p-6">
      {/* 标题 */}
      <h2 className="mb-4 text-3xl font-bold text-gray-900">
        useReducer (React 18)
      </h2>

      {/* 说明文字 */}
      <p className="mb-4 text-gray-600">
        A more powerful alternative to <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-primary-600">useState</code> for complex state logic with reducers.
      </p>

      {/* 添加任务表单 */}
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

      {/* 进度条：有任务时才显示 */}
      {tasks.length > 0 && (
        <div className="mb-4">
          {/* 进度文字 */}
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>{completed}/{tasks.length} completed</span>
            <span>{Math.round(progress)}%</span>
          </div>
          {/* 进度条轨道 */}
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
            {/* 进度条填充：使用内联样式设置宽度 */}
            <div
              className="h-full rounded-full bg-green-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* 任务列表 */}
      <ul className="space-y-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm"
          >
            {/* 完成状态切换按钮 */}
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

            {/* 任务文本 */}
            <span
              className={`flex-1 ${task.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}
            >
              {task.text}
            </span>

            {/* 删除按钮 */}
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

      {/* 清除已完成按钮：有已完成任务时才显示 */}
      {completed > 0 && (
        <button
          onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}
          className="mt-4 text-sm text-primary-600 hover:text-primary-700 hover:underline"
        >
          Clear {completed} completed task{completed > 1 ? 's' : ''}
        </button>
      )}

      {/* 空状态提示 */}
      {tasks.length === 0 && (
        <p className="py-8 text-center text-gray-400">No tasks yet. Add one above!</p>
      )}
    </div>
  );
}
