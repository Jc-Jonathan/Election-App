import { useVoteStore } from '@/store/VoteStore';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

const Body = () => {
  const candidates = useVoteStore((state: any) => state.candidates);

  // Group candidates by position (like VotingScreen)
  const groupedCandidates = candidates.reduce((acc: any, candidate: any) => {
    if (!acc[candidate.position]) {
      acc[candidate.position] = [];
    }
    acc[candidate.position].push(candidate);
    return acc;
  }, {});

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      {Object.keys(groupedCandidates).map((position) => (
        <View key={position} style={{ marginBottom: 15 }}>
          <Text style={styles.positionHeader}>{position}</Text>

          {groupedCandidates[position].map((c: any) => (
            <View key={c._id} style={styles.card}>
              <Image source={{ uri: c.image }} style={styles.image} />
              <View style={styles.details}>
                <View>
                  <Text style={styles.name}>{c.name}</Text>
                  <Text style={styles.party}>{c.party}</Text>
                </View>
                <Text style={styles.count}>{c.votes}</Text>
              </View>
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
};

export default Body;

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  positionHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000', // Black
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff', // White
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 2,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000', // Black
  },
  party: {
    fontSize: 16,
    color: '#000000', // Black
  },
  count: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000', // Black
  },
});
