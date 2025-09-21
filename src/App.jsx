import React, { useState, useEffect } from "react";

const ScannerGrid = ({ rows = 15, cols = 20, speed = 120 }) => {
  const COLOR_PALETTES = [
    {
      name: "Ocean Blue",
      colors: ["#93c5fd", "#60a5fa", "#3b82f6", "#2563eb", "#1e40af"],
    },
    {
      name: "Purple Dream",
      colors: ["#e879f9", "#c084fc", "#a855f7", "#7c3aed", "#581c87"],
    },
    {
      name: "Emerald Wave",
      colors: ["#4ade80", "#22c55e", "#16a34a", "#166534", "#14532d"],
    },
    {
      name: "Sunset Glow",
      colors: ["#fbbf24", "#f59e0b", "#d97706", "#b45309", "#92400e"],
    },
    {
      name: "Cyber Cyan",
      colors: ["#22d3ee", "#06b6d4", "#0891b2", "#0e7490", "#164e63"],
    },
  ];

  const DARK_COLOR = "#111827";

  const [grid, setGrid] = useState([]);
  const [waveCenter, setWaveCenter] = useState(-3);
  const [direction, setDirection] = useState(1);
  const [currentPaletteIndex, setCurrentPaletteIndex] = useState(0);

  const createGrid = () => {
    return Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => DARK_COLOR)
    );
  };

  useEffect(() => {
    setGrid(createGrid());
  }, [rows, cols]);

  // Main animation logic
  useEffect(() => {
    if (grid.length === 0) return;

    const interval = setInterval(() => {
      setWaveCenter((prevCenter) => {
        let newCenter = prevCenter + direction;

        // Bounce and change color
        if (newCenter >= cols + 2) {
          setDirection(-1);
          newCenter = cols + 1;
          setCurrentPaletteIndex((prev) => (prev + 1) % COLOR_PALETTES.length);
        } else if (newCenter <= -3) {
          setDirection(1);
          newCenter = -2;
          setCurrentPaletteIndex((prev) => (prev + 1) % COLOR_PALETTES.length);
        }

        // Update grid
        setGrid((prevGrid) => {
          const newGrid = prevGrid.map((row) => [...row]);
          const currentPalette = COLOR_PALETTES[currentPaletteIndex];

          // Clear grid
          for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
              newGrid[row][col] = DARK_COLOR;
            }
          }

          for (let row = 0; row < rows; row++) {
            for (let i = 0; i < 5; i++) {
              const col = newCenter - 2 + i;

              if (col >= 0 && col < cols) {
                newGrid[row][col] = currentPalette.colors[i];
              }
            }
          }

          return newGrid;
        });

        return newCenter;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [grid, direction, currentPaletteIndex, speed, rows, cols]);

  const currentPalette = COLOR_PALETTES[currentPaletteIndex];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-8">
      {/*Header */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Scanner Grid Animation
        </h1>
        <div className="text-sm text-gray-400">
          Theme:{" "}
          <strong className="text-cyan-400">{currentPalette.name}</strong>
        </div>
      </div>

      {/* Main Grid */}
      <div className="relative">
        <div
          className="grid gap-px bg-gray-900 p-6 rounded-xl shadow-2xl border border-gray-700"
          style={{
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gridTemplateRows: `repeat(${rows}, 1fr)`,
            width: "min(90vw, 800px)",
            height: "min(70vh, 600px)",
          }}
        >
          {grid.map((row, rowIndex) =>
            row.map((color, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className="rounded-sm transition-colors duration-150 ease-out"
                style={{ backgroundColor: color }}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  return <ScannerGrid rows={15} cols={20} speed={120} />;
};

export default App;
