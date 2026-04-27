import React from 'react';
import { Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '@/contexts/AuthContext';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';

export default function AdminScreen() {
  const { role } = useAuth();

  // Mock data
  const allClients = [
    { id: '1', name: 'Client A', status: 'active' },
    { id: '2', name: 'Client B', status: 'inactive' },
    { id: '3', name: 'Client C', status: 'active' },
  ];

  const renderClient = ({ item }: { item: { id: string; name: string; status: string } }) => (
    <TouchableOpacity style={styles.clientItem}>
      <Text>{item.name} - {item.status}</Text>
    </TouchableOpacity>
  );

  if (role !== 'admin') {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Access Denied</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Admin Panel</ThemedText>
      <ThemedText type="subtitle">All Clients</ThemedText>
      <FlatList
        data={allClients}
        renderItem={renderClient}
        keyExtractor={(item) => item.id}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  clientItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
});