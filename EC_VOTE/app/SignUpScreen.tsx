import CountriesSelect from '@/components/SignUpscreen/ContriesSelect';
import axios from 'axios';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

const SignUpScreen = () => {
  const navigation = useRouter();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const [location, setLocation] = useState({
    countryCode: '',
    callingCode: '',
    countryName: '',
    stateName: '',
    cityName: '',
  });

  const showDatePicker = () => setDatePickerVisibility(true);
  const hideDatePicker = () => setDatePickerVisibility(false);

  const handleConfirm = (date: Date) => {
    setDob(date.toDateString());
    hideDatePicker();
  };

  const SignUp = async () => {
    if (
      !name ||
      !phone ||
      !dob ||
      !email ||
      !password ||
      !confirmPassword ||
      !location.countryName ||
      !location.stateName ||
      !location.cityName
    ) {
      Alert.alert('Missing Info', 'Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Password Mismatch', 'Password and Confirm Password must match.');
      return;
    }

    setLoading(true);
    try {
  const userData = {
    name,
    country: location.countryName,
    state: location.stateName,
    city: location.cityName,
    phone,
    dob,
    email,
    password,
  };

  const response = await axios.post('http://172.16.3.29:5001/register', userData);

  console.log(response.data);

  setTimeout(() => {
    Alert.alert('Success', 'Account created successfully!');
    navigation.push('/SignScreen');
  }, 1000);
} catch (error) {
  console.log(error);
  Alert.alert('Sign Up Failed', 'Please re-enter your details.');
} finally {
  setLoading(false);
}

  };

  return (
    <ScrollView contentContainerStyle={styles.Container}>
      <View style={styles.signupontainer}>
        <Text style={styles.title}>Register</Text>
        <View style={styles.othercontainer}>
          <TextInput
            style={styles.input}
            value={name}
            placeholder="Full Name"
            onChangeText={setName}
          />

          <View style={{ width: '89%', marginBottom: 10 }}>
            <CountriesSelect onCountryChange={setLocation} />
          </View>

          <TextInput
            style={styles.input}
            value={phone}
            placeholder={
              location.callingCode ? `Phone Number (+${location.callingCode})` : 'Phone Number'
            }
            keyboardType="phone-pad"
            onChangeText={setPhone}
          />

          <TouchableOpacity style={styles.input} onPress={showDatePicker}>
            <Text>{dob ? dob : 'Select Date of Birth'}</Text>
          </TouchableOpacity>

          <DateTimePickerModal
            isVisible={isDatePickerVisible}
            mode="date"
            onConfirm={handleConfirm}
            onCancel={hideDatePicker}
          />

          <TextInput
            style={styles.input}
            value={email}
            placeholder="Email"
            keyboardType="email-address"
            onChangeText={setEmail}
          />
          <Text style={styles.Hint}>Must contain @, lowercase and number</Text>

          <TextInput
            style={styles.input}
            value={password}
            placeholder="Password"
            secureTextEntry
            onChangeText={setPassword}
          />
          <Text style={styles.Hint}>Must contain uppercase, lowercase and number</Text>

          <TextInput
            style={styles.input}
            value={confirmPassword}
            placeholder="Confirm Password"
            secureTextEntry
            onChangeText={setConfirmPassword}
          />

          <TouchableOpacity style={styles.button} onPress={SignUp} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Sign Up</Text>}
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 45,
    marginBottom: 25,
  },
  signupontainer: { width: '100%', alignItems: 'center' },
  othercontainer: { width: '100%', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  input: {
    width: '80%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 10,
    justifyContent: 'center',
  },
  Hint: { width: '80%', marginBottom: 10, color: '#666', fontSize: 12 },
  button: {
    width: '80%',
    height: 50,
    backgroundColor: '#007bff',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});

export default SignUpScreen;
