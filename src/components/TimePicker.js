import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, TextInput } from 'react-native';

const TimePicker = ({ value, onChange, label }) => {
  const [showModal, setShowModal] = React.useState(false);
  const [hours, setHours] = React.useState(value.getHours());
  const [minutes, setMinutes] = React.useState(value.getMinutes());
  const [isAM, setIsAM] = React.useState(value.getHours() < 12);

  React.useEffect(() => {
    setHours(value.getHours());
    setMinutes(value.getMinutes());
    setIsAM(value.getHours() < 12);
  }, [value]);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const handleConfirm = () => {
    let displayHour = parseInt(hours);
    if (!isAM && displayHour !== 12) {
      displayHour += 12;
    } else if (isAM && displayHour === 12) {
      displayHour = 0;
    }
    
    const newDate = new Date(value);
    newDate.setHours(displayHour, parseInt(minutes), 0, 0);
    
    if (onChange) {
      onChange(newDate);
    }
    setShowModal(false);
  };

  const formatHour = (hour) => {
    if (hour === 0) return '12';
    if (hour <= 12) return hour.toString();
    return (hour - 12).toString();
  };

  const displayHour = formatHour(parseInt(hours) || 12);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TouchableOpacity
        style={styles.button}
        onPress={() => setShowModal(true)}
      >
        <Text style={styles.buttonText}>{formatTime(value)}</Text>
      </TouchableOpacity>

      <Modal
        visible={showModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Time</Text>
            
            <View style={styles.timeContainer}>
              <View style={styles.timeSection}>
                <TextInput
                  style={styles.timeInput}
                  value={displayHour}
                  onChangeText={(text) => {
                    let num = parseInt(text) || 1;
                    if (num > 12) num = 12;
                    if (num < 1) num = 1;
                    setHours(num);
                  }}
                  keyboardType="numeric"
                  maxLength={2}
                />
                <Text style={styles.timeLabel}>Hour</Text>
              </View>

              <Text style={styles.timeSeparator}>:</Text>

              <View style={styles.timeSection}>
                <TextInput
                  style={styles.timeInput}
                  value={String(parseInt(minutes) || 0).padStart(2, '0')}
                  onChangeText={(text) => {
                    let num = parseInt(text) || 0;
                    if (num > 59) num = 59;
                    if (num < 0) num = 0;
                    setMinutes(num);
                  }}
                  keyboardType="numeric"
                  maxLength={2}
                />
                <Text style={styles.timeLabel}>Min</Text>
              </View>

              <View style={styles.ampmContainer}>
                <TouchableOpacity
                  style={[styles.ampmButton, isAM && styles.ampmButtonActive]}
                  onPress={() => setIsAM(true)}
                >
                  <Text style={[styles.ampmText, isAM && styles.ampmTextActive]}>AM</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.ampmButton, !isAM && styles.ampmButtonActive]}
                  onPress={() => setIsAM(false)}
                >
                  <Text style={[styles.ampmText, !isAM && styles.ampmTextActive]}>PM</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.confirmButton]}
                onPress={handleConfirm}
              >
                <Text style={styles.confirmButtonText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  timeSection: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  timeInput: {
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 8,
    padding: 10,
    fontSize: 36,
    fontWeight: 'bold',
    width: 80,
    textAlign: 'center',
  },
  timeLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  timeSeparator: {
    fontSize: 36,
    fontWeight: 'bold',
    marginHorizontal: 5,
  },
  ampmContainer: {
    marginLeft: 20,
  },
  ampmButton: {
    borderWidth: 2,
    borderColor: '#E5E5EA',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginVertical: 5,
  },
  ampmButtonActive: {
    borderColor: '#007AFF',
    backgroundColor: '#007AFF',
  },
  ampmText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  ampmTextActive: {
    color: '#fff',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  modalButton: {
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 8,
  },
  cancelButton: {
    backgroundColor: '#E5E5EA',
  },
  confirmButton: {
    backgroundColor: '#007AFF',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default TimePicker;
