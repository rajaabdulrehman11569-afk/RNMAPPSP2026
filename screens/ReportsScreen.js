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
import DropDownPicker from 'react-native-dropdown-picker';

const screenWidth = Dimensions.get('window').width;

export default function ReportsScreen() {

  const [mode, setMode] = useState('Monthly');

  const [open, setOpen] = useState(false);
  const [monthValue, setMonthValue] = useState('March 2026');
  const [items, setItems] = useState([
    { label: 'January 2026', value: 'January 2026' },
    { label: 'February 2026', value: 'February 2026' },
    { label: 'March 2026', value: 'March 2026' },
    { label: 'April 2026', value: 'April 2026' },
    { label: 'May 2026', value: 'May 2026' },
    { label: 'June 2026', value: 'June 2026' },
    { label: 'July 2026', value: 'July 2026' },
    { label: 'August 2026', value: 'August 2026' },
    { label: 'September 2026', value: 'September 2026' },
    { label: 'October 2026', value: 'October 2026' },
    { label: 'November 2026', value: 'November 2026' },
    { label: 'December 2026', value: 'December 2026' },
  ]);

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
    <ScrollView style={styles.container} nestedScrollEnabled={true}>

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

        {/* DROPDOWN */}
        <View style={{ marginTop: 15, zIndex: 1000, elevation: 1000 }}>
          <DropDownPicker
            open={open}
            value={monthValue}
            items={items}
            setOpen={setOpen}
            setValue={setMonthValue}
            setItems={setItems}
            searchable={true}
            listMode="SCROLLVIEW"
            maxHeight={300}
            placeholder="Select Month"
            style={styles.dropdown}
            dropDownContainerStyle={styles.dropdownContainer}
          />
        </View>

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
              width={screenWidth * 1.8}
              height={220}
              yAxisLabel="Rs "
              chartConfig={{
                backgroundColor: '#fff',
                backgroundGradientFrom: '#fff',
                backgroundGradientTo: '#fff',
                decimalPlaces: 0,
                barPercentage: 0.5,
                color: (opacity = 1) => `rgba(90, 53, 240, ${opacity})`,
                labelColor: () => '#000',
                propsForLabels: { fontSize: 10 }
              }}
              style={{ borderRadius: 15 }}
            />
          </ScrollView>
        </View>
      )}

      {/* 🔥 BREAKDOWN ONLY IN MONTHLY */}
      {mode === 'Monthly' && (
        <>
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
        </>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },

  header: { padding: 20, zIndex: 1000 },

  title: { fontSize: 22, fontWeight: 'bold' },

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

  activeToggle: { backgroundColor: '#5A35F0' },

  activeText: { color: '#fff', fontWeight: 'bold' },

  inactiveText: { color: '#000' },

  dropdown: {
    borderColor: '#ddd',
    borderRadius: 10
  },

  dropdownContainer: {
    borderColor: '#ddd',
    elevation: 1000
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

  summaryText: { color: '#fff' },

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

  name: { fontWeight: 'bold' },

  value: { color: '#555' },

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