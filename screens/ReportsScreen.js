import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  ActivityIndicator
} from 'react-native';
// 1. Isay import karein
import { SafeAreaView } from 'react-native-safe-area-context'; 
import { BarChart } from 'react-native-chart-kit';
import DropDownPicker from 'react-native-dropdown-picker';

const screenWidth = Dimensions.get('window').width;

export default function ReportsScreen({ route }) {
  const user = route.params?.user;
  const userId = user?.uid || user?.UID || route.params?.uid;

  const [mode, setMode] = useState('Monthly');
  const [loading, setLoading] = useState(true);

  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [expenseBreakdown, setExpenseBreakdown] = useState([]);
  const [yearlyGraphData, setYearlyGraphData] = useState({
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [{ data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }]
  });

  const [open, setOpen] = useState(false);
  const [monthValue, setMonthValue] = useState(new Date().getMonth());
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (mode === 'Monthly') {
      setItems([
        { label: 'January', value: 0 }, { label: 'February', value: 1 },
        { label: 'March', value: 2 }, { label: 'April', value: 3 },
        { label: 'May', value: 4 }, { label: 'June', value: 5 },
        { label: 'July', value: 6 }, { label: 'August', value: 7 },
        { label: 'September', value: 8 }, { label: 'October', value: 9 },
        { label: 'November', value: 10 }, { label: 'December', value: 11 },
      ]);
      setMonthValue(new Date().getMonth());
    } else {
      setItems([
        { label: '2024', value: 2024 },
        { label: '2025', value: 2025 },
        { label: '2026', value: 2026 },
      ]);
      setMonthValue(new Date().getFullYear());
    }
  }, [mode]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [incRes, expRes] = await Promise.all([
        fetch(`http://10.171.149.23:5007/api/Income`),
        fetch(`http://10.171.149.23:5007/api/Expense`) 
      ]);

      const incData = await incRes.json();
      const expData = await expRes.json();

      const myIncome = incData.filter(item => (item.UID || item.uid) == userId);
      const myExpenses = expData.filter(item => (item.UID || item.uid) == userId);

      const getMonthFromDate = (dateStr) => {
        if (!dateStr) return -1;
        const d = new Date(dateStr);
        return d.getMonth();
      };

      const getYearFromDate = (dateStr) => {
        if (!dateStr) return -1;
        const d = new Date(dateStr);
        return d.getFullYear();
      };

      const currentIncome = myIncome.filter(inc => 
        mode === 'Monthly' ? getMonthFromDate(inc.Date || inc.date) === monthValue : getYearFromDate(inc.Date || inc.date) === monthValue
      );
      const currentExpenses = myExpenses.filter(exp => 
        mode === 'Monthly' ? getMonthFromDate(exp.Date || exp.date) === monthValue : getYearFromDate(exp.Date || exp.date) === monthValue
      );

      const mIncomeSum = currentIncome.reduce((sum, item) => sum + parseFloat(item.Amount || item.amount || 0), 0);
      const mExpenseSum = currentExpenses.reduce((sum, item) => sum + parseFloat(item.Amount || item.amount || 0), 0);

      setTotalIncome(mIncomeSum);
      setTotalExpense(mExpenseSum);

      const groups = currentExpenses.reduce((acc, item) => {
        const cat = item.Category || item.Source || "Others";
        acc[cat] = (acc[cat] || 0) + parseFloat(item.Amount || item.amount || 0);
        return acc;
      }, {});

      setExpenseBreakdown(Object.keys(groups).map((key, i) => ({
        name: key,
        amount: groups[key],
        color: ['#4CAF50', '#3F51B5', '#F44336', '#9C27B0', '#2196F3'][i % 5]
      })));

      const yearlyIncValues = new Array(12).fill(0);
      const yearlyExpValues = new Array(12).fill(0);

      myIncome.forEach(inc => {
        const m = getMonthFromDate(inc.Date || inc.date);
        const y = getYearFromDate(inc.Date || inc.date);
        if (m >= 0 && (mode === 'Yearly' ? y === monthValue : y === new Date().getFullYear())) yearlyIncValues[m] += parseFloat(inc.Amount || inc.amount || 0);
      });

      myExpenses.forEach(exp => {
        const m = getMonthFromDate(exp.Date || exp.date);
        const y = getYearFromDate(exp.Date || exp.date);
        if (m >= 0 && (mode === 'Yearly' ? y === monthValue : y === new Date().getFullYear())) yearlyExpValues[m] += parseFloat(exp.Amount || exp.amount || 0);
      });

      setYearlyGraphData({
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
          { data: yearlyIncValues, color: () => '#4CAF50' },
          { data: yearlyExpValues, color: () => '#F44336' }
        ],
        legend: ["Income", "Expense"]
      });

    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [monthValue, mode]);

  if (loading && !open) {
    return <View style={styles.loader}><ActivityIndicator size="large" color="#5A35F0" /></View>;
  }

  return (
    // 2. View ki jagah SafeAreaView use karein
    <SafeAreaView style={styles.container}> 
      <ScrollView nestedScrollEnabled={true}>
        <View style={styles.header}>
          <Text style={styles.title}>Reports</Text>

          <View style={styles.toggle}>
            <TouchableOpacity style={[styles.toggleBtn, mode === 'Monthly' && styles.activeToggle]} onPress={() => setMode('Monthly')}>
              <Text style={mode === 'Monthly' ? styles.activeText : styles.inactiveText}>Monthly</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.toggleBtn, mode === 'Yearly' && styles.activeToggle]} onPress={() => setMode('Yearly')}>
              <Text style={mode === 'Yearly' ? styles.activeText : styles.inactiveText}>Yearly</Text>
            </TouchableOpacity>
          </View>

          <View style={{ marginTop: 15, zIndex: 5000 }}>
            <DropDownPicker
              open={open}
              value={monthValue}
              items={items}
              setOpen={setOpen}
              setValue={setMonthValue}
              setItems={setItems}
              listMode="SCROLLVIEW"
              style={styles.dropdown}
            />
          </View>
        </View>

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

        {mode === 'Yearly' && (
          <View style={styles.chartContainer}>
            <Text style={styles.sectionTitle}>Yearly Overview</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <BarChart
                data={yearlyGraphData}
                width={screenWidth * 2}
                height={220}
                chartConfig={chartConfig}
                style={{ borderRadius: 15, marginVertical: 10 }}
                fromZero={true}
              />
            </ScrollView>
          </View>
        )}

        {mode === 'Monthly' && (
          <View style={{ paddingBottom: 30 }}>
            <Text style={styles.sectionTitle}>Breakdown</Text>
            {expenseBreakdown.map((item, index) => (
              <View key={index} style={styles.item}>
                <View style={styles.row}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.value}>Rs {item.amount}</Text>
                </View>
                <View style={styles.barBg}><View style={[styles.barFill, { width: `${(item.amount/totalExpense)*100}%`, backgroundColor: item.color }]} /></View>
              </View>
            ))}
            {expenseBreakdown.length === 0 && <Text style={styles.noData}>No data for this month.</Text>}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const chartConfig = {
  backgroundColor: '#fff',
  backgroundGradientFrom: '#fff',
  backgroundGradientTo: '#fff',
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  labelColor: () => '#000',
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { paddingHorizontal: 20, paddingTop: 10, zIndex: 5000 },
  title: { fontSize: 24, fontWeight: 'bold' },
  toggle: { flexDirection: 'row', backgroundColor: '#ddd', borderRadius: 25, marginTop: 15 },
  toggleBtn: { flex: 1, padding: 12, alignItems: 'center', borderRadius: 25 },
  activeToggle: { backgroundColor: '#5A35F0' },
  activeText: { color: '#fff' },
  inactiveText: { color: '#666' },
  dropdown: { borderColor: '#ddd', borderRadius: 10 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 15 },
  summaryBox: { width: '48%', padding: 20, borderRadius: 15 },
  summaryText: { color: '#fff', fontSize: 13 },
  summaryAmount: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  sectionTitle: { margin: 15, fontSize: 18, fontWeight: 'bold' },
  item: { marginHorizontal: 15, marginVertical: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  name: { fontWeight: 'bold' },
  barBg: { height: 10, backgroundColor: '#e0e0e0', borderRadius: 5, marginTop: 6 },
  barFill: { height: 10, borderRadius: 5 },
  chartContainer: { margin: 15, backgroundColor: '#fff', padding: 15, borderRadius: 20 },
  noData: { textAlign: 'center', marginTop: 30, color: '#999' }
});