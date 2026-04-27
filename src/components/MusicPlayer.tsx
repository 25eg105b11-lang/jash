/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { DUMMY_SONGS } from '../constants';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';

export default function MusicPlayer() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const currentSong = DUMMY_SONGS[currentIdx];

  const timerRef = useRef<NodeJS.Timeout|null>(null);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setProgress(p => {
          if (p >= 100) { handleNext(); return 0; }
          return p + (100 / currentSong.duration);
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isPlaying, currentSong]);

  const handleNext = () => { setCurrentIdx(prev => (prev + 1) % DUMMY_SONGS.length); setProgress(0); };
  const handlePrev = () => { setCurrentIdx(prev => (prev - 1 + DUMMY_SONGS.length) % DUMMY_SONGS.length); setProgress(0); };

  return (
    <div className="flex flex-col h-full">
      <div className="p-6 flex-1 overflow-y-auto">
        <h2 className="text-[11px] uppercase tracking-[0.2em] text-neon-magenta font-black mb-6">Playlist</h2>
        <div className="space-y-3">
          {DUMMY_SONGS.map((song, i) => (
            <div key={song.id} onClick={() => { setCurrentIdx(i); setProgress(0); }}
                 className={`p-3 rounded-xs border cursor-pointer flex items-center gap-4 transition-all ${currentIdx === i ? 'bg-white/[0.05] border-neon-cyan/40' : 'border-transparent hover:bg-white/[0.02] opacity-50'}`}>
              <div className="w-10 h-10 shrink-0 bg-white/[0.05] border border-white/10 overflow-hidden">
                <img src={song.cover} alt={song.title} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold truncate uppercase tracking-tighter">{song.title}</p>
                <p className="text-[9px] text-text-muted truncate uppercase tracking-widest">{song.artist}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto bg-surface-panel p-6 border-t-2 border-neon-magenta relative">
        <p className="text-[9px] uppercase tracking-widest text-neon-magenta mb-3 font-black">Now Playing</p>
        <div className="mb-4">
          <p className="text-sm font-black truncate uppercase tracking-tighter mb-1">{currentSong.title}</p>
          <div className="w-full bg-white/5 h-1 mt-3 relative">
            <motion.div className="absolute left-0 top-0 h-full bg-neon-magenta" animate={{ width: `${progress}%` }} transition={{ ease: "linear" }} />
          </div>
        </div>
        <div className="flex justify-between items-center px-4">
          <button onClick={handlePrev} className="text-white hover:text-neon-cyan transition-colors"><SkipBack size={18} fill="currentColor" /></button>
          <button onClick={() => setIsPlaying(!isPlaying)} className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${isPlaying ? 'border-neon-cyan text-neon-cyan shadow-[0_0_15px_rgba(0,243,255,0.3)]' : 'border-white/20 text-white'}`}>
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
          </button>
          <button onClick={handleNext} className="text-white hover:text-neon-cyan transition-colors"><SkipForward size={18} fill="currentColor" /></button>
        </div>
      </div>
    </div>
  );
}
