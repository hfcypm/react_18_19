/**
 * UseIdDemo.tsx - useId 生成唯一 ID 示例
 *
 * 功能说明：
 * - 展示 React 18 的 useId 生成唯一标识符
 * - 用于表单元素的无障碍访问（a11y）
 * - 确保服务端渲染和客户端渲染的 ID 一致性
 *
 * 使用的 React API：
 * - useId: 生成稳定的唯一 ID 前缀
 * - useState: 管理表单数据
 *
 * TailwindCSS 要点：
 * - space-y-5: 表单分组间距
 * - fieldset/legend: 语义化表单组
 */

import { useId, useState } from 'react';

/** useId 演示组件 */
export default function UseIdDemo() {
  /**
   * 使用 useId 生成唯一 ID 前缀
   * 这个 ID 在服务端和客户端之间保持一致
   * 适用于 SSR/SSG 场景下的无障碍访问
   */
  const id = useId();

  /** 表单数据状态 */
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    newsletter: false,
    role: '',
  });

  /** 角色选项列表 */
  const roles = ['developer', 'designer', 'manager', 'other'];

  return (
    <div className="mx-auto max-w-lg p-6">
      {/* 标题 */}
      <h2 className="mb-4 text-3xl font-bold text-gray-900">useId (React 18)</h2>

      {/* 说明文字 */}
      <p className="mb-6 text-gray-600">
        <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-primary-600">useId()</code>{' '}
        generates unique IDs that are stable between server and client. Perfect for accessibility with forms.
      </p>

      {/* 表单卡片 */}
      <div className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        {/* 邮箱输入：使用 useId 关联 label 和 input */}
        <div>
          <label
            htmlFor={`${id}-email`}
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Email Address
          </label>
          <input
            id={`${id}-email`}
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            aria-describedby={`${id}-email-hint`}
          />
          {/* 辅助说明文本，通过 aria-describedby 关联 */}
          <p id={`${id}-email-hint`} className="mt-1 text-xs text-gray-500">
            We'll never share your email with anyone.
          </p>
        </div>

        {/* 密码输入 */}
        <div>
          <label
            htmlFor={`${id}-password`}
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Password
          </label>
          <input
            id={`${id}-password`}
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            placeholder="Min 8 characters"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            aria-describedby={`${id}-password-hint`}
          />
          <p id={`${id}-password-hint`} className="mt-1 text-xs text-gray-500">
            Must be at least 8 characters long.
          </p>
        </div>

        {/* 单选按钮组：使用 useId 生成 name 属性 */}
        <fieldset>
          <legend className="mb-2 block text-sm font-medium text-gray-700">Role</legend>
          <div className="space-y-2">
            {roles.map((role) => (
              <label key={role} className="flex items-center gap-2">
                <input
                  type="radio"
                  name={`${id}-role`}
                  value={role}
                  checked={formData.role === role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700 capitalize">{role}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* 复选框 */}
        <label className="flex items-center gap-2">
          <input
            id={`${id}-newsletter`}
            type="checkbox"
            checked={formData.newsletter}
            onChange={(e) => setFormData({ ...formData, newsletter: e.target.checked })}
            className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-sm text-gray-700">Subscribe to newsletter</span>
        </label>

        {/* 显示生成的 ID 前缀 */}
        <div className="rounded-lg bg-gray-50 p-3">
          <p className="text-xs text-gray-500">Generated useId prefix:</p>
          <code className="font-mono text-sm text-primary-600">{id}</code>
        </div>
      </div>
    </div>
  );
}
