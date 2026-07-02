import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Animated,
} from 'react-native';

const { width } = Dimensions.get('window');
const BOARD_SIZE = Math.min(width - 32, 400);
const CELL_SIZE = BOARD_SIZE / 15;

// Player configurations
const PLAYERS = {
  RED: { 
    color: '#E53935', 
    lightColor: '#FFCDD2', 
    homePos: [1, 1],
    startIndex: 0,
    homeCenter: [6.5, 1.5]
  },
  GREEN: { 
    color: '#43A047', 
    lightColor: '#C8E6C9', 
    homePos: [1, 13],
    startIndex: 13,
    homeCenter: [1.5, 6.5]
  },
  YELLOW: { 
    color: '#FDD835', 
    lightColor: '#FFF9C4', 
    homePos: [13, 13],
    startIndex: 26,
    homeCenter: [6.5, 13.5]
  },
  BLUE: { 
    color: '#1E88E5', 
    lightColor: '#BBDEFB', 
    homePos: [13, 1],
    startIndex: 39,
    homeCenter: [13.5, 6.5]
  },
};

// Complete path for all players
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

const LudoBoard = ({ 
  pieces, 
  currentPlayer, 
  selectedPiece, 
  onPieceSelect,
  onPieceMove,
  diceValue,
  isRolling 
}) => {
  const [animations] = useState({});
  const [piecePositions, setPiecePositions] = useState({});

  useEffect(() => {
    // Initialize animations for all pieces
    Object.keys(PLAYERS).forEach(player => {
      for (let i = 0; i < 4; i++) {
        const key = `${player}-${i}`;
        if (!animations[key]) {
          animations[key] = new Animated.Value(0);
        }
      }
    });
  }, []);

  const getPiecePosition = (player, pieceIndex) => {
    const posIndex = pieces[player]?.positions?.[pieceIndex];
    if (posIndex === undefined || posIndex === -1) {
      // In home
      const homePos = PLAYERS[player].homePos;
      const offset = pieceIndex;
      return [homePos[0] + (offset % 2), homePos[1] + Math.floor(offset / 2)];
    } else if (posIndex === -2) {
      // Completed
      return [-1, -1];
    } else {
      // On path
      const path = PATHS[player];
      if (path && posIndex < path.length) {
        return path[posIndex];
      }
      return [-1, -1];
    }
  };

  const isPieceSelectable = (player, pieceIndex) => {
    if (isRolling) return false;
    if (player !== currentPlayer) return false;
    const posIndex = pieces[player]?.positions?.[pieceIndex];
    if (posIndex === -2) return false;
    if (posIndex === -1 && diceValue !== 6) return false;
    return true;
  };

  const renderPiece = (player, pieceIndex, row, col) => {
    const isSelectable = isPieceSelectable(player, pieceIndex);
    const isSelected = selectedPiece === pieceIndex && player === currentPlayer;
    const color = PLAYERS[player].color;
    
    // Animate piece movement
    const key = `${player}-${pieceIndex}`;
    const animValue = animations[key] || new Animated.Value(0);
    
    return (
      <TouchableOpacity
        key={`piece-${player}-${pieceIndex}`}
        style={[
          styles.pieceContainer,
          {
            position: 'absolute',
            left: col * CELL_SIZE + CELL_SIZE * 0.15,
            top: row * CELL_SIZE + CELL_SIZE * 0.15,
          }
        ]}
        onPress={() => {
          if (isSelectable) {
            onPieceSelect(pieceIndex);
          }
        }}
        disabled={!isSelectable}
        activeOpacity={0.7}
      >
        <Animated.View
          style={[
            styles.piece,
            { backgroundColor: color },
            isSelected && styles.selectedPiece,
            isSelectable && styles.selectablePiece,
          ]}
        >
          <View style={styles.pieceInner}>
            <View style={[styles.pieceDot, { backgroundColor: 'rgba(255,255,255,0.3)' }]} />
          </View>
          {isSelected && (
            <View style={styles.selectionRing}>
              <View style={styles.selectionPulse} />
            </View>
          )}
        </Animated.View>
      </TouchableOpacity>
    );
  };

  const renderCell = (row, col) => {
    // Check for pieces at this position
    let piecesAtCell = [];
    for (const player of Object.keys(PLAYERS)) {
      for (let i = 0; i < 4; i++) {
        const pos = getPiecePosition(player, i);
        if (pos[0] === row && pos[1] === col) {
          piecesAtCell.push({ player, index: i });
        }
      }
    }

    // Determine cell type
    let cellStyle = styles.cell;
    let isPath = false;
    let isStar = false;
    let isHome = false;
    let homePlayer = null;

    // Check if path cell
    for (const player of Object.keys(PLAYERS)) {
      if (PATHS[player]?.some(pos => pos[0] === row && pos[1] === col)) {
        isPath = true;
        break;
      }
    }

    // Check if star cell
    if (SAFE_SPOTS.some(spot => spot[0] === row && spot[1] === col)) {
      isStar = true;
    }

    // Check if home area
    if (row <= 5 && col <= 5) {
      isHome = true;
      homePlayer = 'RED';
    } else if (row <= 5 && col >= 9) {
      isHome = true;
      homePlayer = 'GREEN';
    } else if (row >= 9 && col >= 9) {
      isHome = true;
      homePlayer = 'YELLOW';
    } else if (row >= 9 && col <= 5) {
      isHome = true;
      homePlayer = 'BLUE';
    }

    // Check if center
    const isCenter = row >= 6 && row <= 8 && col >= 6 && col <= 8;

    return (
      <View 
        key={`cell-${row}-${col}`} 
        style={[
          cellStyle,
          isPath && styles.pathCell,
          isStar && styles.starCell,
          isHome && { backgroundColor: PLAYERS[homePlayer]?.lightColor || '#FFF' },
          isCenter && styles.centerCell,
        ]}
      >
        {isStar && !isCenter && (
          <View style={styles.starIcon}>
            <Text style={styles.starText}>⭐</Text>
          </View>
        )}
        
        {isCenter && row === 7 && col === 7 && (
          <View style={styles.centerHome}>
            <Text style={styles.centerHomeText}>🏠</Text>
          </View>
        )}

        {piecesAtCell.map((piece, idx) => (
          <React.Fragment key={`${piece.player}-${piece.index}`}>
            {renderPiece(piece.player, piece.index, row, col)}
          </React.Fragment>
        ))}
      </View>
    );
  };

  const renderBoard = () => {
    const board = [];
    for (let i = 0; i < 15; i++) {
      for (let j = 0; j < 15; j++) {
        board.push(renderCell(i, j));
      }
    }
    return board;
  };

  // Render player indicators
  const renderPlayerIndicators = () => {
    return Object.keys(PLAYERS).map(player => {
      const completed = pieces[player]?.completed || 0;
      const isActive = player === currentPlayer;
      return (
        <View key={player} style={[styles.playerIndicator, isActive && styles.activeIndicator]}>
          <View style={[styles.indicatorColor, { backgroundColor: PLAYERS[player].color }]} />
          <Text style={styles.indicatorText}>{player}</Text>
          <Text style={styles.indicatorScore}>{completed}/4</Text>
        </View>
      );
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.boardWrapper}>
        <View style={styles.board}>
          <View style={styles.grid}>
            {renderBoard()}
          </View>
        </View>
        
        <View style={styles.indicatorsContainer}>
          {renderPlayerIndicators()}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  boardWrapper: {
    position: 'relative',
  },
  board: {
    width: BOARD_SIZE,
    height: BOARD_SIZE,
    backgroundColor: '#FFF8E1',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: BOARD_SIZE,
    height: BOARD_SIZE,
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderWidth: 0.5,
    borderColor: 'rgba(0,0,0,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  pathCell: {
    backgroundColor: '#FFF9C4',
  },
  starCell: {
    backgroundColor: '#FFD700',
  },
  centerCell: {
    backgroundColor: '#FFF',
  },
  centerHome: {
    width: CELL_SIZE * 0.8,
    height: CELL_SIZE * 0.8,
    borderRadius: CELL_SIZE * 0.4,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerHomeText: {
    fontSize: CELL_SIZE * 0.5,
  },
  starIcon: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  starText: {
    fontSize: CELL_SIZE * 0.4,
  },
  pieceContainer: {
    width: CELL_SIZE * 0.7,
    height: CELL_SIZE * 0.7,
    zIndex: 10,
  },
  piece: {
    width: '100%',
    height: '100%',
    borderRadius: CELL_SIZE * 0.35,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.8)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pieceInner: {
    width: '60%',
    height: '60%',
    borderRadius: '50%',
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pieceDot: {
    width: '50%',
    height: '50%',
    borderRadius: '50%',
  },
  selectedPiece: {
    borderColor: '#FFD700',
    borderWidth: 3,
    transform: [{ scale: 1.1 }],
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  selectablePiece: {
    borderColor: 'rgba(255,255,255,0.9)',
    borderWidth: 2,
  },
  selectionRing: {
    position: 'absolute',
    width: '130%',
    height: '130%',
    borderRadius: '50%',
    borderWidth: 2,
    borderColor: '#FFD700',
    opacity: 0.6,
  },
  selectionPulse: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    borderWidth: 2,
    borderColor: '#FFD700',
    opacity: 0.3,
  },
  indicatorsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
    width: BOARD_SIZE,
  },
  playerIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  activeIndicator: {
    borderColor: '#FFD700',
    borderWidth: 2,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  indicatorColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 4,
  },
  indicatorText: {
    fontSize: 10,
    fontWeight: 'bold',
    marginRight: 4,
  },
  indicatorScore: {
    fontSize: 10,
    color: '#666',
  },
});

export default LudoBoard;