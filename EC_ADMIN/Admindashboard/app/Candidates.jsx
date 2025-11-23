import { StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView, Alert } from 'react-native';
import React, { useState } from 'react';

const Candidates = () => {
  const [position, setPosition] = useState('');
  const [state, setState] = useState('');
  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [party, setParty] = useState('');

  const handleSubmit = async () => {
    if (!position || !state || !name || !image || !party) {
      Alert.alert('Missing Information', 'Please fill all the fields.');
      return;
    }

    try {
      const response = await fetch('http://172.16.3.29:5001/addcandidate', { // 👈 Replace YOUR-IP
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          position,
          state,
          name,
          image,
          party,
        }),
      });

      const data = await response.json();

      if (data.status === 'Success') {
        Alert.alert('Candidate Added Successfully');

        // Clear form
        setPosition('');
        setState('');
        setName('');
        setImage('');
        setParty('');
      } else {
        Alert.alert('Error', 'Failed to add candidate.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Add Candidate</Text>

      <TextInput
        style={styles.input}
        placeholder="Candidate Position"
        value={position}
        onChangeText={setPosition}
      />

      <TextInput
        style={styles.input}
        placeholder="State"
        value={state}
        onChangeText={setState}
      />

      <TextInput
        style={styles.input}
        placeholder="Candidate Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Image URL"
        value={image}
        onChangeText={setImage}
      />

      <TextInput
        style={styles.input}
        placeholder="Party Name"
        value={party}
        onChangeText={setParty}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Add Candidate</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default Candidates;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#008000',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
