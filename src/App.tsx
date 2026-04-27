import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleScoreUpdate = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) setHighScore(newScore);
  };

  return (
    <div className="h-screen w-screen bg-surface-base flex flex-col overflow-hidden border-8 border-border-dim selection:bg-neon-cyan selection:text-black">
      {/* Header Section */}
      <header className="h-16 border-b border-neon-cyan/20 flex items-center justify-between px-8 bg-surface-panel shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-neon-cyan shadow-[0_0_10px_#00f3ff]"></div>
          <h1 className="text-xl font-black tracking-tighter text-neon-cyan">
            NEON-SNAKE <span className="text-neon-magenta font-light">// HYPERDRIVE</span>
          </h1>
        </div>
        <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] font-bold text-text-muted">
          <span>Latency: 14ms</span>
          <span>System: Optimal</span>
          <span>FPS: 144</span>
        </div>
      </header>

      {/* Primary Layout Engine */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Music & Integration */}
        <aside className="w-[300px] border-r border-neon-cyan/10 bg-surface-alt flex flex-col shrink-0">
          <MusicPlayer />
        </aside>

        {/* Center: Tactical Game Field */}
        <section className="flex-1 bg-black relative flex items-center justify-center p-8 overflow-hidden">
          {/* Static Grid Overlay */}
          <div className="absolute inset-0 grid grid-cols-[repeat(20,minmax(0,1fr))] opacity-[0.03] pointer-events-none">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="border-r border-white h-full" />
            ))}
          </div>
          
          <SnakeGame onScoreChange={handleScoreUpdate} />
        </section>

        {/* Right Sidebar: Telemetry & Stats */}
        <aside className="w-[260px] border-l border-neon-magenta/10 bg-surface-alt p-8 flex flex-col gap-10 shrink-0">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-widest text-text-muted font-bold">Current Score</p>
            <motion.p 
              key={score}
              initial={{ scale: 1.1, color: '#00f3ff' }}
              animate={{ scale: 1, color: '#00f3ff' }}
              className="text-6xl font-black leading-none"
            >
              {score.toLocaleString()}
            </motion.p>
          </div>

          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-widest text-text-muted font-bold">High Score</p>
            <p className="text-2xl font-bold text-neon-magenta">{highScore.toLocaleString()}</p>
          </div>

          <div className="mt-auto space-y-4">
            <div className="p-4 border border-white/5 rounded-sm bg-white/[0.02]">
              <p className="text-[9px] uppercase tracking-tighter mb-2 text-text-muted font-bold">Multiplier</p>
              <p className="text-xl font-bold">x{(1 + (score / 1000)).toFixed(1)}</p>
            </div>
            <div className="p-4 border border-white/5 rounded-sm bg-white/[0.02]">
              <p className="text-[9px] uppercase tracking-tighter mb-2 text-text-muted font-bold">Speed Level</p>
              <p className="text-xl font-bold">
                {Math.min(10, Math.floor(score / 200) + 1).toString().padStart(2, '0')} 
                <span className="text-[10px] font-normal opacity-50 ml-1">MAX</span>
              </p>
            </div>
          </div>
        </aside>
      </main>

      {/* Control Footer */}
      <footer className="h-12 bg-surface-panel border-t border-white/5 flex items-center px-8 justify-between text-[10px] uppercase tracking-widest text-[#555] font-bold shrink-0">
        <div className="flex gap-6">
          <span>ARROWS TO NAVIGATE</span>
          <span className="text-white/10">//</span>
          <span>SPACE TO RESET</span>
        </div>
        <div>© 2026 NEON SYNTHETIC INDUSTRIES</div>
      </footer>
    </div>
  );
}
