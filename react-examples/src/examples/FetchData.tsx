/**
 * FetchData.tsx - 数据获取示例
 *
 * 功能说明：
 * - 展示 useEffect 结合 AbortController 的数据获取模式
 * - 从 JSONPlaceholder API 获取用户数据
 * - 支持加载状态、错误处理和请求取消
 *
 * 使用的 React API：
 * - useState: 管理数据、加载状态、错误、用户 ID
 * - useEffect: 侧边数据获取，依赖 userId 变化触发
 * - useRef: 存储 AbortController 引用，用于取消过期请求
 *
 * TailwindCSS 要点：
 * - 头像: 圆形背景 + 首字母显示
 * - dl/dt/dd: 语义化描述列表布局
 * - divide-y: 列表项分隔线
 */

import { useEffect, useRef, useState } from 'react';

/** FetchData 演示组件 */
export default function FetchData() {
  /** 用户数据，初始为 null */
  const [data, setData] = useState<{ name: string; email: string; phone: string; website: string } | null>(null);

  /** 加载状态 */
  const [loading, setLoading] = useState(false);

  /** 错误信息 */
  const [error, setError] = useState<string | null>(null);

  /** 当前选中的用户 ID */
  const [userId, setUserId] = useState(1);

  /**
   * 使用 useRef 存储 AbortController
   * 用于在组件卸载或 userId 变化时取消未完成的请求
   */
  const abortRef = useRef<AbortController | null>(null);

  /**
   * 获取用户数据的异步函数
   * @param id 用户 ID
   */
  const fetchUser = async (id: number) => {
    // 取消上一次未完成的请求
    abortRef.current?.abort();

    // 创建新的 AbortController
    const controller = new AbortController();
    abortRef.current = controller;

    // 设置加载状态
    setLoading(true);
    setError(null);
    setData(null);

    try {
      // 发起网络请求，传入 abort signal
      const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        signal: controller.signal,
      });

      // 检查 HTTP 状态码
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      // 解析 JSON 数据
      const json = await res.json();
      setData(json);
    } catch (err: unknown) {
      // 忽略请求取消错误，只处理真正的错误
      if (err instanceof Error && err.name !== 'AbortError') {
        setError(err.message);
      }
    } finally {
      // 无论成功还是失败，都关闭加载状态
      setLoading(false);
    }
  };

  /**
   * useEffect: 当 userId 变化时触发数据获取
   * 清理函数在依赖变化或组件卸载时执行，取消未完成的请求
   */
  useEffect(() => {
    fetchUser(userId);
    return () => abortRef.current?.abort();
  }, [userId]);

  return (
    <div className="mx-auto max-w-lg p-6">
      {/* 标题 */}
      <h2 className="mb-4 text-3xl font-bold text-gray-900">
        Fetch Data (useEffect + AbortController)
      </h2>

      {/* 用户 ID 选择按钮组 */}
      <div className="mb-6 flex items-center gap-3">
        <label htmlFor="user-id" className="text-sm font-medium text-gray-700">User ID:</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((id) => (
            <button
              key={id}
              onClick={() => setUserId(id)}
              className={`h-9 w-9 rounded-lg text-sm font-semibold transition active:scale-95 ${
                id === userId
                  ? 'bg-primary-600 text-white shadow'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {id}
            </button>
          ))}
        </div>
      </div>

      {/* 加载状态显示 */}
      {loading && (
        <div className="flex items-center justify-center rounded-xl border border-gray-200 bg-white py-16 shadow-sm">
          <svg className="h-8 w-8 animate-spin text-primary-600" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </div>
      )}

      {/* 错误状态显示 */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          Error: {error}
        </div>
      )}

      {/* 数据展示卡片 */}
      {data && !loading && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          {/* 用户头像和基本信息 */}
          <div className="mb-4 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 text-xl font-bold text-primary-700">
              {data.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">{data.name}</h3>
              <p className="text-sm text-gray-500">User #{userId}</p>
            </div>
          </div>

          {/* 详细信息列表 */}
          <dl className="space-y-3 divide-y divide-gray-100">
            <div className="flex justify-between pt-2">
              <dt className="text-sm text-gray-500">Email</dt>
              <dd className="text-sm font-medium text-gray-900">{data.email}</dd>
            </div>
            <div className="flex justify-between pt-3">
              <dt className="text-sm text-gray-500">Phone</dt>
              <dd className="text-sm font-medium text-gray-900">{data.phone}</dd>
            </div>
            <div className="flex justify-between pt-3">
              <dt className="text-sm text-gray-500">Website</dt>
              <dd className="text-sm font-medium text-primary-600">{data.website}</dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}
