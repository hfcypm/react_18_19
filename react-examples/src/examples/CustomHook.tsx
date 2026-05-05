/**
 * CustomHook.tsx - 自定义 Hook 示例
 *
 * 功能说明：
 * - 实现 useLocalStorage 自定义 Hook
 * - 将数据持久化到浏览器的 localStorage
 * - 页面刷新后数据自动恢复
 *
 * 使用的 React API：
 * - useState: 管理本地状态
 * - useEffect: 监听状态变化并同步到 localStorage
 * - 泛型: 支持任意类型的值存储
 *
 * TailwindCSS 要点：
 * - space-y-4: 表单元素垂直间距
 * - font-mono: JSON 预览使用等宽字体
 */

import { useState, useEffect } from 'react';

/**
 * useLocalStorage - 自定义 Hook
 * 将状态持久化到浏览器 localStorage
 *
 * @param key localStorage 的键名
 * @param initialValue 初始值（当 localStorage 中无数据时使用）
 * @returns [当前值, 设置函数] 与 useState 相同的返回值格式
 */
function useLocalStorage<T>(key: string, initialValue: T) {
  /**
   * 使用惰性初始化函数读取 localStorage
   * 只在组件首次渲染时执行一次
   */
  const [value, setValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      // 如果 localStorage 中有数据，解析后返回
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      // 解析失败时返回初始值
      return initialValue;
    }
  });

  /**
   * 监听 key 和 value 的变化
   * 当值改变时同步写入 localStorage
   */
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // 忽略写入错误（如存储空间不足）
    }
  }, [key, value]);

  /** 返回只读元组，与 useState 保持一致的使用方式 */
  return [value, setValue] as const;
}

/** 自定义 Hook 演示组件 */
export default function CustomHookDemo() {
  /** 使用自定义 Hook 持久化用户名 */
  const [name, setName] = useLocalStorage('user-name', '');

  /** 使用自定义 Hook 持久化年龄 */
  const [age, setAge] = useLocalStorage('user-age', 0);

  /** 保存成功提示的显示状态 */
  const [showSaved, setShowSaved] = useState(false);

  /** 显示保存成功提示，2 秒后自动消失 */
  const handleSave = () => {
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  return (
    <div className="mx-auto max-w-lg p-6">
      {/* 标题 */}
      <h2 className="mb-4 text-3xl font-bold text-gray-900">
        Custom Hook (useLocalStorage)
      </h2>

      {/* 表单卡片 */}
      <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        {/* 姓名输入 */}
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          />
        </div>

        {/* 年龄输入 */}
        <div>
          <label htmlFor="age" className="mb-1 block text-sm font-medium text-gray-700">
            Age
          </label>
          <input
            id="age"
            type="number"
            value={age || ''}
            onChange={(e) => setAge(Number(e.target.value))}
            placeholder="Enter your age"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          />
        </div>

        {/* 保存按钮 */}
        <button
          onClick={handleSave}
          className="w-full rounded-lg bg-primary-600 py-2 font-semibold text-white shadow transition hover:bg-primary-700 active:scale-95"
        >
          Save to localStorage
        </button>

        {/* 保存成功提示 */}
        {showSaved && (
          <p className="rounded-lg bg-green-50 py-2 text-center text-sm font-medium text-green-700">
            Data saved to localStorage! Refresh the page to verify persistence.
          </p>
        )}

        {/* 当前存储的数据预览 */}
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-sm text-gray-500">Stored values:</p>
          <pre className="mt-1 font-mono text-sm text-gray-800">
            {JSON.stringify({ name, age }, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
