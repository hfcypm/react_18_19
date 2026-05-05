/**
 * UseTransitionDemo.tsx - useTransition 并发渲染示例
 *
 * 功能说明：
 * - 展示 React 18 的 useTransition 并发特性
 * - 在 5000 条数据中进行搜索过滤
 * - 保持输入框响应性，将列表渲染标记为低优先级
 *
 * 使用的 React API：
 * - useState: 管理输入值和显示值
 * - useTransition: 区分紧急更新和非紧急更新
 *
 * TailwindCSS 要点：
 * - backdrop-blur-sm: 加载遮罩的毛玻璃效果
 * - max-h-[28rem]: 列表最大高度限制
 * - tabular-nums: 数字等宽显示
 */

import { useState, useTransition, type ReactNode } from 'react';

/**
 * 生成指定数量的示例数据
 * 用于演示大数据量下的并发渲染性能
 */
function generateItems(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    name: `Item ${i + 1}`,
    description: `This is a description for item ${i + 1}. It contains some text to simulate real data.`,
    category: ['Electronics', 'Books', 'Clothing', 'Home', 'Sports'][i % 5],
  }));
}

/** 生成 5000 条示例数据（模块加载时执行一次） */
const allItems = generateItems(5000);

/**
 * 项目列表组件
 * 渲染过滤后的项目列表
 */
function ItemList({ items }: { items: typeof allItems }) {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm"
        >
          <div>
            <span className="font-medium text-gray-900">{item.name}</span>
            <span className="ml-2 text-sm text-gray-500">{item.description}</span>
          </div>
          {/* 分类标签 */}
          <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700">
            {item.category}
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * 加载遮罩组件
 * 在列表渲染进行中显示加载状态
 */
function PendingOverlay({ isPending }: { isPending: boolean }) {
  if (!isPending) return null;
  return (
    <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-white/80 backdrop-blur-sm">
      <div className="flex items-center gap-3 rounded-lg bg-gray-900 px-5 py-3 text-white shadow-lg">
        <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <span className="font-medium">Rendering {allItems.length} items...</span>
      </div>
    </div>
  );
}

/** useTransition 演示主组件 */
export default function UseTransitionDemo() {
  /** 输入框的即时值（紧急更新） */
  const [query, setQuery] = useState('');
  /** 用于过滤的延迟值（非紧急更新） */
  const [displayQuery, setDisplayQuery] = useState('');
  /**
   * useTransition 返回两个值：
   * - isPending: 非紧急更新是否还在进行中
   * - startTransition: 将更新标记为非紧急
   */
  const [isPending, startTransition] = useTransition();

  // 根据延迟值过滤数据
  const filteredItems = allItems.filter(
    (item) =>
      item.name.toLowerCase().includes(displayQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(displayQuery.toLowerCase())
  );

  /**
   * 输入变化处理
   * 1. 立即更新输入框显示值（紧急）
   * 2. 延迟更新过滤条件（非紧急）
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value); // 紧急更新：立即响应输入
    startTransition(() => {
      setDisplayQuery(value); // 非紧急更新：可被中断
    });
  };

  return (
    <div className="mx-auto max-w-3xl p-6">
      {/* 标题 */}
      <h2 className="mb-4 text-3xl font-bold text-gray-900">
        useTransition (React 18 Concurrent)
      </h2>

      {/* 说明文字 */}
      <p className="mb-4 text-gray-600">
        Type to filter {allItems.length.toLocaleString()} items. The input stays responsive thanks to
        <code className="mx-1 rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-primary-600">
          useTransition
        </code>
        — it marks the list re-render as low priority.
      </p>

      {/* 搜索输入框 */}
      <div className="relative mb-6">
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search items..."
          className="w-full rounded-lg border border-gray-300 px-4 py-3 pl-11 text-lg shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
        />
        {/* 搜索图标 */}
        <svg
          className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      {/* 列表区域（带加载遮罩） */}
      <div className="relative">
        <PendingOverlay isPending={isPending} />
        <div className="max-h-[28rem] overflow-y-auto pr-1">
          {filteredItems.length > 0 ? (
            <ItemList items={filteredItems} />
          ) : (
            <p className="py-12 text-center text-gray-500">No items found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
