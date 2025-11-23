import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';
import {useRouter} from 'expo-router';

const Home = () => {
  const navigation = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Dashboard</Text>
      <ScrollView contentContainerStyle={styles.buttonContainer}>
        <CustomButton title="Candidates" onPress={() => navigation.push('/Candidates')} />
        <CustomButton title="Edit Candidates" onPress={() => navigation.push('/EditCandidates')} />
        <CustomButton title="Edit Voting Time" onPress={() => navigation.push('/EditTime')} />
        <CustomButton title="Voters Roll" onPress={() => navigation.push('/VotersRoll')} />
        <CustomButton title="Edit Voters Roll" onPress={() => navigation.push('/EditVotersRoll')} />
        <CustomButton title="Manage Signup" onPress={() => navigation.push('/ManageSignUp')} />
      </ScrollView>
    </View>
  );
};

const CustomButton = ({ title, onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.buttonText}>{title}</Text>
  </TouchableOpacity>
);

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    marginVertical: 30,
    color: 'black',
    textAlign:'center'
  },
  buttonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginVertical: 10,
    width: 250,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
