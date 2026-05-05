/**
 * App.tsx - React 18/19 案例集合主入口
 *
 * 功能说明：
 * - 左侧侧边栏：分类展示所有案例（React 18、React 19、综合案例）
 * - 右侧主内容区：通过 lazy + Suspense 实现按需加载示例组件
 * - 响应式设计：移动端支持侧边栏抽屉式展开/收起
 *
 * 使用的 React API：
 * - useState: 管理选中项、分类过滤、侧边栏状态
 * - lazy + Suspense: 代码分割，按需加载示例组件
 * - ComponentType: React 类型定义
 */

import { useState, lazy, Suspense, type ComponentType } from 'react';

/**
 * 示例配置列表
 * - id: 唯一标识符，用于路由和选中状态
 * - label: 侧边栏显示名称
 * - category: 所属分类（React 18 / React 19 / 综合案例）
 * - component: 懒加载的组件函数
 */
const examples: { id: string; label: string; category: string; component: ComponentType }[] = [
  // React 18 经典案例
  { id: 'counter', label: 'Counter', category: 'React 18', component: lazy(() => import('./examples/Counter')) },
  { id: 'todo', label: 'Todo List', category: 'React 18', component: lazy(() => import('./examples/TodoList')) },
  { id: 'theme', label: 'Theme Switcher', category: 'React 18', component: lazy(() => import('./examples/ThemeSwitcher')) },
  { id: 'custom-hook', label: 'useLocalStorage', category: 'React 18', component: lazy(() => import('./examples/CustomHook')) },
  { id: 'reducer', label: 'useReducer', category: 'React 18', component: lazy(() => import('./examples/UseReducerDemo')) },
  { id: 'transition', label: 'useTransition', category: 'React 18', component: lazy(() => import('./examples/UseTransitionDemo')) },
  { id: 'deferred', label: 'useDeferredValue', category: 'React 18', component: lazy(() => import('./examples/UseDeferredValueDemo')) },
  { id: 'use-id', label: 'useId', category: 'React 18', component: lazy(() => import('./examples/UseIdDemo')) },
  { id: 'fetch', label: 'Fetch Data', category: 'React 18', component: lazy(() => import('./examples/FetchData')) },
  // React 19 新特性
  { id: 'use', label: 'use() Hook', category: 'React 19', component: lazy(() => import('./examples/UseHookDemo')) },
  { id: 'actions', label: 'useActionState', category: 'React 19', component: lazy(() => import('./examples/ActionsDemo')) },
  { id: 'optimistic', label: 'useOptimistic', category: 'React 19', component: lazy(() => import('./examples/OptimisticUIDemo')) },
  // 综合案例
  { id: 'kanban', label: 'Kanban Board', category: '综合案例', component: lazy(() => import('./examples/KanbanBoard')) },
  { id: 'life', label: 'Game of Life', category: '综合案例', component: lazy(() => import('./examples/GameOfLife')) },
];

/** 分类过滤选项 */
const categories = ['全部', 'React 18', 'React 19', '综合案例'];

/** 组件加载时的骨架屏/加载指示器 */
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
  /** 当前选中的示例 ID */
  const [selected, setSelected] = useState(examples[0].id);
  /** 当前激活的分类 */
  const [activeCategory, setActiveCategory] = useState('全部');
  /** 移动端侧边栏是否展开 */
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // 根据当前分类过滤示例列表
  const filtered = activeCategory === '全部' ? examples : examples.filter((e) => e.category === activeCategory);
  // 获取当前选中示例的配置
  const currentExample = examples.find((e) => e.id === selected);
  const CurrentComponent = currentExample?.component;

  return (
    <div className="flex h-screen bg-gray-50">
      {/* 移动端遮罩层：点击空白区域关闭侧边栏 */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* 左侧边栏 */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-72 transform border-r border-gray-200 bg-white shadow-lg transition-transform duration-300 lg:relative lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:w-72'
        }`}
      >
        <div className="flex h-full flex-col">
          {/* 头部：项目标题 */}
          <div className="border-b border-gray-200 p-5">
            <h1 className="text-xl font-bold text-gray-900">React Examples</h1>
            <p className="mt-1 text-sm text-gray-500">React 18 & 19 + TailwindCSS</p>
          </div>

          {/* 分类过滤按钮 */}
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

          {/* 示例列表导航 */}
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
                {/* 分类颜色指示器 */}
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

          {/* 底部图例 */}
          <div className="border-t border-gray-200 p-4 text-xs text-gray-400">
            <span className="rounded-full bg-blue-100 px-2 py-0.5 text-blue-600">18</span>
            {' '}
            <span className="rounded-full bg-purple-100 px-2 py-0.5 text-purple-600">19</span>
            {' '}
            <span className="rounded-full bg-green-100 px-2 py-0.5 text-green-600">综合</span>
          </div>
        </div>
      </aside>

      {/* 主内容区域 */}
      <main className="flex-1 overflow-y-auto">
        {/* 移动端顶部导航栏 */}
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

        {/* 内容展示区：使用 Suspense 包裹懒加载组件 */}
        <Suspense fallback={<LoadingFallback />}>
          {CurrentComponent ? <CurrentComponent /> : <LoadingFallback />}
        </Suspense>
      </main>
    </div>
  );
}
