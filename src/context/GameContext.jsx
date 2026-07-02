import React, { createContext, useState, useContext } from 'react';

const GameContext = createContext();

export const useGame = () => useContext(GameContext);

export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useState({
    players: ['RED', 'GREEN', 'YELLOW', 'BLUE'],
    currentPlayer: 'RED',
    diceValue: 1,
    isRolling: false,
    winner: null,
    pieces: {
      RED: { positions: [-1, -1, -1, -1], completed: 0 },
      GREEN: { positions: [-1, -1, -1, -1], completed: 0 },
      YELLOW: { positions: [-1, -1, -1, -1], completed: 0 },
      BLUE: { positions: [-1, -1, -1, -1], completed: 0 },
    },
    settings: {
      soundEnabled: true,
      animationsEnabled: true,
      difficulty: 'normal',
    },
    stats: {
      gamesPlayed: 0,
      wins: {
        RED: 0,
        GREEN: 0,
        YELLOW: 0,
        BLUE: 0,
      },
    },
  });

  const updateGameState = (newState) => {
    setGameState(prev => ({ ...prev, ...newState }));
  };

  const resetGame = () => {
    setGameState(prev => ({
      ...prev,
      currentPlayer: 'RED',
      winner: null,
      pieces: {
        RED: { positions: [-1, -1, -1, -1], completed: 0 },
        GREEN: { positions: [-1, -1, -1, -1], completed: 0 },
        YELLOW: { positions: [-1, -1, -1, -1], completed: 0 },
        BLUE: { positions: [-1, -1, -1, -1], completed: 0 },
      },
    }));
  };

  const updateStats = (winner) => {
    setGameState(prev => ({
      ...prev,
      stats: {
        gamesPlayed: prev.stats.gamesPlayed + 1,
        wins: {
          ...prev.stats.wins,
          [winner]: prev.stats.wins[winner] + 1,
        },
      },
    }));
  };

  return (
    <GameContext.Provider value={{
      gameState,
      updateGameState,
      resetGame,
      updateStats,
    }}>
      {children}
    </GameContext.Provider>
  );
};