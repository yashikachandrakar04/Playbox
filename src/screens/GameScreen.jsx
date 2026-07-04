// screens/GameScreen.js
import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const BOARD_SIZE = 10;

// Calculate cell size properly
const calculateCellSize = () => {
  const padding = 20; // Padding for the board container
  const maxBoardWidth = Math.min(screenWidth - 40, screenHeight * 0.6);
  const cellSize = Math.floor((maxBoardWidth - padding) / BOARD_SIZE);
  return Math.min(cellSize, 50); // Cap at 50px to ensure it fits on all screens
};

const CELL_SIZE = calculateCellSize();
const BOARD_PADDING = 12;

// Game logic functions
const generateRandomSnakesAndLadders = () => {
  const positions = {};
  const usedStartPositions = new Set();
  const usedEndPositions = new Set();
  
  const numSnakes = Math.floor(Math.random() * 3) + 5;
  const numLadders = Math.floor(Math.random() * 3) + 5;
  
  // Generate ladders
  for (let i = 0; i < numLadders; i++) {
    let start, end;
    let attempts = 0;
    do {
      start = Math.floor(Math.random() * 90) + 2;
      end = start + Math.floor(Math.random() * (100 - start)) + 5;
      attempts++;
      if (attempts > 100) break;
    } while (
      usedStartPositions.has(start) || 
      usedEndPositions.has(end) || 
      positions[start] ||
      end > 100 ||
      Math.abs(end - start) < 3
    );
    
    if (attempts <= 100) {
      positions[start] = end;
      usedStartPositions.add(start);
      usedEndPositions.add(end);
    }
  }
  
  // Generate snakes
  for (let i = 0; i < numSnakes; i++) {
    let start, end;
    let attempts = 0;
    do {
      start = Math.floor(Math.random() * 90) + 10;
      end = start - Math.floor(Math.random() * (start - 5)) - 3;
      attempts++;
      if (attempts > 100) break;
    } while (
      usedStartPositions.has(start) || 
      usedEndPositions.has(end) || 
      positions[start] ||
      end < 1 ||
      Math.abs(start - end) < 3
    );
    
    if (attempts <= 100) {
      positions[start] = end;
      usedStartPositions.add(start);
      usedEndPositions.add(end);
    }
  }
  
  return positions;
};

const getPositionNumber = (row, col) => {
  const actualRow = BOARD_SIZE - 1 - row;
  if (actualRow % 2 === 0) {
    return actualRow * BOARD_SIZE + col + 1;
  } else {
    return actualRow * BOARD_SIZE + (BOARD_SIZE - 1 - col) + 1;
  }
};

const getCoordinatesFromPosition = (position) => {
  const rowIndex = Math.floor((position - 1) / BOARD_SIZE);
  const row = BOARD_SIZE - 1 - rowIndex;
  const colInRow = (position - 1) % BOARD_SIZE;
  
  if (rowIndex % 2 === 0) {
    return { row, col: colInRow };
  } else {
    return { row, col: BOARD_SIZE - 1 - colInRow };
  }
};

const Dice = ({ value, rolling }) => (
  <View style={[styles.dice, { width: CELL_SIZE * 1.4, height: CELL_SIZE * 1.4 }]}>
    <Text style={[styles.diceText, { fontSize: CELL_SIZE * 0.7 }]}>
      {rolling ? '?' : value}
    </Text>
  </View>
);

const Player = ({ position, color, size }) => {
  const { row, col } = getCoordinatesFromPosition(position);
  const playerSize = CELL_SIZE * 0.35;
  return (
    <View
      style={[
        styles.player,
        {
          backgroundColor: color,
          width: playerSize,
          height: playerSize,
          left: col * CELL_SIZE + CELL_SIZE / 2 - playerSize / 2 + BOARD_PADDING,
          top: row * CELL_SIZE + CELL_SIZE / 2 - playerSize / 2 + BOARD_PADDING,
          borderWidth: 2,
          borderColor: '#fff',
        },
      ]}
    />
  );
};

const GameScreen = () => {
  const [player1Pos, setPlayer1Pos] = useState(1);
  const [player2Pos, setPlayer2Pos] = useState(1);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [diceValue, setDiceValue] = useState(1);
  const [rolling, setRolling] = useState(false);
  const [winner, setWinner] = useState(null);
  const [snakesAndLadders, setSnakesAndLadders] = useState({});
  const [moveCount, setMoveCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [boardWidth, setBoardWidth] = useState(CELL_SIZE * BOARD_SIZE);

  useEffect(() => {
    initializeGame();
    // Recalculate on orientation change
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      const newCellSize = calculateCellSize();
      // You might want to handle orientation change more gracefully
    });
    return () => subscription?.remove();
  }, []);

  const initializeGame = async () => {
    setLoading(true);
    const newBoard = generateRandomSnakesAndLadders();
    setSnakesAndLadders(newBoard);
    resetGame();
    setLoading(false);
  };

  const rollDice = () => {
    if (winner || rolling) return;
    
    setRolling(true);
    let rolls = 0;
    const interval = setInterval(() => {
      const randomValue = Math.floor(Math.random() * 6) + 1;
      setDiceValue(randomValue);
      rolls++;
      if (rolls > 10) {
        clearInterval(interval);
        setRolling(false);
        movePlayer(randomValue);
      }
    }, 50);
  };

  const movePlayer = (steps) => {
    let newPosition;
    let currentPos, setCurrentPos;
    
    if (currentPlayer === 1) {
      currentPos = player1Pos;
      setCurrentPos = setPlayer1Pos;
    } else {
      currentPos = player2Pos;
      setCurrentPos = setPlayer2Pos;
    }
    
    newPosition = currentPos + steps;
    if (newPosition > 100) {
      newPosition = currentPos;
    }
    
    // Check for snake or ladder
    if (snakesAndLadders[newPosition]) {
      const newPos = snakesAndLadders[newPosition];
      const isLadder = newPos > newPosition;
      Alert.alert(
        isLadder ? '🎉 Ladder!' : '🐍 Snake!',
        isLadder 
          ? `You climbed from ${newPosition} to ${newPos}!`
          : `You fell from ${newPosition} to ${newPos}!`
      );
      newPosition = newPos;
    }
    
    setCurrentPos(newPosition);
    setMoveCount(prev => prev + 1);
    
    if (newPosition === 100) {
      setWinner(currentPlayer);
      saveGameResult(currentPlayer);
      Alert.alert(
        '🎊 Game Over!', 
        `Player ${currentPlayer} wins in ${moveCount + 1} moves! 🏆`,
        [
          { text: 'Play Again', onPress: resetGame },
          { text: 'New Board', onPress: initializeGame }
        ]
      );
      return;
    }
    
    setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
  };

  const saveGameResult = async (winningPlayer) => {
    try {
      const stats = await AsyncStorage.getItem('snakeLadderStats');
      let currentStats = stats ? JSON.parse(stats) : {
        totalGames: 0,
        player1Wins: 0,
        player2Wins: 0,
        currentStreak: 0,
        maxStreak: 0,
      };
      
      currentStats.totalGames += 1;
      if (winningPlayer === 1) {
        currentStats.player1Wins += 1;
        if (currentStats.currentStreak === 1) {
          currentStats.currentStreak += 1;
        } else if (currentStats.currentStreak === 2) {
          currentStats.currentStreak = 1;
        } else {
          currentStats.currentStreak = 1;
        }
      } else {
        currentStats.player2Wins += 1;
        if (currentStats.currentStreak === 2) {
          currentStats.currentStreak += 1;
        } else if (currentStats.currentStreak === 1) {
          currentStats.currentStreak = 2;
        } else {
          currentStats.currentStreak = 2;
        }
      }
      
      if (currentStats.currentStreak > currentStats.maxStreak) {
        currentStats.maxStreak = currentStats.currentStreak;
      }
      
      await AsyncStorage.setItem('snakeLadderStats', JSON.stringify(currentStats));
      
      const history = await AsyncStorage.getItem('snakeLadderHistory');
      let gameHistory = history ? JSON.parse(history) : [];
      gameHistory = [
        {
          date: new Date().toLocaleString(),
          winner: winningPlayer,
          moves: moveCount + 1,
        },
        ...gameHistory.slice(0, 19),
      ];
      await AsyncStorage.setItem('snakeLadderHistory', JSON.stringify(gameHistory));
      
    } catch (error) {
      console.error('Error saving game result:', error);
    }
  };

  const resetGame = () => {
    setPlayer1Pos(1);
    setPlayer2Pos(1);
    setCurrentPlayer(1);
    setDiceValue(1);
    setWinner(null);
    setRolling(false);
    setMoveCount(0);
  };

  const renderBoard = () => {
    const board = [];
    const boardSize = CELL_SIZE * BOARD_SIZE;
    
    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        const position = getPositionNumber(row, col);
        const snakeOrLadder = snakesAndLadders[position];
        let specialType = null;
        let specialValue = null;
        const isEven = (row + col) % 2 === 0;
        
        if (snakeOrLadder) {
          specialType = snakeOrLadder > position ? 'ladder' : 'snake';
          specialValue = snakeOrLadder;
        }
        
        board.push(
          <View 
            key={`${row}-${col}`} 
            style={[
              styles.cell,
              {
                width: CELL_SIZE,
                height: CELL_SIZE,
                backgroundColor: isEven ? '#f8f9fa' : '#e9ecef',
                borderWidth: 0.5,
                borderColor: '#dee2e6',
              }
            ]}>
            <Text style={[styles.cellText, { fontSize: Math.min(CELL_SIZE * 0.2, 12) }]}>
              {position}
            </Text>
            {specialType && (
              <View style={[
                styles.special, 
                specialType === 'snake' ? styles.snake : styles.ladder,
                { 
                  width: CELL_SIZE * 0.35,
                  height: CELL_SIZE * 0.35,
                  borderRadius: CELL_SIZE * 0.175,
                }
              ]}>
                <Text style={{ fontSize: Math.min(CELL_SIZE * 0.18, 10) }}>
                  {specialType === 'snake' ? '🐍' : '🪜'}
                </Text>
                <Text style={[
                  styles.specialValue, 
                  { fontSize: Math.min(CELL_SIZE * 0.12, 8) }
                ]}>
                  {specialValue}
                </Text>
              </View>
            )}
          </View>
        );
      }
    }
    return board;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4ecdc4" />
        <Text style={styles.loadingText}>Generating New Board...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.boardContainer}>
        <View style={[styles.board, { width: CELL_SIZE * BOARD_SIZE, height: CELL_SIZE * BOARD_SIZE }]}>
          {renderBoard()}
        </View>
      </View>
      
      <Player position={player1Pos} color="#FF6B6B" size={CELL_SIZE} />
      <Player position={player2Pos} color="#4ECDC4" size={CELL_SIZE} />
      
      <View style={styles.infoContainer}>
        <View style={styles.playerInfo}>
          <View style={[styles.playerIndicator, { backgroundColor: '#FF6B6B' }]} />
          <Text style={styles.playerText}>P1: {player1Pos}</Text>
        </View>
        <View style={styles.playerInfo}>
          <View style={[styles.playerIndicator, { backgroundColor: '#4ECDC4' }]} />
          <Text style={styles.playerText}>P2: {player2Pos}</Text>
        </View>
        <View style={styles.playerInfo}>
          <Text style={styles.playerText}>Moves: {moveCount}</Text>
        </View>
      </View>
      
      <View style={styles.turnContainer}>
        <Text style={styles.turnText}>
          {winner ? `🏆 Player ${winner} Wins!` : `🎯 Player ${currentPlayer}'s Turn`}
        </Text>
      </View>
      
      <Dice value={diceValue} rolling={rolling} />
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, rolling && styles.buttonDisabled]}
          onPress={rollDice}
          disabled={rolling || winner}>
          <Text style={styles.buttonText}>
            {winner ? 'Game Over' : '🎲 Roll Dice'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
          <Text style={styles.buttonText}>🔄 Reset</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.newBoardButton} onPress={initializeGame}>
          <Text style={styles.buttonText}>✨ New Board</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    alignItems: 'center',
    paddingTop: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f2f5',
  },
  loadingText: {
    marginTop: 20,
    fontSize: 16,
    color: '#333',
  },
  boardContainer: {
    padding: BOARD_PADDING,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  board: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#fff',
    borderRadius: 4,
    overflow: 'hidden',
  },
  cell: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cellText: {
    color: '#495057',
    fontWeight: '500',
  },
  special: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  snake: {
    backgroundColor: '#ff6b6b',
  },
  ladder: {
    backgroundColor: '#51cf66',
  },
  specialValue: {
    fontWeight: 'bold',
    color: '#fff',
  },
  player: {
    position: 'absolute',
    borderRadius: 50,
    borderWidth: 2.5,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
    zIndex: 10,
  },
  dice: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#343a40',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  diceText: {
    fontWeight: 'bold',
    color: '#343a40',
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '92%',
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  playerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  playerIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 5,
  },
  playerText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  turnContainer: {
    marginVertical: 6,
    paddingHorizontal: 20,
    paddingVertical: 5,
    backgroundColor: '#ffd93d',
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  turnText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '92%',
    marginBottom: 10,
    gap: 6,
  },
  button: {
    flex: 1,
    backgroundColor: '#4ecdc4',
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
    alignItems: 'center',
  },
  resetButton: {
    flex: 1,
    backgroundColor: '#ff6b6b',
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
    alignItems: 'center',
  },
  newBoardButton: {
    flex: 1,
    backgroundColor: '#a8e6cf',
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },
});

export default GameScreen;