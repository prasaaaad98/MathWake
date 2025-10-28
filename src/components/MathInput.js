import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

const MathInput = ({ onSubmit, onSolve }) => {
  const [answer, setAnswer] = useState('');

  const handleSubmit = () => {
    if (answer.trim() !== '') {
      onSubmit(answer);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enter your answer:</Text>
      <TextInput
        style={styles.input}
        value={answer}
        onChangeText={setAnswer}
        placeholder="Type your answer..."
        keyboardType="numeric"
        autoFocus
      />
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.checkButton]}
          onPress={handleSubmit}
        >
          <Text style={styles.buttonText}>Check Answer</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.solveButton]}
          onPress={onSolve}
        >
          <Text style={styles.buttonText}>Solve</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
    textAlign: 'center',
  },
  input: {
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 8,
    padding: 15,
    fontSize: 24,
    textAlign: 'center',
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 10,
  },
  button: {
    padding: 15,
    borderRadius: 8,
    minWidth: 120,
    alignItems: 'center',
  },
  checkButton: {
    backgroundColor: '#34C759',
  },
  solveButton: {
    backgroundColor: '#FF9500',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default MathInput;
