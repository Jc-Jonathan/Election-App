import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import React, { useState, useRef } from 'react';
import { useRouter } from 'expo-router';
const OtpScreen:React.FC = () => {
  const navigation = useRouter();

  const [otp, setOtp] = useState<string[]>(['', '', '', '']);
  const inputRefs = [useRef<TextInput>(null), useRef<TextInput>(null), useRef<TextInput>(null), useRef<TextInput>(null)];

  const handleChange = (text: string, index: number) => {
    if (text.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    
    if (text && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.otpContainer}>
        <Text style={styles.title}>Enter OTP</Text>
        <View style={styles.otpInputContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={inputRefs[index]}
              style={styles.otpInput}
              keyboardType="numeric"
              maxLength={1}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
            />
          ))}
        </View>
        <Text style={styles.resendText}>RESEND OTP</Text>
        <TouchableOpacity style={styles.proceedButton} onPress={()=>navigation.push('/MessageScreen')}>
          <Text style={styles.proceedText}>Proceed</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#024205',
    justifyContent: 'center',
    alignItems: 'center',
  },
  otpContainer: {
    backgroundColor: 'white',
    width: '90%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  otpInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 15,
  },
  otpInput: {
    width: 50,
    height: 50,
    borderWidth: 2,
    borderColor: '#008000',
    textAlign: 'center',
    fontSize: 20,
    borderRadius: 10,
  },
  resendText: {
    color: 'gray',
    marginBottom: 20,
  },
  proceedButton: {
    backgroundColor: '#008000',
    padding: 15,
    width: '80%',
    borderRadius: 10,
    alignItems: 'center',
  },
  proceedText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
