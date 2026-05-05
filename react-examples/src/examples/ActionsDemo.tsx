/**
 * ActionsDemo.tsx - React 19 表单 Actions 示例
 *
 * 功能说明：
 * - 展示 React 19 的 useActionState Hook 和表单 Actions
 * - 模拟异步订阅表单，包含验证、加载、成功/错误反馈
 * - 表单提交无需手动管理 onChange 事件
 *
 * 使用的 React API：
 * - useActionState: React 19 新增，管理异步表单状态
 * - form action: 表单直接绑定异步函数
 *
 * TailwindCSS 要点：
 * - disabled 样式: 加载状态下的按钮和输入框禁用样式
 * - 条件类名: 根据状态切换成功/错误提示颜色
 */

import { useActionState } from 'react';

/** 表单状态类型定义 */
interface FormState {
  message: string;              // 提示消息
  status: 'idle' | 'success' | 'error';  // 当前状态
}

/**
 * 订阅表单的异步处理函数
 * React 19 表单 Action 的约定格式: (prevState, formData) => newState
 * @param prevState 上一次的状态
 * @param formData 表单数据
 * @returns 新的表单状态
 */
async function subscribeAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const email = formData.get('email') as string;
  const agree = formData.get('agree');

  // 验证邮箱格式
  if (!email || !email.includes('@')) {
    return { message: 'Please enter a valid email address.', status: 'error' };
  }

  // 验证是否勾选同意
  if (!agree) {
    return { message: 'You must agree to the terms.', status: 'error' };
  }

  // 模拟网络请求延迟 1.5 秒
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return { message: `Successfully subscribed ${email}!`, status: 'success' };
}

/** 初始状态 */
const initialState: FormState = { message: '', status: 'idle' };

/** 表单 Actions 演示主组件 */
export default function ActionsDemo() {
  /**
   * useActionState 返回三个值：
   * - state: 当前表单状态
   * - formAction: 绑定到表单 action 属性的函数
   * - isPending: 表单是否正在处理中
   */
  const [state, formAction, isPending] = useActionState(subscribeAction, initialState);

  // 判断当前状态
  const isError = state.status === 'error';
  const isSuccess = state.status === 'success';

  return (
    <div className="mx-auto max-w-lg p-6">
      {/* 标题 */}
      <h2 className="mb-4 text-3xl font-bold text-gray-900">
        useActionState + Actions (React 19)
      </h2>

      {/* 说明文字 */}
      <p className="mb-6 text-gray-600">
        React 19 introduces built-in form actions. <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-primary-600">useActionState</code>{' '}
        manages form state while an async action runs.
      </p>

      {/* 表单：直接使用 action 属性绑定异步函数 */}
      <form action={formAction} className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        {/* 邮箱输入 */}
        <div>
          <label htmlFor="email-input" className="mb-1 block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            id="email-input"
            type="email"
            name="email"
            placeholder="you@example.com"
            disabled={isPending}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
          />
        </div>

        {/* 同意条款复选框 */}
        <label className="flex items-start gap-2">
          <input
            type="checkbox"
            name="agree"
            disabled={isPending}
            className="mt-1 h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 disabled:cursor-not-allowed"
          />
          <span className="text-sm text-gray-700">
            I agree to receive the newsletter and accept the terms of service.
          </span>
        </label>

        {/* 提交按钮 */}
        <button
          type="submit"
          disabled={isPending}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-600 py-2.5 font-semibold text-white shadow transition hover:bg-primary-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {/* 加载中旋转图标 */}
          {isPending && (
            <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          )}
          {isPending ? 'Subscribing...' : 'Subscribe'}
        </button>

        {/* 状态反馈消息 */}
        {state.message && (
          <div
            className={`rounded-lg p-3 text-sm font-medium ${
              isError
                ? 'border border-red-200 bg-red-50 text-red-700'
                : 'border border-green-200 bg-green-50 text-green-700'
            }`}
          >
            {state.message}
          </div>
        )}
      </form>
    </div>
  );
}
