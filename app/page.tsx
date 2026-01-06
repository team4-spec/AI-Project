"use client";

import React, { useState, useEffect, useCallback } from 'react';

const GameState = {
  Start: 'Start',
  Playing: 'Playing',
  GameOver: 'GameOver',
};

const GRID_SIZE = 20;
const TILE_SIZE = 20;
const INITIAL_SPEED = 1000; // in ms

const getRandomCoordinate = () => {
  return {
    x: Math.floor(Math.random() * GRID_SIZE),
    y: Math.floor(Math.random() * GRID_SIZE),
  };
};

export default function Page() {
  const [gameState, setGameState] = useState(GameState.Start);
  const [score, setScore] = useState(0);
  const [snake, setSnake] = useState([{ x: 10, y: 10 }, { x: 10, y: 11 }]);
  const [food, setFood] = useState(getRandomCoordinate());
  const [direction, setDirection] = useState({ x: 0, y: -1 }); // Initial direction: up
  const [touchStart, setTouchStart] = useState({ x: 0, y: 0 });
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        if (direction.y === 0) setDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
        if (direction.y === 0) setDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
        if (direction.x === 0) setDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
        if (direction.x === 0) setDirection({ x: 1, y: 0 });
        break;
    }
  }, [direction]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);

    const handleTouchStart = (e: TouchEvent) => {
      setTouchStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const touchEnd = { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
      const dx = touchEnd.x - touchStart.x;
      const dy = touchEnd.y - touchStart.y;

      if (Math.abs(dx) > Math.abs(dy)) {
        if (dx > 0 && direction.x === 0) setDirection({ x: 1, y: 0 });
        else if (dx < 0 && direction.x === 0) setDirection({ x: -1, y: 0 });
      } else {
        if (dy > 0 && direction.y === 0) setDirection({ x: 0, y: 1 });
        else if (dy < 0 && direction.y === 0) setDirection({ x: 0, y: -1 });
      }
    };

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleKeyDown, direction, touchStart]);

  useEffect(() => {
    if (gameState !== GameState.Playing) return;

    const gameInterval = setInterval(() => {
      setSnake(prevSnake => {
        const newSnake = [...prevSnake];
        const head = { ...newSnake[0] };
        head.x += direction.x;
        head.y += direction.y;

        // Wall collision
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
          setGameState(GameState.GameOver);
          return prevSnake;
        }

        // Self collision
        for (let i = 1; i < newSnake.length; i++) {
          if (head.x === newSnake[i].x && head.y === newSnake[i].y) {
            setGameState(GameState.GameOver);
            return prevSnake;
          }
        }

        newSnake.unshift(head);

.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.-        // Food collision
-        if (head.x === food.x && head.y === food.y) {
-          setScore(prevScore => prevScore + 1);
-          setFood(getRandomCoordinate());
-          setSpeed(prevSpeed => Math.max(100, prevSpeed - 20));
-        } else {
-          newSnake.pop();
-        }
-
-        return newSnake;
-      });
-    }, speed);
-
-    return () => clearInterval(gameInterval);
-  }, [gameState, direction, food, speed]);
-
-
-  const handleStartGame = () => {
-    setGameState(GameState.Playing);
-    setScore(0);
-    setSnake([{ x: 10, y: 10 }, { x: 10, y: 11 }]);
-    setFood(getRandomCoordinate());
-    setDirection({ x: 0, y: -1 });
-    setSpeed(INITIAL_SPEED);
-  };
-
-  const handleTryAgain = () => {
-    setGameState(GameState.Start);
-  };
-
-  return (
-    <div className="flex items-center justify-center min-h-screen">
-      {gameState === GameState.Start && (
-        <div className="text-center text-white">
-          <h1 className="text-5xl font-bold uppercase">SNAKE</h1>
-          <button
-            onClick={handleStartGame}
-            className="mt-4 px-6 py-2 text-xl font-bold bg-white text-cyan-500 rounded-lg"
-          >
-            Start game
-          </button>
-        </div>
-      )}
-
-      {gameState === GameState.Playing && (
-        <div className="w-full h-full flex items-center justify-center">
-          <div className="absolute top-4 left-4 text-white text-2xl font-bold">
-            Score: {score}
-          </div>
-          <div
-            className="relative"
-            style={{
-              width: GRID_SIZE * TILE_SIZE,
-              height: GRID_SIZE * TILE_SIZE,
-              border: '1px solid white',
-            }}
-          >
-            {snake.map((segment, index) => (
-              <div
-                key={index}
-                className="absolute"
-                style={{
-                  left: segment.x * TILE_SIZE,
-                  top: segment.y * TILE_SIZE,
-                  width: TILE_SIZE,
-                  height: TILE_SIZE,
-                  backgroundColor: 'green',
-                }}
-              />
-            ))}
-            <div
-              className="absolute"
-              style={{
-                left: food.x * TILE_SIZE,
-                top: food.y * TILE_SIZE,
-                width: TILE_SIZE,
-                height: TILE_SIZE,
-                backgroundColor: 'red',
-              }}
-            />
-          </div>
-        </div>
-      )}
-
-      {gameState === GameState.GameOver && (
-        <div className="text-center text-white">
-          <h2 className="text-4xl font-bold">Game Over</h2>
-          <p className="text-2xl mt-2">Score: {score}</p>
-          <button
-            onClick={handleTryAgain}
-            className="mt-4 px-6 py-2 text-xl font-bold bg-white text-cyan-500 rounded-lg"
-          >
-            Try again
-          </button>
-        </div>
-      )}
-    </div>
-  );
-}
