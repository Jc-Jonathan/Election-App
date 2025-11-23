import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';

const EditCandidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCandidateId, setEditingCandidateId] = useState(null);
  const [editedCandidate, setEditedCandidate] = useState({});

  const fetchCandidates = async () => {
    try {
      const response = await fetch('http://172.16.3.29:5001/getcandidates');
      const data = await response.json();
      if (data.status === 'Success') {
        setCandidates(data.data);
      } else {
        alert('Failed to fetch candidates');
      }
    } catch (error) {
      alert('Error fetching candidates');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const handleEdit = (candidate) => {
    setEditingCandidateId(candidate._id);
    setEditedCandidate({ ...candidate });
  };

  const handleSave = async () => {
    try {
      const response = await fetch(`http://172.16.3.29:5001/updatecandidate/${editingCandidateId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editedCandidate),
      });
      const data = await response.json();

      if (data.status === 'Success') {
        Alert.alert('Success', 'Candidate updated successfully');
        fetchCandidates();
        setEditingCandidateId(null);
      } else {
        Alert.alert('Error', 'Failed to update candidate');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://172.16.3.29:5001/deletecandidate/${id}`, { method: 'DELETE' });
      Alert.alert('Success', 'Candidate deleted successfully');
      fetchCandidates();
    } catch (error) {
      Alert.alert('Error', 'Failed to delete candidate');
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Image source={{ uri: item.image }} style={styles.image} />
      {editingCandidateId === item._id ? (
        <>
          <TextInput
            style={styles.input}
            value={editedCandidate.name}
            onChangeText={(text) => setEditedCandidate({ ...editedCandidate, name: text })}
          />
          <TextInput
            style={styles.input}
            value={editedCandidate.position}
            onChangeText={(text) => setEditedCandidate({ ...editedCandidate, position: text })}
          />
          <TextInput
            style={styles.input}
            value={editedCandidate.state}
            onChangeText={(text) => setEditedCandidate({ ...editedCandidate, state: text })}
          />
          <TextInput
            style={styles.input}
            value={editedCandidate.party}
            onChangeText={(text) => setEditedCandidate({ ...editedCandidate, party: text })}
          />
          <TouchableOpacity onPress={handleSave} style={styles.actionButton}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.cell}>{item.name}</Text>
          <Text style={styles.cell}>{item.position}</Text>
          <Text style={styles.cell}>{item.state}</Text>
          <Text style={styles.cell}>{item.party}</Text>

          <TouchableOpacity onPress={() => handleEdit(item)} style={styles.actionButton}>
            <Text style={styles.buttonText}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => handleDelete(item._id)} style={[styles.actionButton, { backgroundColor: 'red' }]}>
            <Text style={styles.buttonText}>Delete</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Candidates List</Text>

      <View style={styles.headerRow}>
        <Text style={styles.headerCell}>Image</Text>
        <Text style={styles.headerCell}>Name</Text>
        <Text style={styles.headerCell}>Position</Text>
        <Text style={styles.headerCell}>State</Text>
        <Text style={styles.headerCell}>Party</Text>
        <Text style={styles.headerCell}>Actions</Text>
      </View>

      <FlatList
        data={candidates}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default EditCandidates;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  headerRow: { flexDirection: 'row', borderBottomWidth: 2, borderBottomColor: '#000', paddingBottom: 8, marginBottom: 8 },
  headerCell: { flex: 1, fontWeight: 'bold', color: '#000' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#ccc' },
  cell: { flex: 1, color: '#000' },
  image: { width: 40, height: 40, borderRadius: 20, marginRight: 8 },
  actionButton: { backgroundColor: '#000', padding: 8, borderRadius: 5, marginLeft: 5 },
  buttonText: { color: '#fff' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', padding: 4, marginHorizontal: 2, color: '#000' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
