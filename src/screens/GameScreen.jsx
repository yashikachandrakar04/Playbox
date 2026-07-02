import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Dimensions,
  ScrollView,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LudoBoard from '../components/LudoBoard';
import Dice from '../components/Dice';
import PlayerCard from '../components/PlayerCard';
import { useGame } from '../context/GameContext';

const { width } = Dimensions.get('window');

// Path definitions for all players
const PATHS = {
  RED: [
    [1,6], [2,6], [3,6], [4,6], [5,6],
    [6,6], [6,5], [6,4], [6,3], [6,2], [6,1],
    [7,1], [8,1],
    [8,2], [8,3], [8,4], [8,5], [8,6],
    [9,6], [10,6], [11,6], [12,6], [13,6],
    [13,7], [13,8],
    [12,8], [11,8], [10,8], [9,8], [8,8],
    [8,9], [8,10], [8,11], [8,12], [8,13],
    [7,13], [6,13],
    [6,12], [6,11], [6,10], [6,9], [6,8],
    [5,8], [4,8], [3,8], [2,8], [1,8],
    [1,7]
  ],
  GREEN: [
    [6,1], [6,2], [6,3], [6,4], [6,5], [6,6],
    [7,6], [8,6], [9,6], [10,6], [11,6], [12,6], [13,6],
    [13,7], [13,8], [13,9], [13,10], [13,11], [13,12], [13,13],
    [12,13], [11,13], [10,13], [9,13], [8,13], [7,13], [6,13],
    [6,12], [6,11], [6,10], [6,9], [6,8],
    [5,8], [4,8], [3,8], [2,8], [1,8],
    [1,7], [1,6], [2,6], [3,6], [4,6], [5,6]
  ],
  YELLOW: [
    [8,13], [8,12], [8,11], [8,10], [8,9], [8,8],
    [7,8], [6,8], [5,8], [4,8], [3,8], [2,8], [1,8],
    [1,7], [1,6], [1,5], [1,4], [1,3], [1,2], [1,1],
    [2,1], [3,1], [4,1], [5,1], [6,1], [7,1], [8,1],
    [8,2], [8,3], [8,4], [8,5], [8,6],
    [9,6], [10,6], [11,6], [12,6], [13,6],
    [13,7], [13,8], [12,8], [11,8], [10,8], [9,8]
  ],
  BLUE: [
    [8,1], [8,2], [8,3], [8,4], [8,5], [8,6],
    [9,6], [10,6], [11,6], [12,6], [13,6],
    [13,7], [13,8], [13,9], [13,10], [13,11], [13,12], [13,13],
    [12,13], [11,13], [10,13], [9,13], [8,13], [7,13], [6,13],
    [6,12], [6,11], [6,10], [6,9], [6,8],
    [5,8], [4,8], [3,8], [2,8], [1,8],
    [1,7], [1,6], [2,6], [3,6], [4,6], [5,6], [6,6]
  ]
};

// Safe spots (stars)
const SAFE_SPOTS = [
  [1,6], [6,1], [8,13], [13,8],
  [6,6], [8,8], [6,8], [8,6],
  [7,1], [8,1], [13,7], [13,8],
  [1,7], [1,8], [7,13], [8,13]
];

export default function GameScreen({ navigation }) {
  const { gameState, updateGameState, resetGame, updateStats } = useGame();
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [sixCount, setSixCount] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const [diceValue, setDiceValue] = useState(1);
  const [showWinnerModal, setShowWinnerModal] = useState(false);
  const [winner, setWinner] = useState(null);
  const [moveHistory, setMoveHistory] = useState([]);

  // Get current player's pieces
  const getPlayerPieces = (player) => {
    return gameState.pieces[player] || { positions: [-1, -1, -1, -1], completed: 0 };
  };

  // Check if a position is safe
  const isSafeSpot = (row, col) => {
    return SAFE_SPOTS.some(spot => spot[0] === row && spot[1] === col);
  };

  // Get piece position
  const getPiecePosition = (player, pieceIndex) => {
    const posIndex = gameState.pieces[player]?.positions?.[pieceIndex];
    if (posIndex === undefined || posIndex === -1) {
      return null; // In home
    } else if (posIndex === -2) {
      return 'completed'; // Completed
    } else {
      return PATHS[player]?.[posIndex] || null;
    }
  };

  // Check if piece can move
  const canMovePiece = (player, pieceIndex, dice) => {
    const posIndex = gameState.pieces[player]?.positions?.[pieceIndex];
    
    if (posIndex === -2) return false; // Already completed
    
    if (posIndex === -1) {
      return dice === 6; // Need 6 to come out
    }
    
    const newPosIndex = posIndex + dice;
    return newPosIndex <= PATHS[player].length; // Can move if within path
  };

  // Get available moves for current player
  const getAvailableMoves = (dice) => {
    const player = gameState.currentPlayer;
    const available = [];
    
    for (let i = 0; i < 4; i++) {
      if (canMovePiece(player, i, dice)) {
        available.push(i);
      }
    }
    
    return available;
  };

  // Handle dice roll
  const handleDiceRoll = (value) => {
    if (isRolling || gameState.winner) return;
    
    setDiceValue(value);
    setIsRolling(true);
    
    // Update game state
    updateGameState({ 
      isRolling: true,
      diceValue: value 
    });
    
    // Process the roll after animation
    setTimeout(() => {
      processDiceRoll(value);
    }, 500);
  };

  // Process dice roll logic
  const processDiceRoll = (dice) => {
    const player = gameState.currentPlayer;
    const availableMoves = getAvailableMoves(dice);
    
    // Check if any moves available
    if (availableMoves.length === 0) {
      if (dice === 6) {
        Alert.alert('No Moves', 'You rolled 6 but no pieces can move! Turn continues.');
        setIsRolling(false);
        updateGameState({ isRolling: false });
        setSixCount(sixCount + 1);
        return;
      } else {
        Alert.alert('No Moves', 'No pieces can move! Turn passes.');
        setIsRolling(false);
        updateGameState({ isRolling: false });
        switchPlayer();
        return;
      }
    }
    
    // If only one move available, move it automatically
    if (availableMoves.length === 1) {
      movePiece(availableMoves[0], dice);
    } else {
      // Multiple moves available - let player select
      setSelectedPiece(null);
      setIsRolling(false);
      updateGameState({ isRolling: false });
      
      // Show piece selection
      Alert.alert(
        'Select Piece',
        'Choose a piece to move:',
        availableMoves.map(index => ({
          text: `Piece ${index + 1}`,
          onPress: () => movePiece(index, dice)
        })),
        { cancelable: false }
      );
    }
  };

  // Move a piece
  const movePiece = (pieceIndex, dice) => {
    const player = gameState.currentPlayer;
    const newPieces = { ...gameState.pieces };
    const playerPieces = newPieces[player];
    const currentPosIndex = playerPieces.positions[pieceIndex];
    
    // Check if piece is in home
    if (currentPosIndex === -1) {
      // Bring piece out
      playerPieces.positions[pieceIndex] = 0;
      
      // Add to history
      setMoveHistory([...moveHistory, `${player} brought piece ${pieceIndex + 1} out`]);
      
      // Check for extra turn (6)
      if (dice === 6) {
        handleSixRoll();
      } else {
        switchPlayer();
      }
      
      updateGameState({ pieces: newPieces });
      setSelectedPiece(null);
      setIsRolling(false);
      updateGameState({ isRolling: false });
      return;
    }
    
    // Calculate new position
    const newPosIndex = currentPosIndex + dice;
    const path = PATHS[player];
    
    // Check if piece reaches home
    if (newPosIndex === path.length) {
      // Piece completed
      playerPieces.positions[pieceIndex] = -2;
      playerPieces.completed++;
      
      // Add to history
      setMoveHistory([...moveHistory, `${player} completed piece ${pieceIndex + 1}!`]);
      
      // Check for win
      if (playerPieces.completed === 4) {
        handleWin(player);
        return;
      }
      
      // Check for extra turn
      if (dice === 6) {
        handleSixRoll();
      } else {
        switchPlayer();
      }
      
      updateGameState({ pieces: newPieces });
      setSelectedPiece(null);
      setIsRolling(false);
      updateGameState({ isRolling: false });
      return;
    }
    
    // Check if move is valid
    if (newPosIndex > path.length) {
      Alert.alert('Invalid Move', 'Cannot move beyond the finish line!');
      setIsRolling(false);
      updateGameState({ isRolling: false });
      return;
    }
    
    // Get new position coordinates
    const newPosition = path[newPosIndex];
    const isSafe = isSafeSpot(newPosition[0], newPosition[1]);
    
    // Check for kills (if not on safe spot)
    let killed = false;
    if (!isSafe) {
      // Check all other players
      const players = ['RED', 'GREEN', 'YELLOW', 'BLUE'];
      for (const opponent of players) {
        if (opponent === player) continue;
        
        for (let i = 0; i < 4; i++) {
          const oppPosIndex = newPieces[opponent]?.positions?.[i];
          if (oppPosIndex !== undefined && oppPosIndex >= 0 && oppPosIndex < PATHS[opponent].length) {
            const oppPos = PATHS[opponent][oppPosIndex];
            if (oppPos[0] === newPosition[0] && oppPos[1] === newPosition[1]) {
              // Kill opponent piece
              newPieces[opponent].positions[i] = -1;
              killed = true;
              setMoveHistory([...moveHistory, `${player} killed ${opponent}'s piece!`]);
            }
          }
        }
      }
    }
    
    // Move piece
    playerPieces.positions[pieceIndex] = newPosIndex;
    
    // Add to history
    setMoveHistory([...moveHistory, `${player} moved piece ${pieceIndex + 1} to (${newPosition[0]}, ${newPosition[1]})`]);
    
    // Update game state
    updateGameState({ pieces: newPieces });
    setSelectedPiece(null);
    setIsRolling(false);
    updateGameState({ isRolling: false });
    
    // Check for extra turn
    if (dice === 6 || killed) {
      handleSixRoll();
    } else {
      switchPlayer();
    }
  };

  // Handle rolling a 6
  const handleSixRoll = () => {
    const newSixCount = sixCount + 1;
    setSixCount(newSixCount);
    
    if (newSixCount >= 3) {
      Alert.alert('Penalty!', 'Three 6s in a row! Turn skipped.');
      setSixCount(0);
      switchPlayer();
    } else {
      Alert.alert('Extra Turn!', 'You rolled a 6! Roll again.');
      // Player gets another turn
      setIsRolling(false);
      updateGameState({ isRolling: false });
    }
  };

  // Switch to next player
  const switchPlayer = () => {
    const players = ['RED', 'GREEN', 'YELLOW', 'BLUE'];
    const currentIndex = players.indexOf(gameState.currentPlayer);
    let nextIndex = (currentIndex + 1) % 4;
    
    // Skip players who have won
    let attempts = 0;
    while (gameState.pieces[players[nextIndex]]?.completed === 4 && attempts < 4) {
      nextIndex = (nextIndex + 1) % 4;
      attempts++;
    }
    
    const nextPlayer = players[nextIndex];
    setSixCount(0);
    setSelectedPiece(null);
    
    updateGameState({
      currentPlayer: nextPlayer,
      diceValue: 1,
      isRolling: false,
    });
    
    setIsRolling(false);
  };

  // Handle win
  const handleWin = (player) => {
    setWinner(player);
    setShowWinnerModal(true);
    updateGameState({ winner: player });
    updateStats(player);
    
    // Save to history
    setMoveHistory([...moveHistory, `🏆 ${player} WINS THE GAME! 🏆`]);
  };

  // Handle piece selection from board
  const handlePieceSelect = (pieceIndex) => {
    if (isRolling) return;
    
    const player = gameState.currentPlayer;
    const availableMoves = getAvailableMoves(diceValue);
    
    if (availableMoves.includes(pieceIndex)) {
      setSelectedPiece(pieceIndex);
      movePiece(pieceIndex, diceValue);
    } else {
      Alert.alert('Invalid Selection', 'This piece cannot move right now.');
    }
  };

  // Reset game and go back
  const handleExit = () => {
    Alert.alert(
      'Exit Game',
      'Are you sure you want to exit? Progress will be lost.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Exit', 
          style: 'destructive',
          onPress: () => {
            resetGame();
            navigation.goBack();
          }
        },
      ]
    );
  };

  // Play again
  const handlePlayAgain = () => {
    setShowWinnerModal(false);
    setWinner(null);
    setSixCount(0);
    setSelectedPiece(null);
    setIsRolling(false);
    setMoveHistory([]);
    resetGame();
  };

  // Get game status message
  const getStatusMessage = () => {
    if (gameState.winner) return `${gameState.winner} WINS! 🎉`;
    if (isRolling) return 'Rolling dice...';
    return `${gameState.currentPlayer}'s Turn`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleExit} style={styles.exitButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ludo Game</Text>
        <TouchableOpacity 
          onPress={() => Alert.alert('Move History', moveHistory.join('\n') || 'No moves yet')}
          style={styles.historyButton}
        >
          <Icon name="history" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.statusBar}>
        <Text style={styles.statusText}>{getStatusMessage()}</Text>
        {sixCount > 0 && !gameState.winner && (
          <View style={styles.sixIndicator}>
            <Text style={styles.sixText}>6x{sixCount}</Text>
          </View>
        )}
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.playersRow}>
          <PlayerCard 
            player="RED" 
            isActive={gameState.currentPlayer === 'RED' && !gameState.winner}
            completed={gameState.pieces.RED?.completed || 0}
          />
          <PlayerCard 
            player="GREEN" 
            isActive={gameState.currentPlayer === 'GREEN' && !gameState.winner}
            completed={gameState.pieces.GREEN?.completed || 0}
          />
        </View>

        <View style={styles.boardContainer}>
          <LudoBoard 
            pieces={gameState.pieces}
            currentPlayer={gameState.currentPlayer}
            selectedPiece={selectedPiece}
            onPieceSelect={handlePieceSelect}
            diceValue={diceValue}
            isRolling={isRolling}
          />
        </View>

        <View style={styles.playersRow}>
          <PlayerCard 
            player="YELLOW" 
            isActive={gameState.currentPlayer === 'YELLOW' && !gameState.winner}
            completed={gameState.pieces.YELLOW?.completed || 0}
          />
          <PlayerCard 
            player="BLUE" 
            isActive={gameState.currentPlayer === 'BLUE' && !gameState.winner}
            completed={gameState.pieces.BLUE?.completed || 0}
          />
        </View>

        <View style={styles.diceContainer}>
          <Dice 
            onRoll={handleDiceRoll}
            isRolling={isRolling}
            value={diceValue}
            disabled={!!gameState.winner}
            size={Math.min(width * 0.15, 70)}
          />
        </View>
      </ScrollView>

      {/* Winner Modal */}
      <Modal
        visible={showWinnerModal}
        transparent
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalEmoji}>🏆</Text>
            <Text style={styles.modalTitle}>{winner} Wins!</Text>
            <Text style={styles.modalSubtitle}>Congratulations!</Text>
            
            <View style={styles.modalStats}>
              <Text style={styles.modalStat}>
                Total Moves: {moveHistory.length}
              </Text>
              <Text style={styles.modalStat}>
                Completed in: {moveHistory.filter(m => m.includes('completed')).length} moves
              </Text>
            </View>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.playAgainButton]}
                onPress={handlePlayAgain}
              >
                <Icon name="replay" size={24} color="#fff" />
                <Text style={styles.modalButtonText}>Play Again</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.exitGameButton]}
                onPress={() => {
                  setShowWinnerModal(false);
                  resetGame();
                  navigation.goBack();
                }}
              >
                <Icon name="home" size={24} color="#fff" />
                <Text style={styles.modalButtonText}>Home</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B5E20',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#2E7D32',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  exitButton: {
    padding: 8,
  },
  historyButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  sixIndicator: {
    marginLeft: 10,
    backgroundColor: '#FFD700',
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 12,
  },
  sixText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  scrollContent: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  playersRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 16,
    marginVertical: 8,
  },
  boardContainer: {
    marginVertical: 10,
    alignItems: 'center',
  },
  diceContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
  // Modal styles
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    width: '85%',
    maxWidth: 400,
  },
  modalEmoji: {
    fontSize: 60,
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 5,
  },
  modalSubtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
  },
  modalStats: {
    width: '100%',
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  modalStat: {
    fontSize: 14,
    color: '#333',
    marginVertical: 3,
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  modalButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 12,
    gap: 8,
  },
  playAgainButton: {
    backgroundColor: '#4CAF50',
  },
  exitGameButton: {
    backgroundColor: '#FF9800',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});