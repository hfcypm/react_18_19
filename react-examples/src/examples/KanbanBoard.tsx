/**
 * KanbanBoard.tsx - 看板拖拽示例
 *
 * 功能说明：
 * - 展示原生 HTML5 拖拽 API 与 React 的结合
 * - 三列看板：Backlog、In Progress、Done
 * - 拖拽卡片在不同列之间移动
 *
 * 使用的 React API：
 * - useState: 管理看板列数据和当前拖拽项
 * - useCallback: 缓存事件处理函数，避免子组件重渲染
 * - useEffect: 处理拖拽相关副作用（本例未使用，但展示了 useCallback 的用法）
 *
 * TailwindCSS 要点：
 * - grid sm:grid-cols-3: 响应式三列网格
 * - border-dashed: 列边框虚线样式
 * - cursor-grab / cursor-grabbing: 拖拽光标样式
 * - opacity-50: 拖拽中源卡片半透明效果
 */

import { useState, useCallback } from 'react';

/** 卡片数据定义：包含标题、颜色、标签 */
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

/** 看板组件 */
export default function KanbanBoard() {
  /**
   * 看板列状态
   * backlog: 待办列表
   * progress: 进行中
   * done: 已完成
   */
  const [columns, setColumns] = useState({
    backlog: ['React 18', 'React 19', 'TailwindCSS'],
    progress: ['TypeScript', 'Vite'],
    done: ['ESLint'],
  });

  /** 当前正在拖拽的卡片标题 */
  const [dragging, setDragging] = useState<string | null>(null);

  /**
   * 拖拽开始处理
   * 记录当前拖拽的卡片
   */
  const handleDragStart = useCallback((task: string) => {
    setDragging(task);
  }, []);

  /**
   * 拖拽经过处理
   * 必须调用 preventDefault 才能允许 drop
   */
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  /**
   * 放置处理
   * 将拖拽卡片从原列移动到目标列
   */
  const handleDrop = useCallback((column: string) => {
    if (!dragging) return;
    setColumns((prev) => {
      const next = { ...prev };
      // 从所有列中移除拖拽的卡片（找到源列）
      for (const col of Object.keys(next)) {
        next[col as keyof typeof next] = next[col as keyof typeof next].filter((t) => t !== dragging);
      }
      // 添加到目标列
      next[column as keyof typeof next] = [...next[column as keyof typeof next], dragging];
      return next;
    });
    setDragging(null);
  }, [dragging]);

  /** 列元数据：定义每列的显示名称和样式 */
  const colMeta = [
    { key: 'backlog' as const, label: 'Backlog', bg: 'bg-gray-100', border: 'border-gray-300' },
    { key: 'progress' as const, label: 'In Progress', bg: 'bg-blue-50', border: 'border-blue-300' },
    { key: 'done' as const, label: 'Done', bg: 'bg-green-50', border: 'border-green-300' },
  ];

  return (
    <div className="mx-auto max-w-5xl p-6">
      {/* 标题 */}
      <h2 className="mb-4 text-3xl font-bold text-gray-900">Kanban Board (Drag & Drop)</h2>

      {/* 说明文字 */}
      <p className="mb-6 text-gray-600">
        Drag cards between columns. Uses native HTML drag-and-drop with <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-primary-600">useState</code> and <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-primary-600">useCallback</code>.
      </p>

      {/* 三列网格布局 */}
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
            {/* 列标题 + 任务计数 */}
            <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-700">
              {col.label}
              <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-600">
                {columns[col.key].length}
              </span>
            </h3>

            {/* 卡片列表 */}
            <div className="space-y-2">
              {columns[col.key].map((task) => {
                // 查找卡片的详细信息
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
                    {/* 卡片标题和颜色点 */}
                    <div className="mb-2 flex items-center gap-2">
                      <div className={`h-3 w-3 rounded-full ${card?.color || 'bg-gray-400'}`} />
                      <span className="font-medium text-gray-800">{task}</span>
                    </div>
                    {/* 标签列表 */}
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

              {/* 空列提示 */}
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
