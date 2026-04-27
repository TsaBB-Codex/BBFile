import { Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '@/contexts/AuthContext';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';

export default function DocumentsScreen() {
  const { user, role, signOut } = useAuth();

  // Mock data
  const documents = [
    { id: '1', name: 'Passport.pdf', type: 'passport' },
    { id: '2', name: 'Visa.pdf', type: 'visa' },
    { id: '3', name: 'Ticket.pdf', type: 'ticket' },
  ];

  const clients = [
    { id: '1', name: 'Client A' },
    { id: '2', name: 'Client B' },
  ];

  const renderDocument = ({ item }: { item: { id: string; name: string; type: string } }) => (
    <TouchableOpacity style={styles.documentItem}>
      <Text>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderClient = ({ item }: { item: { id: string; name: string } }) => (
    <TouchableOpacity style={styles.clientItem}>
      <Text>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Welcome, {user?.email}</ThemedText>
      <ThemedText>Role: {role}</ThemedText>

      {role === 'client' ? (
        <>
          <ThemedText type="subtitle">Your Documents</ThemedText>
          <FlatList
            data={documents}
            renderItem={renderDocument}
            keyExtractor={(item) => item.id}
          />
        </>
      ) : (
        <>
          <ThemedText type="subtitle">Clients</ThemedText>
          <FlatList
            data={clients}
            renderItem={renderClient}
            keyExtractor={(item) => item.id}
          />
        </>
      )}

      <TouchableOpacity style={styles.logoutButton} onPress={signOut}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  documentItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  clientItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  logoutButton: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#FF3B30',
    borderRadius: 5,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
  },
});
