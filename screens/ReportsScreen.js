import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions
} from 'react-native';
import { BarChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

export default function ReportsScreen() {

  const [mode, setMode] = useState('Monthly');

  // 🔥 Updated full 12 months data
  const yearlyData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
             'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        data: [20000, 45000, 30000, 50000, 40000, 60000,
               35000, 42000, 38000, 47000, 52000, 61000]
      }
    ]
  };

  const expenses = [
    { name: 'Grocery', amount: 12000, color: '#4CAF50' },
    { name: 'Bills', amount: 8500, color: '#3F51B5' },
    { name: 'Rent', amount: 20000, color: '#F44336' },
    { name: 'Medical', amount: 2000, color: '#9C27B0' },
    { name: 'Others', amount: 8500, color: '#2196F3' }
  ];

  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const totalIncome = 85000;

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Reports</Text>

        {/* TOGGLE */}
        <View style={styles.toggle}>
          <TouchableOpacity
            style={[styles.toggleBtn, mode === 'Monthly' && styles.activeToggle]}
            onPress={() => setMode('Monthly')}
          >
            <Text style={mode === 'Monthly' ? styles.activeText : styles.inactiveText}>
              Monthly
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.toggleBtn, mode === 'Yearly' && styles.activeToggle]}
            onPress={() => setMode('Yearly')}
          >
            <Text style={mode === 'Yearly' ? styles.activeText : styles.inactiveText}>
              Yearly
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.month}>March 2026 ▼</Text>
      </View>

      {/* SUMMARY */}
      <View style={styles.summaryRow}>
        <View style={[styles.summaryBox, { backgroundColor: '#4CAF50' }]}>
          <Text style={styles.summaryText}>Total Income</Text>
          <Text style={styles.summaryAmount}>Rs {totalIncome}</Text>
        </View>

        <View style={[styles.summaryBox, { backgroundColor: '#F44336' }]}>
          <Text style={styles.summaryText}>Total Expense</Text>
          <Text style={styles.summaryAmount}>Rs {totalExpense}</Text>
        </View>
      </View>

      {/* YEARLY GRAPH */}
      {mode === 'Yearly' && (
        <View style={styles.chartContainer}>
          <Text style={styles.sectionTitle}>Yearly Overview</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <BarChart
              data={yearlyData}
              width={screenWidth * 1.8}   // 🔥 FIX: full months visible
              height={220}
              yAxisLabel="Rs "
              chartConfig={{
                backgroundColor: '#fff',
                backgroundGradientFrom: '#fff',
                backgroundGradientTo: '#fff',
                decimalPlaces: 0,
                barPercentage: 0.5, // spacing fix
                color: (opacity = 1) => `rgba(90, 53, 240, ${opacity})`,
                labelColor: () => '#000',
                propsForLabels: {
                  fontSize: 10 // prevent overlap
                }
              }}
              style={{ borderRadius: 15 }}
            />
          </ScrollView>
        </View>
      )}

      {/* BREAKDOWN */}
      <Text style={styles.sectionTitle}>Expense Breakdown</Text>

      {expenses.map((item, index) => {
        const percentage = ((item.amount / totalExpense) * 100).toFixed(0);

        return (
          <View key={index} style={styles.item}>
            <View style={styles.row}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.value}>
                Rs {item.amount}   {percentage}%
              </Text>
            </View>

            <View style={styles.barBg}>
              <View
                style={[
                  styles.barFill,
                  {
                    width: `${percentage}%`,
                    backgroundColor: item.color
                  }
                ]}
              />
            </View>
          </View>
        );
      })}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },

  header: { padding: 20 },

  title: {
    fontSize: 22,
    fontWeight: 'bold'
  },

  toggle: {
    flexDirection: 'row',
    backgroundColor: '#ddd',
    borderRadius: 20,
    marginTop: 15
  },

  toggleBtn: {
    flex: 1,
    padding: 10,
    alignItems: 'center',
    borderRadius: 20
  },

  activeToggle: {
    backgroundColor: '#5A35F0'
  },

  activeText: {
    color: '#fff',
    fontWeight: 'bold'
  },

  inactiveText: {
    color: '#000'
  },

  month: {
    marginTop: 15,
    fontWeight: 'bold'
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 10
  },

  summaryBox: {
    width: '48%',
    padding: 15,
    borderRadius: 15
  },

  summaryText: {
    color: '#fff'
  },

  summaryAmount: {
    color: '#fff',
    fontWeight: 'bold',
    marginTop: 5
  },

  sectionTitle: {
    margin: 10,
    fontSize: 16,
    fontWeight: 'bold'
  },

  item: {
    marginHorizontal: 10,
    marginVertical: 5
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  name: {
    fontWeight: 'bold'
  },

  value: {
    color: '#555'
  },

  barBg: {
    height: 6,
    backgroundColor: '#ddd',
    borderRadius: 5,
    marginTop: 5
  },

  barFill: {
    height: 6,
    borderRadius: 5
  },

  chartContainer: {
    margin: 10,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 15,
    elevation: 3
  }
});