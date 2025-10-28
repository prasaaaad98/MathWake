import { Audio } from 'expo-av';

let sound = null;

export const playAlarmSound = async (soundFile = null) => {
  try {
    // Stop any currently playing sound
    if (sound) {
      await sound.unloadAsync();
    }

    // Configure audio mode for alarm playback
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      playsInSilentModeIOS: true,
    });

    if (soundFile) {
      // Load custom sound file
      const { sound: newSound } = await Audio.Sound.createAsync(soundFile);
      sound = newSound;
      await sound.setIsLoopingAsync(true);
      await sound.playAsync();
    } else {
      // For now, we'll just log that alarm should be playing
      // The notification sound will handle the actual audio
      console.log('Alarm triggered! (Audio handled by notification)');
    }
  } catch (error) {
    console.error('Error playing alarm sound:', error);
  }
};

export const stopAlarmSound = async () => {
  try {
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      sound = null;
    }
  } catch (error) {
    console.error('Error stopping alarm sound:', error);
  }
};

export const pauseAlarmSound = async () => {
  try {
    if (sound) {
      await sound.pauseAsync();
    }
  } catch (error) {
    console.error('Error pausing alarm sound:', error);
  }
};

export default {
  playAlarmSound,
  stopAlarmSound,
  pauseAlarmSound,
};
