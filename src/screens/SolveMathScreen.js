import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  SafeAreaView,
} from 'react-native';
import MathInput from '../components/MathInput';
import { generateMathProblem, validateAnswer } from '../logic/mathGenerator';
import { playAlarmSound, stopAlarmSound, pauseAlarmSound } from '../logic/audioManager';

const SolveMathScreen = ({ route, navigation }) => {
  const { difficulty = 'medium' } = route.params || {};
  const [problem, setProblem] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    // Generate initial problem
    setProblem(generateMathProblem(difficulty));
    setAttempts(0);

    // Play alarm sound when screen loads
    playAlarmSound();

    // Cleanup on unmount
    return () => {
      stopAlarmSound();
    };
  }, [difficulty]);

  const handleSubmit = (userAnswer) => {
    if (!problem) return;

    const correct = validateAnswer(problem, userAnswer);
    setIsCorrect(correct);
    setAttempts(attempts + 1);

    if (correct) {
      pauseAlarmSound();
      Alert.alert(
        'Correct! ✅',
        'Great job! The alarm has been stopped.',
        [
          {
            text: 'OK',
            onPress: () => {
              stopAlarmSound();
              navigation.navigate('AlarmList');
            },
          },
        ]
      );
    } else {
      Alert.alert(
        'Wrong Answer ❌',
        `Try again! Attempts: ${attempts + 1}`,
        [{ text: 'Try Again' }]
      );
      setIsCorrect(null);
    }
  };

  const handleSolve = () => {
    if (!problem) return;

    pauseAlarmSound();
    Alert.alert(
      'Solution',
      `The answer is: ${problem.answer}`,
      [
        {
          text: 'OK',
          onPress: () => {
            stopAlarmSound();
            navigation.navigate('AlarmList');
          },
        },
      ]
    );
  };

  if (!problem) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loadingText}>Loading problem...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Math Alarm! 🎯</Text>
        <Text style={styles.subtitle}>Solve this to stop the alarm</Text>

        <View style={styles.problemContainer}>
          <Text style={styles.problemText}>{problem.question}</Text>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>Difficulty: {difficulty.toUpperCase()}</Text>
          <Text style={styles.infoText}>Attempts: {attempts}</Text>
        </View>

        <MathInput onSubmit={handleSubmit} onSolve={handleSolve} />

        {isCorrect !== null && (
          <View style={styles.feedbackContainer}>
            <Text style={isCorrect ? styles.correctText : styles.incorrectText}>
              {isCorrect ? '✓ Correct!' : '✗ Wrong, try again!'}
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFE5E5',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#333',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FF3B30',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    color: '#333',
    marginBottom: 40,
    textAlign: 'center',
  },
  problemContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 40,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  problemText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#007AFF',
    textAlign: 'center',
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
  },
  infoText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  feedbackContainer: {
    marginTop: 20,
  },
  correctText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#34C759',
  },
  incorrectText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF3B30',
  },
});

export default SolveMathScreen;
