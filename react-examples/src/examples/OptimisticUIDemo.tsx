/**
 * OptimisticUIDemo.tsx - React 19 乐观更新示例
 *
 * 功能说明：
 * - 展示 React 19 的 useOptimistic Hook
 * - 聊天消息发送后立即显示，无需等待服务器响应
 * - 服务器返回后再将临时消息替换为确认消息
 *
 * 使用的 React API：
 * - useOptimistic: React 19 新增，管理乐观更新状态
 * - useState: 管理真实状态和输入框
 *
 * TailwindCSS 要点：
 * - 聊天气泡: rounded-2xl 圆角气泡样式
 * - self-end: 消息靠右对齐
 * - 条件类名: 发送中和已发送不同样式
 */

import { useOptimistic, useState, type FormEvent } from 'react';

/** 消息数据结构 */
interface Message {
  id: number;       // 唯一标识
  text: string;     // 消息文本
  sending: boolean; // 是否正在发送中
}

/**
 * 模拟发送消息到服务器的异步函数
 * @param text 消息文本
 * @returns 服务器返回的消息 ID
 */
async function sendMessage(text: string): Promise<{ id: number }> {
  // 模拟 1.5 秒网络延迟
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return { id: Date.now() };
}

/** useOptimistic 演示主组件 */
export default function OptimisticUIDemo() {
  /** 真实的消息列表状态 */
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'Hey! How are you?', sending: false },
    { id: 2, text: 'I am good, thanks! Working on React 19.', sending: false },
  ]);

  /** 输入框状态 */
  const [input, setInput] = useState('');

  /**
   * useOptimistic 返回两个值：
   * - optimisticMessages: 乐观状态，包含即时显示的新消息
   * - addOptimisticMessage: 添加乐观更新的函数
   *
   * 第二个参数是 reducer 函数，定义如何基于真实状态计算乐观状态
   */
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (prev: Message[], newText: string) => [
      ...prev,
      { id: Date.now(), text: newText, sending: true },
    ]
  );

  /**
   * 表单提交处理
   * 流程：1. 立即添加乐观更新 -> 2. 等待服务器 -> 3. 替换为真实数据
   */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const text = input;
    setInput(''); // 清空输入框

    // 步骤 1: 立即添加乐观更新（消息显示为 sending 状态）
    addOptimisticMessage(text);

    // 步骤 2: 发送到服务器
    const result = await sendMessage(text);

    // 步骤 3: 服务器响应后，更新真实状态
    // 将 sending 状态的消息替换为确认的消息
    setMessages((prev) =>
      prev.map((m) => (m.sending && m.text === text ? { ...m, id: result.id, sending: false } : m))
    );
  };

  return (
    <div className="mx-auto max-w-lg p-6">
      {/* 标题 */}
      <h2 className="mb-4 text-3xl font-bold text-gray-900">
        useOptimistic (React 19)
      </h2>

      {/* 说明文字 */}
      <p className="mb-6 text-gray-600">
        Show an optimistic update before the server responds, then reconcile when the real data arrives.
      </p>

      {/* 聊天界面卡片 */}
      <div className="flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        {/* 消息列表区域 */}
        <div className="flex max-h-80 flex-col gap-3 overflow-y-auto p-4">
          {optimisticMessages.map((msg) => (
            <div
              key={msg.id}
              className={`ml-auto max-w-[80%] self-end rounded-2xl px-4 py-2 ${
                msg.sending
                  ? 'bg-gray-200 text-gray-500'  // 发送中：灰色
                  : 'bg-primary-600 text-white'   // 已发送：蓝色
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              {/* 发送中显示加载动画 */}
              {msg.sending && (
                <div className="mt-1 flex items-center gap-1 text-xs">
                  <svg className="h-3 w-3 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Sending...
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 消息输入区域 */}
        <form onSubmit={handleSubmit} className="flex gap-2 border-t border-gray-200 p-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          />
          <button
            type="submit"
            className="rounded-full bg-primary-600 px-5 py-2 text-sm font-semibold text-white shadow transition hover:bg-primary-700 active:scale-95"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
