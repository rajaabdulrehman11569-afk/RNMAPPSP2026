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

export default function ExpensesListScreen({ navigation }) {

  const expenseData = [
    {
      id: 1,
      title: 'Medical',
      date: 'Feb 3, 2026 * 11:00 AM',
      amount: 200,
      icon: 'favorite'
    },
    {
      id: 2,
      title: 'Grocery',
      date: 'Feb 3, 2026 * 11:00 AM',
      amount: 450,
      icon: 'shopping-cart'
    },
    {
      id: 3,
      title: 'Gas Bill',
      date: 'Feb 3, 2026 * 11:00 AM',
      amount: 60,
      icon: 'local-fire-department'
    },
    {
      id: 4,
      title: 'Water Bill',
      date: 'Feb 3, 2026 * 11:00 AM',
      amount: 80,
      icon: 'water-drop'
    }
  ];

  const totalExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <LinearGradient colors={['#4A6CF7', '#3F51B5']} style={styles.header}>
        
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Expenses</Text>
        {/* <Text style={styles.subtitle}>
          {expenseData.length} total expenses
        </Text> */}
      </LinearGradient>

      {/* LIST */}
      <View style={styles.listContainer}>
        {expenseData.map((item) => (
          <View key={item.id} style={styles.card}>

            {/* ICON */}
            <Icon name={item.icon} size={28} color="#000" />

            {/* TEXT */}
            <View style={styles.textContainer}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>

            {/* AMOUNT */}
            <Text style={styles.amount}>
              -Rs {item.amount.toLocaleString()}
            </Text>

          </View>
        ))}

        {/* TOTAL */}
        <View style={styles.totalCard}>
          <Text style={styles.totalText}>Total Expenses</Text>
          <Text style={styles.totalAmount}>
            -Rs {totalExpense.toLocaleString()}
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

  date: {
    color: '#777',
    marginTop: 2
  },

  amount: {
    color: 'red',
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
    color: 'red',
    fontWeight: 'bold'
  }
});