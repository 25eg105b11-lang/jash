/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Direction, Point } from '../types';
import { RefreshCcw, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const INITIAL_SPEED = 150;

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

export default function SnakeGame({ onScoreChange }: SnakeGameProps) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const gameLoopRef = useRef<NodeJS.Timeout|null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    onScoreChange(0);
    setIsGameOver(false);
    setIsPlaying(true);
    generateFood(INITIAL_SNAKE);
  };

  const moveSnake = useCallback(() => {
    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE || 
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        setIsPlaying(false);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];
      if (newHead.x === food.x && newHead.y === food.y) {
        onScoreChange((snake.length - INITIAL_SNAKE.length + 1) * 10);
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }
      return newSnake;
    });
  }, [direction, food, generateFood, onScoreChange, snake.length]);

  useEffect(() => {
    if (isPlaying && !isGameOver) {
      const currentScore = (snake.length - INITIAL_SNAKE.length) * 10;
      const speed = Math.max(60, INITIAL_SPEED - Math.floor(currentScore / 50) * 10);
      gameLoopRef.current = setInterval(moveSnake, speed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => { if (gameLoopRef.current) clearInterval(gameLoopRef.current); };
  }, [isPlaying, isGameOver, moveSnake, snake.length]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case 'Space': if (!isPlaying || isGameOver) resetGame(); break;
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction, isPlaying, isGameOver]);

  return (
    <div className="relative border-4 border-neon-cyan shadow-[0_0_30px_rgba(0,243,255,0.15)] bg-surface-base overflow-hidden" 
         style={{ width: '500px', height: '500px' }}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#00f3ff08_0%,_transparent_70%)] pointer-events-none" />
      
      {snake.map((segment, i) => (
        <div key={`${segment.x}-${segment.y}-${i}`}
             className={`absolute border border-black transition-all duration-100 ${i === 0 ? 'bg-neon-green shadow-[0_0_20px_#39ff14] z-20' : 'bg-neon-green/90 z-10'}`}
             style={{ width: '25px', height: '25px', left: `${segment.x * 25}px`, top: `${segment.y * 25}px` }} />
      ))}

      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.8 }}
                  className="absolute bg-neon-red shadow-[0_0_25px_#ff003c] rounded-full z-30"
                  style={{ width: '25px', height: '25px', left: `${food.x * 25}px`, top: `${food.y * 25}px` }} />

      {(isGameOver || !isPlaying) && (
        <div className="absolute inset-0 z-40 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-12 text-center">
          <h2 className="text-4xl font-black text-neon-magenta italic tracking-tighter mb-8 uppercase">
            {isGameOver ? 'System Crash' : 'Hyperdrive'}
          </h2>
          <button onClick={resetGame} className="flex items-center gap-4 px-10 py-5 bg-white text-black font-black uppercase text-xs tracking-widest hover:bg-neon-cyan transition-colors">
            {isGameOver ? <RefreshCcw size={16} strokeWidth={3} /> : <Play size={16} strokeWidth={3} />}
            {isGameOver ? 'REBOOT_CORE' : 'INITIATE_SYNC'}
          </button>
        </div>
      )}
    </div>
  );
}
