import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Head: React.FC = () => {
  const navigation = useRouter();
  const [initialTime, setInitialTime] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(0);

  const votingnotification = () => {
    Alert.alert("Warning!!", "Closed!!, Voting Time is Over", [
      { text: 'OK', onPress: () => console.log("Alert closed") }
    ]);
  };

  useEffect(() => {
    const fetchTime = async () => {
      try {
        const response = await fetch('http://172.16.3.29:5001/gettime');
        const data = await response.json();

        if (data.status === "Success") {
          const serverTime = data.data.time;

          setInitialTime(serverTime);
          setTimeLeft(serverTime);

          await AsyncStorage.setItem('timeLeft', String(serverTime));
          await AsyncStorage.setItem('timestamp', String(Date.now()));
        }
      } catch (error) {
        console.log('Failed to fetch time', error);
      }
    };

    fetchTime();
  }, []);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prevTime => {
          const newTime = prevTime - 1;
          AsyncStorage.setItem('timeLeft', String(newTime));
          AsyncStorage.setItem('timestamp', String(Date.now()));
          return newTime;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [timeLeft]);

  

  const formatTime = (seconds: number) => {
  if (seconds >= 86400) { // More than or equal to one day
    const days = Math.floor(seconds / 86400);
    return `${days} day${days > 1 ? 's' : ''} left`;
  } else {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
};


  if (initialTime === null) {
    return (
      <View style={styles.container}>
        <Text>Loading Timer...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.textcontainer}>
        <Text style={styles.headerText}>Your Vote is Your Voice!!!</Text>
      </View>
      <View style={styles.timecontainer}>
        <Text style={styles.label}>Time Left</Text>
        <TouchableOpacity style={styles.timedisplay}>
          <Text style={styles.timeText}>{formatTime(timeLeft)}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.Buttoncontainer}>
        <TouchableOpacity
          style={[styles.buttonedit, timeLeft === 0 && styles.disabledButton]}
          onPress={() => {
            if (timeLeft === 0) {
              votingnotification();
            } else {
              navigation.push('/Votingscreen');
            }
          }}
        >
          <Text style={[{ fontSize: 20, fontWeight: 'bold' }, timeLeft === 0 ? styles.redText : { color: 'white' }]}>
            {timeLeft === 0 ? 'Closed' : 'Vote'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Head;

// Keep your styles the same


const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
  },
  textcontainer: {
    marginTop: 25,
    height: 50,
    width: '80%',
    alignItems: 'center',
    borderRadius: 10,
    shadowColor: 'black',
    shadowOpacity: 0.1,
    shadowOffset: { width: 5, height: 5 },
    shadowRadius: 5,
    elevation: 5,
  },
  headerText: {
    color: 'black',
    marginTop: 12,
    fontSize: 20,
    fontWeight: 'bold',
  },
  timecontainer: {
    marginTop: 20,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: 8.5,
    paddingLeft: 20,
    height: 70,
    borderRadius: 10,
    shadowColor: 'black',
    shadowOpacity: 0.5,
    shadowOffset: { width: 5, height: 5 },
    shadowRadius: 5,
    elevation: 5,
  },
  label: {
    color: 'blsck',
    fontSize: 20,
    fontWeight: 'bold',
  },
  timedisplay: {
    padding: 10,
    marginTop: 3,
    alignItems: 'center',
    height: 50,
    width: '50%',
    borderRadius: 5,
  },
  timeText: {
    color: 'red',
    fontSize: 25,
    fontWeight: 'bold',
  },
  redText: {
    color: 'red',
  },
  Buttoncontainer: {
    height: '20%',
    width: 150,
    gap:10,
    alignItems: 'center',
    marginTop: 4,
    position: 'relative',
    right: -100,
    bottom: -15,
  },
  buttonedit: {
    backgroundColor: 'black',
    alignItems: 'center',
    borderRadius: 15,
    height: '100%',
    width: '100%',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  disabledButton: {
    backgroundColor: 'black',
  },
  restartButton: {
    backgroundColor: 'blue',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  }
});
