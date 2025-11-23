import { useVoteStore } from '@/store/VoteStore';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const VotingScreen = () => {
  const router = useRouter();
  const vote = useVoteStore((state: any) => state.vote);
  const setCandidatesGlobal = useVoteStore((state: any) => state.setCandidates);

  const [candidates, setCandidates] = useState([]);
  const [selected, setSelected] = useState<{ [position: string]: string }>({});

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const response = await fetch('http://172.16.3.29:5001/getcandidates');
        const data = await response.json();

        if (data.status === 'Success') {
          const candidatesWithVotes = data.data.map((c: any) => ({ ...c, votes: 0 }));
          setCandidates(candidatesWithVotes);
          setCandidatesGlobal(candidatesWithVotes);
        } else {
          Alert.alert('Error', 'Failed to load candidates');
        }
      } catch (error) {
        Alert.alert('Error', 'Something went wrong while fetching candidates');
      }
    };

    fetchCandidates();
  }, []);

  const handleVote = () => {
  if (Object.keys(selected).length === 0) {
    Alert.alert('Select at least one candidate');
    return;
  }

  Object.values(selected).forEach((candidateId) => {
    vote(candidateId); // vote per candidate ID
  });

  router.replace('/Home');
};

  const groupedCandidates = candidates.reduce((acc: any, candidate: any) => {
    if (!acc[candidate.position]) {
      acc[candidate.position] = [];
    }
    acc[candidate.position].push(candidate);
    return acc;
  }, {});

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Vote for your Candidate</Text>

      <ScrollView style={styles.scrollView} contentContainerStyle={{ paddingBottom: 20 }}>
        {Object.keys(groupedCandidates).map((position) => (
          <View key={position} style={{ marginBottom: 10 }}>
            <Text style={styles.positionHeader}>{position}</Text>

            {groupedCandidates[position].map((c: any) => (
              <TouchableOpacity
                key={c._id}
                style={styles.row}
                onPress={() => setSelected({ ...selected, [position]: c._id })}
                activeOpacity={0.8}
              >
                <Image source={{ uri: c.image }} style={styles.image} />
                <View style={{ flex: 1, marginLeft: 15, flexDirection: 'column', gap: 10 }}>
                  <Text style={styles.name}>{c.name}</Text>
                  <Text style={styles.details}>{c.party}</Text>
                </View>
                <View style={styles.radioOuter}>
                  {selected[position] === c._id && <View style={styles.radioInner} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.submit} onPress={handleVote}>
        <Text style={styles.submitText}>Submit Vote</Text>
      </TouchableOpacity>
    </View>
  );
};

export default VotingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
    alignItems: 'center',
  },
  header: {
    color: '#000000',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 25,
  },
  positionHeader: {
    color: '#000000',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textTransform: 'uppercase',
    textAlign: 'left',
  },
  scrollView: {
    width: '100%',
    marginBottom: 10,
    marginTop: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginVertical: 8,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  name: {
    fontSize: 18,
    color: '#000000',
    fontWeight: 'bold',
  },
  details: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#000000',
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#000000',
  },
  submit: {
    backgroundColor: '#000000',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginBottom: 50,
  },
  submitText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});
