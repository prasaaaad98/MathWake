import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { scheduleAlarm, requestPermissions } from '../logic/alarmScheduler';
import TimePicker from '../components/TimePicker';

const SetAlarmScreen = ({ navigation }) => {
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [difficulty, setDifficulty] = useState('medium');

  const handleSetAlarm = async () => {
    // Request permissions
    const hasPermission = await requestPermissions();
    if (!hasPermission) {
      return;
    }

    // Create alarm object
    const alarm = {
      id: Date.now().toString(),
      time: selectedTime.toISOString(),
      difficulty,
      sound: true,
      repeat: false,
    };

    try {
      await scheduleAlarm(alarm);
      Alert.alert(
        'Alarm Set!',
        `Math alarm set for ${selectedTime.toLocaleTimeString()}`,
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to set alarm. Please try again.');
      console.error(error);
    }
  };

  const difficulties = [
    { key: 'easy', label: 'Easy', description: 'Addition & Subtraction' },
    { key: 'medium', label: 'Medium', description: 'Add, Subtract, Multiply' },
    { key: 'hard', label: 'Hard', description: 'All Operations' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Alarm Time</Text>
        <TimePicker
          value={selectedTime}
          onChange={setSelectedTime}
          label="Select Time"
        />

        <Text style={styles.sectionTitle}>Difficulty Level</Text>
        <View style={styles.difficultyContainer}>
          {difficulties.map((diff) => (
            <TouchableOpacity
              key={diff.key}
              style={[
                styles.difficultyCard,
                difficulty === diff.key && styles.difficultyCardSelected,
              ]}
              onPress={() => setDifficulty(diff.key)}
            >
              <Text
                style={[
                  styles.difficultyLabel,
                  difficulty === diff.key && styles.difficultyLabelSelected,
                ]}
              >
                {diff.label}
              </Text>
              <Text
                style={[
                  styles.difficultyDescription,
                  difficulty === diff.key && styles.difficultyDescriptionSelected,
                ]}
              >
                {diff.description}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.setAlarmButton}
          onPress={handleSetAlarm}
        >
          <Text style={styles.setAlarmButtonText}>Set Math Alarm</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    marginTop: 20,
    marginBottom: 15,
  },
  difficultyContainer: {
    gap: 10,
  },
  difficultyCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    borderWidth: 2,
    borderColor: '#E5E5EA',
  },
  difficultyCardSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#F0F8FF',
  },
  difficultyLabel: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  difficultyLabelSelected: {
    color: '#007AFF',
  },
  difficultyDescription: {
    fontSize: 14,
    color: '#8E8E93',
  },
  difficultyDescriptionSelected: {
    color: '#007AFF',
  },
  setAlarmButton: {
    backgroundColor: '#34C759',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 20,
  },
  setAlarmButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default SetAlarmScreen;
