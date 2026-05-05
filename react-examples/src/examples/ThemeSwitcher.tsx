/**
 * ThemeSwitcher.tsx - 主题切换器
 *
 * 功能说明：
 * - 展示 React Context API 的完整使用流程
 * - 实现亮色/暗色主题的切换
 * - 所有子组件通过 Context 共享主题状态
 *
 * 使用的 React API：
 * - createContext: 创建全局主题上下文
 * - useContext: 在子组件中消费上下文
 * - useState: 管理当前主题状态
 *
 * TailwindCSS 要点：
 * - 条件类名: 根据 isDark 切换整套配色
 * - transition-colors: 主题切换时的平滑过渡动画
 */

import { createContext, useContext, useState, type ReactNode } from 'react';

/** 主题类型：亮色或暗色 */
type Theme = 'light' | 'dark';

/** 主题上下文的类型定义 */
interface ThemeContextType {
  theme: Theme;              // 当前主题
  toggleTheme: () => void;   // 切换主题的函数
}

/**
 * 创建主题上下文
 * 提供默认值以便 TypeScript 类型推导
 */
const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  toggleTheme: () => {},
});

/**
 * 主题提供者组件
 * 包裹在需要访问主题的组件外层，提供主题状态和切换方法
 */
function ThemeProvider({ children }: { children: ReactNode }) {
  /** 当前主题状态，默认为亮色 */
  const [theme, setTheme] = useState<Theme>('light');

  /** 切换主题函数：亮色变暗色，暗色变亮色 */
  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * 自定义 Hook：useTheme
 * 封装 useContext 调用，简化子组件对主题的访问
 */
function useTheme() {
  return useContext(ThemeContext);
}

/**
 * 卡片组件
 * 展示根据主题动态切换样式的效果
 */
function Card({ title, description }: { title: string; description: string }) {
  /** 通过自定义 Hook 获取当前主题 */
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div
      className={`rounded-xl border p-6 shadow-md transition-colors ${
        isDark
          ? 'border-gray-700 bg-gray-800 text-gray-100'
          : 'border-gray-200 bg-white text-gray-900'
      }`}
    >
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>{description}</p>
    </div>
  );
}

/**
 * 主题切换按钮组件
 * 点击按钮在亮色和暗色之间切换
 */
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`flex items-center gap-2 rounded-lg px-4 py-2 font-semibold shadow transition active:scale-95 ${
        theme === 'dark'
          ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-300'
          : 'bg-gray-800 text-white hover:bg-gray-700'
      }`}
    >
      {/* 暗色模式显示太阳图标，亮色模式显示月亮图标 */}
      {theme === 'dark' ? (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
            clipRule="evenodd"
          />
        </svg>
      ) : (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
        </svg>
      )}
      {theme === 'dark' ? 'Light' : 'Dark'} Mode
    </button>
  );
}

/** 主题切换器主组件 */
export default function ThemeSwitcher() {
  return (
    <ThemeProvider>
      <div className="mx-auto max-w-2xl p-6">
        {/* 头部：标题 + 切换按钮 */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Theme Switcher (useContext)
          </h2>
          <ThemeToggle />
        </div>

        {/* 卡片网格：展示主题切换效果 */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Card
            title="Context API"
            description="Share state across components without prop drilling."
          />
          <Card
            title="Theme Toggle"
            description="Click the button above to switch between light and dark themes."
          />
          <Card
            title="React 18"
            description="Concurrent rendering and automatic batching out of the box."
          />
          <Card
            title="TailwindCSS"
            description="Utility-first CSS framework for rapid UI development."
          />
        </div>
      </div>
    </ThemeProvider>
  );
}
