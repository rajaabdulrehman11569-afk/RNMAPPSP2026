import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function DashboardScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <LinearGradient colors={['#3A4DFF', '#1E2ABF']} style={styles.header}>
        
        <View style={styles.headerTop}>
          <Text style={styles.welcome}>Welcome</Text>
          <Icon name="person" size={28} color="#fff" />
        </View>

        <View style={styles.balanceContainer}>
          <Text style={styles.balance}>Rs 55,000</Text>
          <Text style={styles.subText}>Current Balance</Text>
        </View>

        <View style={styles.summaryRow}>
          <View style={styles.summaryBox}>
            <Icon name="arrow-upward" size={20} style={styles.greenArrow}/>
            <Text style={styles.summaryText}>Monthly Income</Text>
            <Text style={styles.summaryAmount}>Rs 75,000</Text>
          </View>

          <View style={styles.summaryBox}>
            <Icon name="arrow-downward" size={20} style={styles.redArrow}/>
            <Text style={styles.summaryText}>Monthly Expense</Text>
            <Text style={styles.summaryAmount}>Rs 20,000</Text>
          </View>
        </View>
      </LinearGradient>

      {/* QUICK ACTIONS */}
      <Text style={styles.quickText}>Quick Actions</Text>

      {/* ROW 1 */}
      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={styles.whiteButton}
          onPress={() => navigation.navigate('AddIncome')}
        >
          <Icon name="add" size={22} color="#000" />
          <Text style={styles.blackText}>Add Income</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.whiteButton}
          onPress={() => navigation.navigate('AddExpense')}
        >
          <Icon name="remove" size={22} color="#000" />
          <Text style={styles.blackText}>Add Expense</Text>
        </TouchableOpacity>
      </View>

      {/* ROW 2 */}
      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={styles.whiteButton}
          onPress={() => navigation.navigate('IncomeList')}
        >
          <Icon name="list" size={22} color="#000" />
          <Text style={styles.blackText}>Income List</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.whiteButton}
          onPress={() => navigation.navigate('ExpenseList')}
        >
          <Icon name="list-alt" size={22} color="#000" />
          <Text style={styles.blackText}>Expense List</Text>
        </TouchableOpacity>
      </View>
      <View style={{ alignItems: 'center', marginTop: 25 }}>
  
  <TouchableOpacity
    style={styles.memberButton}
    onPress={() => navigation.navigate('AddFamilyMember')}
  >
    <Icon name="group-add" size={22} color="#fff" />
    <Text style={styles.memberText}>Add Family Member</Text>
  </TouchableOpacity>
</View>

      {/* VIEW REPORTS (FULL WIDTH CENTER) */}
      <View style={styles.fullButtonContainer}>
        <TouchableOpacity
          style={styles.fullButton}
          onPress={() => navigation.navigate('Reports')}
        >
          <Icon name="show-chart" size={22} color="#5A35F0" />
          <Text style={styles.fullButtonText}>View Reports</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },

  header: {
    padding: 20,
    paddingBottom: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30
  },

  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  welcome: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  },

  balanceContainer: {
    alignItems: 'center',
    marginTop: 20
  },

  balance: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold'
  },

  subText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 5
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25
  },

  summaryBox: {
    backgroundColor: '#ffffff20',
    padding: 15,
    borderRadius: 15,
    width: '48%',
    alignItems: 'center'
  },

  greenArrow: { color: 'green' },
  redArrow: { color: 'red' },

  summaryText: { color: '#fff', marginTop: 5 },
  summaryAmount: { color: '#fff', fontWeight: 'bold', marginTop: 5 },

  quickText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginLeft: 15
  },

  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10,
    marginTop: 15
  },

  whiteButton: {
    backgroundColor: '#fff',
    flex: 0.48,
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 3
  },

  blackText: {
    color: '#000',
    marginTop: 5,
    fontWeight: 'bold'
  },

  fullButtonContainer: {
    marginHorizontal: 10,
    marginTop: 30
  },

  fullButton: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    elevation: 3
  },

  fullButtonText: {
    color: '#5A35F0',
    marginLeft: 10,
    fontWeight: 'bold'
  },

  memberContainer: {
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 30
  },
  memberButton: {
  flexDirection: 'row',
  backgroundColor: '#5A35F0',
  paddingVertical: 15,
  paddingHorizontal: 30,
  borderRadius: 25,
  alignItems: 'center'
},

memberText: {
  color: '#fff',
  marginLeft: 10,
  fontWeight: 'bold'
}
});