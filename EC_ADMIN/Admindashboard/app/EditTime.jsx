import { StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import React, { useState } from 'react';

const EditTime = () => {
  const [hours, setHours] = useState('');
  const [minutes, setMinutes] = useState('');
  const [seconds, setSeconds] = useState('');

  const saveTime = async () => {
    if (hours === '' || minutes === '' || seconds === '') {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      const response = await fetch('http://172.16.3.29:5001/settime', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hours: parseInt(hours),
          minutes: parseInt(minutes),
          seconds: parseInt(seconds)
        })
      });

      const data = await response.json();

      if (data.status === "Success") {
        Alert.alert("Success", "Time updated successfully");
      } else {
        Alert.alert("Error", data.data);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to update time");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Set Voting Time</Text>

      <TextInput
        style={styles.input}
        placeholder="Hours"
        keyboardType="numeric"
        value={hours}
        onChangeText={setHours}
      />
      <TextInput
        style={styles.input}
        placeholder="Minutes"
        keyboardType="numeric"
        value={minutes}
        onChangeText={setMinutes}
      />
      <TextInput
        style={styles.input}
        placeholder="Seconds"
        keyboardType="numeric"
        value={seconds}
        onChangeText={setSeconds}
      />

      <TouchableOpacity style={styles.button} onPress={saveTime}>
        <Text style={styles.buttonText}>Save Time</Text>
      </TouchableOpacity>
    </View>
  );
};

export default EditTime;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  header: { fontSize: 20, marginBottom: 20 },
  input: { width: '80%', height: 50, borderWidth: 1, borderColor: '#000', borderRadius: 10, paddingHorizontal: 10, marginBottom: 20 },
  button: { backgroundColor: 'black', padding: 15, borderRadius: 10 },
  buttonText: { color: 'white', fontSize: 16 }
});
