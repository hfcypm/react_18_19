/**
 * UseDeferredValueDemo.tsx - useDeferredValue 延迟值示例
 *
 * 功能说明：
 * - 展示 React 18 的 useDeferredValue 用法
 * - 搜索水果列表，延迟渲染降低输入卡顿
 * - 直观对比输入值和延迟值的差异
 *
 * 使用的 React API：
 * - useState: 管理输入值
 * - useDeferredValue: 获取延迟更新的状态副本
 * - useMemo: 缓存过滤结果，避免重复计算
 *
 * TailwindCSS 要点：
 * - capitalize: 首字母大写
 * - flex justify-between: 左右布局对比显示
 */

import { useState, useDeferredValue, useMemo } from 'react';

/** 水果词汇表 */
const words = [
  'apple', 'banana', 'cherry', 'date', 'elderberry', 'fig', 'grape', 'honeydew',
  'kiwi', 'lemon', 'mango', 'nectarine', 'orange', 'papaya', 'quince', 'raspberry',
  'strawberry', 'tangerine', 'ugli', 'vanilla', 'watermelon', 'ximenia', 'yuzu',
  'apricot', 'blueberry', 'coconut', 'dragonfruit', 'eggplant', 'feijoa',
  'gooseberry', 'huckleberry', 'jackfruit', 'kumquat', 'lime', 'mulberry',
];

/**
 * 慢速列表组件
 * 故意增加计算量来模拟渲染开销，展示 useDeferredValue 的效果
 */
function SlowList({ filter }: { filter: string }) {
  /** 使用 useMemo 缓存过滤结果，避免每次渲染都重新计算 */
  const items = useMemo(() => {
    // 过滤匹配的水果
    const matched = words.filter((w) => w.includes(filter.toLowerCase()));
    // 添加额外计算量来模拟慢速渲染
    const result: React.ReactNode[] = [];
    for (const item of matched) {
      result.push(
        <li
          key={item}
          className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm"
        >
          <span className="font-medium text-gray-800 capitalize">{item}</span>
          <span className="text-xs text-gray-400">
            {Array.from({ length: 100 }, () => Math.random().toString(36)).join('').length} chars
          </span>
        </li>
      );
    }
    return result;
  }, [filter]);

  // 无匹配结果时显示提示
  if (items.length === 0) {
    return <p className="py-8 text-center text-gray-500">No matching fruits found.</p>;
  }

  return <ul className="space-y-2">{items}</ul>;
}

/** useDeferredValue 演示主组件 */
export default function UseDeferredValueDemo() {
  /** 输入框的当前值（立即更新） */
  const [query, setQuery] = useState('');

  /**
   * useDeferredValue 返回 query 的延迟副本
   * 当 query 变化时，deferredQuery 会延迟更新
   * React 会优先响应用户输入，稍后再处理列表渲染
   */
  const deferredQuery = useDeferredValue(query);

  return (
    <div className="mx-auto max-w-lg p-6">
      {/* 标题 */}
      <h2 className="mb-4 text-3xl font-bold text-gray-900">
        useDeferredValue (React 18)
      </h2>

      {/* 说明文字 */}
      <p className="mb-4 text-gray-600">
        Type to search fruits. The list renders with a deferred value, keeping the input responsive.
      </p>

      {/* 搜索输入框 */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search fruits..."
        className="mb-6 w-full rounded-lg border border-gray-300 px-4 py-3 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
      />

      {/* 状态对比面板：展示输入值与延迟值的差异 */}
      <div className="rounded-lg bg-gray-50 p-3 mb-4">
        <div className="flex justify-between text-xs text-gray-500">
          <span>Input value: <code className="font-mono text-primary-600">{query || '(empty)'}</code></span>
          <span>Deferred value: <code className="font-mono text-green-600">{deferredQuery || '(empty)'}</code></span>
        </div>
        {/* 当两个值不一致时，显示等待动画 */}
        {query !== deferredQuery && (
          <div className="mt-1 flex items-center gap-2 text-xs text-amber-600">
            <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Deferred update pending...
          </div>
        )}
      </div>

      {/* 使用延迟值渲染列表 */}
      <SlowList filter={deferredQuery} />
    </div>
  );
}
