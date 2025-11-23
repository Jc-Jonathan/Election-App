import axios from 'axios';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const Bodys: React.FC = () => {
  const navigation = useRouter();
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Missing Info', 'Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://172.16.3.29:5001/signin', { email, password });

      if (response.data.status === 'Success') {
        Alert.alert('Login Successful', 'Welcome!');
        navigation.push('/Home'); // 🚨 Replace this with your actual home screen route
      } else {
        Alert.alert('Login Failed', response.data.data);
      }
    } catch (error) {
      console.log(error);
      Alert.alert('Login Failed', 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput
        style={styles.input}
        value={email}
        placeholder="Email"
        autoCapitalize="none"
        onChangeText={(text) => setEmail(text)}
      />
      <TextInput
        style={styles.input}
        value={password}
        placeholder="Password"
        secureTextEntry={true}
        onChangeText={(text) => setPassword(text)}
      />

      {loading ? (
        <ActivityIndicator size="large" color="#008000" />
      ) : (
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      )}

      <View style={styles.signuptextcontainer}>
        <Text>Don't have an account?</Text>
        <TouchableOpacity onPress={() => navigation.push('/SignUpScreen')}>
          <Text style={styles.signupLink}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Bodys;

const styles = StyleSheet.create({
  container: {
    marginTop: 5,
    width: '90%',
    height: '95%',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    width: '80%',
    height: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#008000',
    marginBottom: 10,
    fontSize: 16,
  },
  button: {
    width: '80%',
    backgroundColor: '#008000',
    padding: 10,
    marginTop: 10,
    alignItems: 'center',
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  signuptextcontainer: {
    marginTop: 15,
    flexDirection: 'row',
    fontSize: 14,
  },
  signupLink: {
    color: '#008000',
    fontWeight: 'bold',
    marginLeft: 5,
  },
});
