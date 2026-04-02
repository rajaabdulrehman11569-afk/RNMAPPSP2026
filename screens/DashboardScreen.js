import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function DashboardScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
      
      {/* Header with Balance */}
      <LinearGradient colors={['#3A4DFF', '#1E2ABF']} style={styles.header}>
        <Text style={styles.balance}>Rs 55,000</Text>
        <Text style={styles.subText}>Current Balance</Text>
      </LinearGradient>

      {/* Action Buttons */}
      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="add" size={24} color="#fff" />
          <Text style={styles.actionText}>Add Income</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Icon name="remove" size={24} color="#fff" />
          <Text style={styles.actionText}>Add Expense</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="list" size={24} color="#fff" />
          <Text style={styles.actionText}>Income List</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Icon name="list-alt" size={24} color="#fff" />
          <Text style={styles.actionText}>Expense List</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="show-chart" size={24} color="#fff" />
          <Text style={styles.actionText}>View Reports</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Icon name="person" size={24} color="#fff" />
          <Text style={styles.actionText}>Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Info Cards */}
      <View style={styles.cards}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Income</Text>
          <Text style={styles.cardAmount}>Rs 75,000</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Expenses</Text>
          <Text style={styles.cardAmount}>Rs 20,000</Text>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },

  header: {
    padding: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30
  },
  balance: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  subText: { color: '#fff', fontSize: 16, marginTop: 5 },

  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginHorizontal: 10
  },
  actionButton: {
    backgroundColor: '#5A35F0',
    flex: 0.48,
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center'
  },
  actionText: { color: '#fff', marginTop: 5, fontWeight: 'bold', textAlign: 'center' },

  cards: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 30,
    marginHorizontal: 10,
    marginBottom: 30
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    width: '45%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5
  },
  cardTitle: { fontSize: 16, color: '#555' },
  cardAmount: { fontSize: 20, fontWeight: 'bold', marginTop: 5 }
});