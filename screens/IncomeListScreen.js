import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function IncomeListScreen({ navigation }) {

  const incomeData = [
    {
      id: 1,
      title: 'Freelance',
      person: 'Jane Doe',
      date: 'Feb 3, 2026 * 02:30 PM',
      amount: 1200,
      icon: 'code'
    },
    {
      id: 2,
      title: 'Salary',
      person: 'Jane Doe',
      date: 'Feb 1, 2026 * 09:00 AM',
      amount: 5000,
      icon: 'account-balance-wallet'
    }
  ];

  const totalIncome = incomeData.reduce((sum, item) => sum + item.amount, 0);

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <LinearGradient colors={['#5FBF65', '#4CAF50']} style={styles.header}>
        
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Income</Text>
        {/* <Text style={styles.subtitle}>
          {incomeData.length} total income records
        </Text> */}
      </LinearGradient>

      {/* LIST */}
      <View style={styles.listContainer}>
        {incomeData.map((item) => (
          <View key={item.id} style={styles.card}>

            {/* LEFT ICON */}
            <Icon name={item.icon} size={28} color="#000" />

            {/* TEXT */}
            <View style={styles.textContainer}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.person}>{item.person}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>

            {/* AMOUNT */}
            <Text style={styles.amount}>+Rs {item.amount.toLocaleString()}</Text>

          </View>
        ))}

        {/* TOTAL */}
        <View style={styles.totalCard}>
          <Text style={styles.totalText}>Total Income</Text>
          <Text style={styles.totalAmount}>
            +Rs {totalIncome.toLocaleString()}
          </Text>
        </View>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },

  header: {
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20
  },

  back: { color: '#fff', fontSize: 16 },

  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 10
  },

  subtitle: {
    color: '#fff',
    marginTop: 5,
    fontSize: 16
  },

  listContainer: {
    marginTop: 10
  },

  card: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3
  },

  textContainer: {
    flex: 1,
    marginLeft: 10
  },

  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000'
  },

  person: {
    color: '#555',
    marginTop: 2
  },

  date: {
    color: '#777',
    marginTop: 2
  },

  amount: {
    color: 'green',
    fontWeight: 'bold'
  },

  totalCard: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 3
  },

  totalText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555'
  },

  totalAmount: {
    color: 'green',
    fontWeight: 'bold'
  }
});