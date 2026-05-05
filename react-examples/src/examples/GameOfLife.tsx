/**
 * GameOfLife.tsx - 康威生命游戏
 *
 * 功能说明：
 * - 实现经典的康威生命游戏（Conway's Game of Life）
 * - 20x30 网格，支持点击切换细胞生死
 * - 控制按钮：运行、停止、单步、随机、清空
 * - 实时显示当前代数和存活细胞数
 *
 * 使用的 React API：
 * - useState: 管理网格状态、运行状态、代数计数
 * - useRef: 存储运行状态引用，避免 useCallback 依赖问题
 * - useCallback: 缓存模拟函数，保持引用稳定
 *
 * TailwindCSS 要点：
 * - grid 动态列数: style 设置 gridTemplateColumns
 * - inline-block: 网格容器内联显示
 * - transition-colors: 细胞切换动画
 */

import { useState, useCallback, useRef } from 'react';

/** 细胞状态 */
interface Cell {
  alive: boolean; // 是否存活
}

/** 网格尺寸 */
const ROWS = 20;
const COLS = 30;

/**
 * 创建随机初始网格
 * 30% 概率生成存活细胞
 */
function createGrid(): Cell[][] {
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => ({ alive: Math.random() > 0.7 }))
  );
}

/**
 * 计算下一代网格
 * 生命游戏规则：
 * 1. 存活细胞有 2 或 3 个邻居则存活，否则死亡
 * 2. 死亡细胞有恰好 3 个邻居则变为存活
 */
function nextGeneration(grid: Cell[][]): Cell[][] {
  return grid.map((row, r) =>
    row.map((cell, c) => {
      // 统计周围 8 个方向的存活邻居数
      let neighbors = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue; // 跳过自身
          const nr = r + dr;
          const nc = c + dc;
          // 边界检查 + 存活检查
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && grid[nr][nc].alive) {
            neighbors++;
          }
        }
      }
      // 应用生命游戏规则
      if (cell.alive) {
        return { alive: neighbors === 2 || neighbors === 3 };
      }
      return { alive: neighbors === 3 };
    })
  );
}

/** 生命游戏主组件 */
export default function GameOfLife() {
  /** 网格状态 */
  const [grid, setGrid] = useState<Cell[][]>(createGrid);

  /** 是否正在运行 */
  const [running, setRunning] = useState(false);

  /** 当前代数 */
  const [gen, setGen] = useState(0);

  /**
   * 使用 useRef 存储运行状态
   * 解决 useCallback 中访问最新状态的问题
   * runningRef.current 始终等于 running
   */
  const runningRef = useRef(running);
  runningRef.current = running;

  /**
   * 模拟运行函数
   * 使用 requestAnimationFrame + setTimeout 实现可控帧率
   */
  const runSimulation = useCallback(() => {
    // 检查是否仍在运行
    if (!runningRef.current) return;

    // 计算下一代
    setGrid((g) => nextGeneration(g));
    setGen((g) => g + 1);

    // 下一帧继续执行，延迟 100ms 控制速度
    requestAnimationFrame(() => setTimeout(runSimulation, 100));
  }, []);

  /**
   * 点击切换细胞生死
   * 深拷贝当前网格，修改指定位置
   */
  const toggleCell = (r: number, c: number) => {
    setGrid((g) => {
      const next = g.map((row) => row.map((cell) => ({ ...cell })));
      next[r][c].alive = !next[r][c].alive;
      return next;
    });
  };

  // 统计存活细胞数量
  const countAlive = grid.flat().filter((c) => c.alive).length;

  return (
    <div className="p-6">
      {/* 标题 */}
      <h2 className="mb-4 text-3xl font-bold text-gray-900">Game of Life</h2>

      {/* 说明文字 */}
      <p className="mb-4 text-gray-600">
        Conway's Game of Life — a classic cellular automaton. Click cells to toggle, then press Run.
      </p>

      {/* 控制面板 */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        {/* 运行按钮 */}
        <button
          onClick={() => {
            setRunning(true);
            runSimulation();
          }}
          disabled={running}
          className="rounded-lg bg-green-600 px-5 py-2 font-semibold text-white shadow transition hover:bg-green-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Run
        </button>

        {/* 停止按钮 */}
        <button
          onClick={() => setRunning(false)}
          disabled={!running}
          className="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white shadow transition hover:bg-red-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Stop
        </button>

        {/* 单步按钮：手动执行一代 */}
        <button
          onClick={() => {
            setGrid(nextGeneration(grid));
            setGen((g) => g + 1);
          }}
          className="rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white shadow transition hover:bg-primary-700 active:scale-95"
        >
          Step
        </button>

        {/* 随机按钮：重新生成随机网格 */}
        <button
          onClick={() => {
            setGrid(createGrid());
            setGen(0);
            setRunning(false);
          }}
          className="rounded-lg bg-gray-600 px-5 py-2 font-semibold text-white shadow transition hover:bg-gray-700 active:scale-95"
        >
          Random
        </button>

        {/* 清空按钮：清除所有细胞 */}
        <button
          onClick={() => {
            setGrid(Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => ({ alive: false }))));
            setGen(0);
            setRunning(false);
          }}
          className="rounded-lg bg-gray-200 px-5 py-2 font-semibold text-gray-700 shadow transition hover:bg-gray-300 active:scale-95"
        >
          Clear
        </button>

        {/* 统计信息 */}
        <div className="ml-auto flex gap-4 text-sm text-gray-500">
          <span>Generation: <strong className="text-gray-700">{gen}</strong></span>
          <span>Alive: <strong className="text-gray-700">{countAlive}</strong></span>
        </div>
      </div>

      {/* 游戏网格 */}
      <div className="inline-block rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
        {/* 使用 CSS Grid 动态列数 */}
        <div className="grid gap-px" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
          {grid.map((row, r) =>
            row.map((cell, c) => (
              <button
                key={`${r}-${c}`}
                onClick={() => toggleCell(r, c)}
                className={`h-4 w-4 rounded-sm transition-colors ${
                  cell.alive ? 'bg-primary-600' : 'bg-gray-100 hover:bg-gray-200'
                }`}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
