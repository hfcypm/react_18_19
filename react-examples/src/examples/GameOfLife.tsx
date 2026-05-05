import { useState, useCallback, useRef } from 'react';

interface Cell {
  alive: boolean;
}

const ROWS = 20;
const COLS = 30;

function createGrid(): Cell[][] {
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => ({ alive: Math.random() > 0.7 }))
  );
}

function nextGeneration(grid: Cell[][]): Cell[][] {
  return grid.map((row, r) =>
    row.map((cell, c) => {
      let neighbors = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && grid[nr][nc].alive) {
            neighbors++;
          }
        }
      }
      if (cell.alive) {
        return { alive: neighbors === 2 || neighbors === 3 };
      }
      return { alive: neighbors === 3 };
    })
  );
}

export default function GameOfLife() {
  const [grid, setGrid] = useState<Cell[][]>(createGrid);
  const [running, setRunning] = useState(false);
  const [gen, setGen] = useState(0);
  const runningRef = useRef(running);
  runningRef.current = running;

  const runSimulation = useCallback(() => {
    if (!runningRef.current) return;
    setGrid((g) => nextGeneration(g));
    setGen((g) => g + 1);
    requestAnimationFrame(() => setTimeout(runSimulation, 100));
  }, []);

  const toggleCell = (r: number, c: number) => {
    setGrid((g) => {
      const next = g.map((row) => row.map((cell) => ({ ...cell })));
      next[r][c].alive = !next[r][c].alive;
      return next;
    });
  };

  const countAlive = grid.flat().filter((c) => c.alive).length;

  return (
    <div className="p-6">
      <h2 className="mb-4 text-3xl font-bold text-gray-900">Game of Life</h2>
      <p className="mb-4 text-gray-600">
        Conway's Game of Life — a classic cellular automaton. Click cells to toggle, then press Run.
      </p>

      {/* Controls */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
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
        <button
          onClick={() => setRunning(false)}
          disabled={!running}
          className="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white shadow transition hover:bg-red-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Stop
        </button>
        <button
          onClick={() => {
            setGrid(nextGeneration(grid));
            setGen((g) => g + 1);
          }}
          className="rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white shadow transition hover:bg-primary-700 active:scale-95"
        >
          Step
        </button>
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
        <div className="ml-auto flex gap-4 text-sm text-gray-500">
          <span>Generation: <strong className="text-gray-700">{gen}</strong></span>
          <span>Alive: <strong className="text-gray-700">{countAlive}</strong></span>
        </div>
      </div>

      {/* Grid */}
      <div className="inline-block rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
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
