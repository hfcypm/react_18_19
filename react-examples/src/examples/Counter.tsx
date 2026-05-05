/**
 * Counter.tsx - 计数器组件
 *
 * 功能说明：
 * - 展示 useState 的基本用法
 * - 支持增加、减少、重置操作
 * - 使用函数式更新确保状态正确性
 *
 * 使用的 React API：
 * - useState: 管理计数值状态
 *
 * TailwindCSS 要点：
 * - 使用 flex 布局居中对齐
 * - tabular-nums 使数字等宽显示
 * - active:scale-95 提供按钮点击反馈
 */

import { useState } from 'react';

/** 计数器组件 - 展示 useState 的基本用法 */
export default function Counter() {
  /** 当前计数值，初始值为 0 */
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-8">
      {/* 标题 */}
      <h2 className="text-3xl font-bold text-gray-900">Counter (useState)</h2>

      {/* 计数值显示 */}
      <div className="text-7xl font-mono font-bold text-primary-600 tabular-nums">
        {count}
      </div>

      {/* 操作按钮组 */}
      <div className="flex gap-4">
        {/* 减少按钮 */}
        <button
          onClick={() => setCount((c) => c - 1)}
          className="rounded-lg bg-red-500 px-6 py-3 text-lg font-semibold text-white shadow transition hover:bg-red-600 active:scale-95"
        >
          - 1
        </button>

        {/* 重置按钮 */}
        <button
          onClick={() => setCount(0)}
          className="rounded-lg bg-gray-500 px-6 py-3 text-lg font-semibold text-white shadow transition hover:bg-gray-600 active:scale-95"
        >
          Reset
        </button>

        {/* 增加按钮 */}
        <button
          onClick={() => setCount((c) => c + 1)}
          className="rounded-lg bg-primary-600 px-6 py-3 text-lg font-semibold text-white shadow transition hover:bg-primary-700 active:scale-95"
        >
          + 1
        </button>
      </div>
    </div>
  );
}
