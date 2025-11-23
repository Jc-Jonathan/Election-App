import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const Personalinfo:React.FC = () => {
  const navigation = useRouter();
  return (
    <View style={styles.container}>
      <View style={styles.infocontainer}>
        <Text style={styles.title}>Personal Information</Text>
        
        <TextInput style={styles.input} placeholder="ID Number" keyboardType="numeric" />
        <TextInput style={styles.input} placeholder="First Middle Surname" />
        
        <View style={styles.rowContainer}>
          <TextInput style={[styles.input, styles.dateInput]} placeholder="DD-MM-YY" keyboardType="numeric" />
          <Picker style={[styles.input, styles.picker]}>
            <Picker.Item label="Gender" value="" />
            <Picker.Item label="Male" value="male" />
            <Picker.Item label="Female" value="female" />
          </Picker>
        </View>
        
        <Picker style={styles.input}>
          <Picker.Item label="Select State" value="" />
          <Picker.Item label="Harare" value="Harare" />
          <Picker.Item label="Mashonaland" value="Mashonaland" />
          <Picker.Item label="Matebeleland" value="Matebeleland" />
        </Picker>
        
        <Picker style={styles.input}>
          <Picker.Item label="Select City" value="" />
          <Picker.Item label="Bindura" value="Bindura" />
          <Picker.Item label="Harare" value="Harare" />
          <Picker.Item label="Bulawayo" value="Bulawayo" />
        </Picker>
        
        <TouchableOpacity style={styles.button} onPress={()=>navigation.push('/OtpScreen')}>
          <Text style={styles.buttonText}>Proceed</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Personalinfo;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#024205',
    flex: 1,
    width: '100%',
  },
  infocontainer: {
    backgroundColor: 'white',
    width: '100%',
    position: 'absolute',
    bottom: 0,
    height: '80%',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateInput: {
    width: '48%',
  },
  picker: {
    width: '48%',
  },
  button: {
    backgroundColor: '#008000',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
