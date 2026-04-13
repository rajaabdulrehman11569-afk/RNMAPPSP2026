import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const screenHeight = Dimensions.get('window').height;

export default function Dashboard({ navigation }) {
  return (
    <View style={styles.container}>

      {/* 🔥 HEADER */}
      <View style={styles.header}>
        
        <Text style={styles.welcomeText}>
          Welcome{'\n'}
        </Text>

        <View style={styles.balanceContainer}>
          <Text style={styles.balanceLabel}>Remaining balance</Text>
          <Text style={styles.balanceAmount}>Rs 55,000</Text>
          <Text style={styles.balanceMonth}>for January 2026</Text>
        </View>

        <View style={styles.row}>
          {miniCard("Monthly income", "Rs 75,000", "trending-up", "green")}
          {miniCard("Monthly expense", "Rs 20,000", "trending-down", "red")}
        </View>

      </View>

      {/* 🔥 BODY */}
      <ScrollView style={styles.body}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <View style={styles.grid}>

          {actionCard("Add income", "add", () => navigation.navigate('AddIncome'))}
          {actionCard("Add expense", "add", () => navigation.navigate('AddExpense'))}
          {actionCard("Income List", "trending-up", () => navigation.navigate('IncomeList'))}
          {actionCard("Expense List", "trending-down", () => navigation.navigate('ExpenseList'))}
          {actionCard("Add Family", "people", () => navigation.navigate('AddFamilyMember'))}
          {actionCard("View Reports", "description", () =>
            navigation.navigate('Reports')
          )}

        </View>

      </ScrollView>

    </View>
  );
}

/* 🔥 COMPONENTS */

const miniCard = (title, amount, icon, color) => (
  <View style={styles.miniCard}>
    <View style={[
      styles.iconCircle,
      { backgroundColor: color === 'green' ? '#d4f8d4' : '#ffd6d6' }
    ]}>
      <Icon name={icon} size={14} color="#000" />
    </View>
    <Text style={styles.miniTitle}>{title}</Text>
    <Text style={styles.miniAmount}>{amount}</Text>
  </View>
);

const actionCard = (title, icon, onPress) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    <Icon name={icon} size={26} color="#000" />
    <Text style={styles.cardText}>{title}</Text>
  </TouchableOpacity>
);

/* 🔥 STYLES */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  header: {
    height: screenHeight * 0.38,
    backgroundColor: '#3D79FD',
    padding: 25,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    justifyContent: 'space-between'
  },

  welcomeText: {
    color: '#fff',
    fontSize: 18
  },

  balanceContainer: {
    alignItems: 'center'
  },

  balanceLabel: {
    color: '#ddd',
    fontSize: 13
  },

  balanceAmount: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold'
  },

  balanceMonth: {
    color: '#ddd',
    fontSize: 11
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  miniCard: {
    width: 140,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 10,
    elevation: 3
  },

  iconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center'
  },

  miniTitle: {
    fontSize: 10,
    color: '#777',
    marginTop: 5
  },

  miniAmount: {
    fontSize: 12,
    fontWeight: 'bold'
  },

  body: {
    flex: 1,
    padding: 20
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10
  },

  card: {
    width: '48%',
    height: 100,
    backgroundColor: '#fff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2
  },

  cardText: {
    marginTop: 5,
    fontSize: 12,
    fontWeight: 'bold'
  }
});