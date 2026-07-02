import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');
const DICE_SIZE = Math.min(width * 0.2, 80);

// Dice face patterns
const DICE_PATTERNS = {
  1: [[0, 0, 0], [0, 1, 0], [0, 0, 0]],
  2: [[0, 0, 1], [0, 0, 0], [1, 0, 0]],
  3: [[0, 0, 1], [0, 1, 0], [1, 0, 0]],
  4: [[1, 0, 1], [0, 0, 0], [1, 0, 1]],
  5: [[1, 0, 1], [0, 1, 0], [1, 0, 1]],
  6: [[1, 0, 1], [1, 0, 1], [1, 0, 1]],
};

const Dice = ({ 
  onRoll, 
  isRolling, 
  value = 1, 
  disabled = false,
  size = DICE_SIZE,
  color = '#FFFFFF',
  textColor = '#333333',
}) => {
  const [diceValue, setDiceValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);
  
  // Animation values
  const rotateX = useRef(new Animated.Value(0)).current;
  const rotateY = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setDiceValue(value);
  }, [value]);

  const animateDice = () => {
    return new Promise((resolve) => {
      setIsAnimating(true);
      
      // Reset animations
      rotateX.setValue(0);
      rotateY.setValue(0);
      scale.setValue(0.8);
      opacity.setValue(0.5);

      // Create animation sequence
      const animations = [];
      const numRolls = 10;
      
      for (let i = 0; i < numRolls; i++) {
        const randomValue = Math.floor(Math.random() * 6) + 1;
        const delay = i * 80;
        
        animations.push(
          Animated.parallel([
            Animated.timing(rotateX, {
              toValue: i * Math.PI * 2,
              duration: 100,
              delay,
              easing: Easing.linear,
              useNativeDriver: true,
            }),
            Animated.timing(rotateY, {
              toValue: i * Math.PI * 3,
              duration: 100,
              delay,
              easing: Easing.linear,
              useNativeDriver: true,
            }),
            Animated.timing(scale, {
              toValue: 0.8 + (i % 2) * 0.3,
              duration: 100,
              delay,
              easing: Easing.linear,
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0.5 + (i % 2) * 0.5,
              duration: 100,
              delay,
              easing: Easing.linear,
              useNativeDriver: true,
            }),
          ])
        );
        
        // Update dice value during animation
        setTimeout(() => {
          setDiceValue(randomValue);
        }, delay + 50);
      }

      // Final animation to settle
      const finalValue = Math.floor(Math.random() * 6) + 1;
      const finalDelay = numRolls * 80;
      
      animations.push(
        Animated.parallel([
          Animated.timing(rotateX, {
            toValue: numRolls * Math.PI * 2 + Math.PI / 4,
            duration: 200,
            delay: finalDelay,
            easing: Easing.out(Easing.elastic(1)),
            useNativeDriver: true,
          }),
          Animated.timing(rotateY, {
            toValue: numRolls * Math.PI * 3 + Math.PI / 4,
            duration: 200,
            delay: finalDelay,
            easing: Easing.out(Easing.elastic(1)),
            useNativeDriver: true,
          }),
          Animated.timing(scale, {
            toValue: 1,
            duration: 200,
            delay: finalDelay,
            easing: Easing.out(Easing.elastic(1)),
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 1,
            duration: 200,
            delay: finalDelay,
            easing: Easing.out(Easing.elastic(1)),
            useNativeDriver: true,
          }),
        ])
      );

      // Execute all animations
      Animated.sequence(animations).start(() => {
        setDiceValue(finalValue);
        setIsAnimating(false);
        resolve(finalValue);
      });
    });
  };

  const handlePress = async () => {
    if (disabled || isRolling || isAnimating) return;
    
    const finalValue = await animateDice();
    if (onRoll) {
      onRoll(finalValue);
    }
  };

  const renderDiceFace = (value) => {
    const pattern = DICE_PATTERNS[value] || DICE_PATTERNS[1];
    const dotSize = size * 0.15;
    const dotSpacing = size * 0.25;

    return (
      <View style={[styles.diceFace, { padding: size * 0.1 }]}>
        {pattern.map((row, i) => (
          <View key={`row-${i}`} style={styles.diceRow}>
            {row.map((dot, j) => (
              <View
                key={`dot-${i}-${j}`}
                style={[
                  styles.diceDot,
                  {
                    width: dotSize,
                    height: dotSize,
                    borderRadius: dotSize / 2,
                    opacity: dot === 1 ? 1 : 0,
                    backgroundColor: textColor,
                    margin: dotSpacing * 0.3,
                  },
                ]}
              />
            ))}
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled || isRolling || isAnimating}
        activeOpacity={0.7}
      >
        <Animated.View
          style={[
            styles.dice,
            {
              width: size,
              height: size,
              backgroundColor: color,
              transform: [
                { rotateX: rotateX.interpolate({
                  inputRange: [0, 2 * Math.PI],
                  outputRange: ['0deg', '720deg'],
                })},
                { rotateY: rotateY.interpolate({
                  inputRange: [0, 2 * Math.PI],
                  outputRange: ['0deg', '720deg'],
                })},
                { scale },
              ],
              opacity,
            },
            (disabled || isRolling || isAnimating) && styles.diceDisabled,
          ]}
        >
          {renderDiceFace(diceValue)}
          
          {/* Shine effect */}
          <View style={styles.diceShine} />
          
          {/* Border */}
          <View style={styles.diceBorder} />
        </Animated.View>
      </TouchableOpacity>
      
      {/* Status text */}
      {(isRolling || isAnimating) && (
        <Text style={styles.rollingText}>🎲 Rolling...</Text>
      )}
      
      {!isRolling && !isAnimating && !disabled && (
        <Text style={styles.tapText}>Tap to roll</Text>
      )}
    </View>
  );
};

// Sub-component for smaller dice (for display only)
export const DiceDisplay = ({ value = 1, size = 40, color = '#FFFFFF' }) => {
  const pattern = DICE_PATTERNS[value] || DICE_PATTERNS[1];
  const dotSize = size * 0.15;
  
  return (
    <View style={[styles.diceDisplay, { width: size, height: size, backgroundColor: color }]}>
      {pattern.map((row, i) => (
        <View key={`display-row-${i}`} style={styles.diceRow}>
          {row.map((dot, j) => (
            <View
              key={`display-dot-${i}-${j}`}
              style={[
                styles.diceDot,
                {
                  width: dotSize,
                  height: dotSize,
                  borderRadius: dotSize / 2,
                  opacity: dot === 1 ? 1 : 0,
                  backgroundColor: '#333',
                  margin: size * 0.08,
                },
              ]}
            />
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dice: {
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    position: 'relative',
    overflow: 'hidden',
  },
  diceDisabled: {
    opacity: 0.6,
    shadowOpacity: 0.1,
    elevation: 2,
  },
  diceFace: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    flexDirection: 'column',
  },
  diceRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  diceDot: {
    backgroundColor: '#333',
  },
  diceShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: '60%',
    bottom: '60%',
    backgroundColor: 'rgba(255,255,255,0.2)',
    transform: [{ rotate: '-45deg' }],
  },
  diceBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  diceDisplay: {
    borderRadius: 8,
    justifyContent: 'space-around',
    alignItems: 'center',
    flexDirection: 'column',
    padding: 4,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  rollingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
    fontWeight: 'bold',
  },
  tapText: {
    marginTop: 8,
    fontSize: 12,
    color: '#999',
  },
});

export default Dice;