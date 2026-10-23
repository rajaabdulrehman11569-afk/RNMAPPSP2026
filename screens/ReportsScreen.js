// // import React, { useState, useEffect } from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   TouchableOpacity,
// //   ScrollView,
// //   Dimensions,
// //   ActivityIndicator
// // } from 'react-native';
// // import { SafeAreaView } from 'react-native-safe-area-context';
// // import { BarChart } from 'react-native-chart-kit';
// // import DropDownPicker from 'react-native-dropdown-picker';

// // const screenWidth = Dimensions.get('window').width;

// // export default function ReportsScreen({ route }) {
// //   const user = route.params?.user;
// //   const userId = user?.uid || user?.UID || route.params?.uid;

// //   const [mode, setMode] = useState('Monthly');
// //   const [loading, setLoading] = useState(true);

// //   const [totalIncome, setTotalIncome] = useState(0);
// //   const [totalExpense, setTotalExpense] = useState(0);
// //   const [expenseBreakdown, setExpenseBreakdown] = useState([]);
// //   const [yearlyGraphData, setYearlyGraphData] = useState({
// //     labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
// //     datasets: [{ data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }]
// //   });

// //   const [open, setOpen] = useState(false);
// //   const [monthValue, setMonthValue] = useState(new Date().getMonth());
// //   const [items, setItems] = useState([]);

// //   useEffect(() => {
// //     if (mode === 'Monthly') {
// //       setItems([
// //         { label: 'January', value: 0 }, { label: 'February', value: 1 },
// //         { label: 'March', value: 2 }, { label: 'April', value: 3 },
// //         { label: 'May', value: 4 }, { label: 'June', value: 5 },
// //         { label: 'July', value: 6 }, { label: 'August', value: 7 },
// //         { label: 'September', value: 8 }, { label: 'October', value: 9 },
// //         { label: 'November', value: 10 }, { label: 'December', value: 11 },
// //       ]);
// //       setMonthValue(new Date().getMonth());
// //     } else {
// //       setItems([
// //         { label: '2024', value: 2024 }, { label: '2025', value: 2025 },
// //         { label: '2026', value: 2026 }, { label: '2027', value: 2027 },
// //         { label: '2028', value: 2028 }, { label: '2029', value: 2029 },
// //         { label: '2030', value: 2030 },
// //       ]);
// //       setMonthValue(new Date().getFullYear());
// //     }
// //   }, [mode]);

// //   const fetchData = async () => {
// //     try {
// //       setLoading(true);
// //       const [incRes, expRes] = await Promise.all([
// //         fetch(`http://10.96.59.23:5007/api/Income`),
// //         fetch(`http://10.96.59.23:5007/api/Expense`)
// //       ]);

// //       const incData = await incRes.json();
// //       const expData = await expRes.json();

// //       const myIncome = incData.filter(item => (item.UID || item.uid) == userId);
// //       const myExpenses = expData.filter(item => (item.UID || item.uid) == userId);

// //       const getMonthFromDate = (dateStr) => {
// //         if (!dateStr) return -1;
// //         const d = new Date(dateStr);
// //         return d.getMonth();
// //       };

// //       const getYearFromDate = (dateStr) => {
// //         if (!dateStr) return -1;
// //         const d = new Date(dateStr);
// //         return d.getFullYear();
// //       };

// //       const currentIncome = myIncome.filter(inc =>
// //         mode === 'Monthly' ? getMonthFromDate(inc.Date || inc.date) === monthValue : getYearFromDate(inc.Date || inc.date) === monthValue
// //       );
// //       const currentExpenses = myExpenses.filter(exp =>
// //         mode === 'Monthly' ? getMonthFromDate(exp.Date || exp.date) === monthValue : getYearFromDate(exp.Date || exp.date) === monthValue
// //       );

// //       const mIncomeSum = currentIncome.reduce((sum, item) => sum + parseFloat(item.Amount || item.amount || 0), 0);
// //       const mExpenseSum = currentExpenses.reduce((sum, item) => sum + parseFloat(item.Amount || item.amount || 0), 0);

// //       setTotalIncome(mIncomeSum);
// //       setTotalExpense(mExpenseSum);

// //       const groups = currentExpenses.reduce((acc, item) => {
// //         const cat = item.Category || item.Source || "Others";
// //         acc[cat] = (acc[cat] || 0) + parseFloat(item.Amount || item.amount || 0);
// //         return acc;
// //       }, {});

// //       setExpenseBreakdown(Object.keys(groups).map((key, i) => ({
// //         name: key,
// //         amount: groups[key],
// //         color: ['#4CAF50', '#3F51B5', '#F44336', '#9C27B0', '#2196F3'][i % 5]
// //       })));

// //       const yearlyIncValues = new Array(12).fill(0);
// //       const yearlyExpValues = new Array(12).fill(0);

// //       myIncome.forEach(inc => {
// //         const m = getMonthFromDate(inc.Date || inc.date);
// //         const y = getYearFromDate(inc.Date || inc.date);
// //         if (m >= 0 && (mode === 'Yearly' ? y === monthValue : y === new Date().getFullYear())) yearlyIncValues[m] += parseFloat(inc.Amount || inc.amount || 0);
// //       });

// //       myExpenses.forEach(exp => {
// //         const m = getMonthFromDate(exp.Date || exp.date);
// //         const y = getYearFromDate(exp.Date || exp.date);
// //         if (m >= 0 && (mode === 'Yearly' ? y === monthValue : y === new Date().getFullYear())) yearlyExpValues[m] += parseFloat(exp.Amount || exp.amount || 0);
// //       });

// //       setYearlyGraphData({
// //         labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
// //         datasets: [
// //           { data: yearlyIncValues, color: () => '#4CAF50' },
// //           { data: yearlyExpValues, color: () => '#F44336' }
// //         ],
// //         legend: ["Income", "Expense"]
// //       });

// //     } catch (error) {
// //       console.error("Fetch Error:", error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchData();
// //   }, [monthValue, mode]);

// //   if (loading && !open) {
// //     return <View style={styles.loader}><ActivityIndicator size="large" color="#5A35F0" /></View>;
// //   }

// //   return (
// //     <SafeAreaView style={styles.container}>
// //       <ScrollView nestedScrollEnabled={true} keyboardShouldPersistTaps="handled">
// //         <View style={styles.header}>
// //           <Text style={styles.title}>Reports</Text>

// //           <View style={styles.toggle}>
// //             <TouchableOpacity style={[styles.toggleBtn, mode === 'Monthly' && styles.activeToggle]} onPress={() => setMode('Monthly')}>
// //               <Text style={mode === 'Monthly' ? styles.activeText : styles.inactiveText}>Monthly</Text>
// //             </TouchableOpacity>
// //             <TouchableOpacity style={[styles.toggleBtn, mode === 'Yearly' && styles.activeToggle]} onPress={() => setMode('Yearly')}>
// //               <Text style={mode === 'Yearly' ? styles.activeText : styles.inactiveText}>Yearly</Text>
// //             </TouchableOpacity>
// //           </View>

// //           {/* DROP DOWN SECTION */}
// //           <View style={styles.dropdownContainer}>
// //             <DropDownPicker
// //               open={open}
// //               value={monthValue}
// //               items={items}
// //               setOpen={setOpen}
// //               setValue={setMonthValue}
// //               setItems={setItems}
// //               listMode="SCROLLVIEW"
// //               dropDownMaxHeight={200}
// //               nestedScrollEnabled={true}
// //               placeholder="Select Period"
// //               style={styles.dropdown}
// //               dropDownContainerStyle={styles.dropdownList}
// //             />
// //           </View>
// //         </View>

// //         <View style={styles.summaryRow}>
// //           <View style={[styles.summaryBox, { backgroundColor: '#4CAF50' }]}>
// //             <Text style={styles.summaryText}>Total Income</Text>
// //             <Text style={styles.summaryAmount}>Rs {totalIncome}</Text>
// //           </View>
// //           <View style={[styles.summaryBox, { backgroundColor: '#F44336' }]}>
// //             <Text style={styles.summaryText}>Total Expense</Text>
// //             <Text style={styles.summaryAmount}>Rs {totalExpense}</Text>
// //           </View>
// //         </View>

// //         {mode === 'Yearly' && (
// //           <View style={styles.chartContainer}>
// //             <Text style={styles.sectionTitle}>Yearly Overview</Text>
            
// //             {/* GRAPH LEGENDS (Colors indicators) */}
// //             <View style={styles.legendRow}>
// //               <View style={styles.legendItem}>
// //                 <View style={[styles.dot, { backgroundColor: '#4CAF50' }]} />
// //                 <Text style={styles.legendText}>Income</Text>
// //               </View>
// //               <View style={styles.legendItem}>
// //                 <View style={[styles.dot, { backgroundColor: '#F44336' }]} />
// //                 <Text style={styles.legendText}>Expense</Text>
// //               </View>
// //             </View>

// //             <ScrollView horizontal showsHorizontalScrollIndicator={false}>
// //               <BarChart
// //                 data={yearlyGraphData}
// //                 width={screenWidth * 2}
// //                 height={220}
// //                 chartConfig={chartConfig}
// //                 style={{ borderRadius: 15, marginVertical: 10 }}
// //                 fromZero={true}
// //                 flatColor={true}
// //                 withInnerLines={true}
// //               />
// //             </ScrollView>
// //           </View>
// //         )}

// //         {mode === 'Monthly' && (
// //           <View style={{ paddingBottom: 30 }}>
// //             <Text style={styles.sectionTitle}>Expense Breakdown</Text>
// //             {expenseBreakdown.map((item, index) => (
// //               <View key={index} style={styles.item}>
// //                 <View style={styles.row}>
// //                   <Text style={styles.name}>{item.name}</Text>
// //                   <Text style={styles.value}>Rs {item.amount}</Text>
// //                 </View>
// //                 <View style={styles.barBg}>
// //                   <View style={[styles.barFill, { width: `${totalExpense > 0 ? (item.amount / totalExpense) * 100 : 0}%`, backgroundColor: item.color }]} />
// //                 </View>
// //               </View>
// //             ))}
// //             {expenseBreakdown.length === 0 && <Text style={styles.noData}>No data for this month.</Text>}
// //           </View>
// //         )}
// //       </ScrollView>
// //     </SafeAreaView>
// //   );
// // }

// // const chartConfig = {
// //   backgroundColor: '#fff',
// //   backgroundGradientFrom: '#fff',
// //   backgroundGradientTo: '#fff',
// //   decimalPlaces: 0,
// //   color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
// //   labelColor: () => '#333',
// //   barPercentage: 0.5,
// // };

// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: '#f2f2f2' },
// //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// //   header: { paddingHorizontal: 20, paddingTop: 10, zIndex: 5000 },
// //   title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
// //   toggle: { flexDirection: 'row', backgroundColor: '#ddd', borderRadius: 25, marginTop: 15, overflow: 'hidden' },
// //   toggleBtn: { flex: 1, padding: 12, alignItems: 'center' },
// //   activeToggle: { backgroundColor: '#5A35F0' },
// //   activeText: { color: '#fff', fontWeight: 'bold' },
// //   inactiveText: { color: '#666' },
// //   dropdownContainer: { marginTop: 15, zIndex: 6000, elevation: 10 },
// //   dropdown: { borderColor: '#ddd', borderRadius: 10, backgroundColor: '#fff' },
// //   dropdownList: { borderColor: '#ddd', backgroundColor: '#fff', elevation: 5 },
// //   summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 15 },
// //   summaryBox: { width: '48%', padding: 20, borderRadius: 15, elevation: 3 },
// //   summaryText: { color: '#fff', fontSize: 13, opacity: 0.9 },
// //   summaryAmount: { color: '#fff', fontWeight: 'bold', fontSize: 18, marginTop: 5 },
// //   sectionTitle: { margin: 15, fontSize: 18, fontWeight: 'bold', color: '#333' },
// //   item: { marginHorizontal: 15, marginVertical: 10 },
// //   row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
// //   name: { fontWeight: '600', color: '#444' },
// //   value: { color: '#666', fontWeight: 'bold' },
// //   barBg: { height: 10, backgroundColor: '#e0e0e0', borderRadius: 5 },
// //   barFill: { height: 10, borderRadius: 5 },
// //   chartContainer: { margin: 15, backgroundColor: '#fff', padding: 15, borderRadius: 20, elevation: 2 },
// //   legendRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 10 },
// //   legendItem: { flexDirection: 'row', alignItems: 'center', mx: 10, marginHorizontal: 10 },
// //   dot: { width: 10, height: 10, borderRadius: 5, marginRight: 5 },
// //   legendText: { fontSize: 12, color: '#666' },
// //   noData: { textAlign: 'center', marginTop: 30, color: '#999', fontSize: 16 }
// // });


// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Dimensions,
//   ActivityIndicator
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { BarChart } from 'react-native-chart-kit';
// import DropDownPicker from 'react-native-dropdown-picker';

// const screenWidth = Dimensions.get('window').width;

// export default function ReportsScreen({ route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid;

//   const [mode, setMode] = useState('Monthly');
//   const [loading, setLoading] = useState(true);

//   const [totalIncome, setTotalIncome] = useState(0);
//   const [totalExpense, setTotalExpense] = useState(0);
//   const [expenseBreakdown, setExpenseBreakdown] = useState([]);
//   const [yearlyGraphData, setYearlyGraphData] = useState({
//     labels: [],
//     datasets: [{ data: [] }]
//   });

//   const [open, setOpen] = useState(false);
//   const [monthValue, setMonthValue] = useState(new Date().getMonth());
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     if (mode === 'Monthly') {
//       setItems([
//         { label: 'January', value: 0 }, { label: 'February', value: 1 },
//         { label: 'March', value: 2 }, { label: 'April', value: 3 },
//         { label: 'May', value: 4 }, { label: 'June', value: 5 },
//         { label: 'July', value: 6 }, { label: 'August', value: 7 },
//         { label: 'September', value: 8 }, { label: 'October', value: 9 },
//         { label: 'November', value: 10 }, { label: 'December', value: 11 },
//       ]);
//       setMonthValue(new Date().getMonth());
//     } else {
//       setItems([
//         { label: '2024', value: 2024 }, { label: '2025', value: 2025 },
//         { label: '2026', value: 2026 }, { label: '2027', value: 2027 },
//         { label: '2028', value: 2028 }, { label: '2029', value: 2029 },
//         { label: '2030', value: 2030 },
//       ]);
//       setMonthValue(new Date().getFullYear());
//     }
//   }, [mode]);

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       const [incRes, expRes] = await Promise.all([
//         fetch(`http://192.168.43.126:5007/api/Income`),
//         fetch(`http://192.168.43.126:5007/api/Expense`)
//       ]);

//       const incData = await incRes.json();
//       const expData = await expRes.json();

//       const myIncome = incData.filter(item => (item.UID || item.uid) == userId);
//       const myExpenses = expData.filter(item => (item.UID || item.uid) == userId);

//       const getMonthFromDate = (dateStr) => {
//         if (!dateStr) return -1;
//         const d = new Date(dateStr);
//         return d.getMonth();
//       };

//       const getYearFromDate = (dateStr) => {
//         if (!dateStr) return -1;
//         const d = new Date(dateStr);
//         return d.getFullYear();
//       };

//       const currentIncome = myIncome.filter(inc =>
//         mode === 'Monthly' ? getMonthFromDate(inc.Date || inc.date) === monthValue : getYearFromDate(inc.Date || inc.date) === monthValue
//       );
//       const currentExpenses = myExpenses.filter(exp =>
//         mode === 'Monthly' ? getMonthFromDate(exp.Date || exp.date) === monthValue : getYearFromDate(exp.Date || exp.date) === monthValue
//       );

//       const mIncomeSum = currentIncome.reduce((sum, item) => sum + parseFloat(item.Amount || item.amount || 0), 0);
//       const mExpenseSum = currentExpenses.reduce((sum, item) => sum + parseFloat(item.Amount || item.amount || 0), 0);

//       setTotalIncome(mIncomeSum);
//       setTotalExpense(mExpenseSum);

//       const groups = currentExpenses.reduce((acc, item) => {
//         const cat = item.Category || item.Source || "Others";
//         acc[cat] = (acc[cat] || 0) + parseFloat(item.Amount || item.amount || 0);
//         return acc;
//       }, {});

//       setExpenseBreakdown(Object.keys(groups).map((key) => ({
//         name: key,
//         amount: groups[key],
//         color: '#F44336' // MONTHLY BREAKDOWN COLORS SET TO RED
//       })));

//       // 24 DATA POINTS LOGIC (12 Income, 12 Expense alternating)
//       const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
//       const combinedLabels = [];
//       const combinedData = [];
//       const barColors = [];

//       const yearlyIncValues = new Array(12).fill(0);
//       const yearlyExpValues = new Array(12).fill(0);

//       myIncome.forEach(inc => {
//         const m = getMonthFromDate(inc.Date || inc.date);
//         const y = getYearFromDate(inc.Date || inc.date);
//         if (m >= 0 && (mode === 'Yearly' ? y === monthValue : y === new Date().getFullYear())) yearlyIncValues[m] += parseFloat(inc.Amount || inc.amount || 0);
//       });

//       myExpenses.forEach(exp => {
//         const m = getMonthFromDate(exp.Date || exp.date);
//         const y = getYearFromDate(exp.Date || exp.date);
//         if (m >= 0 && (mode === 'Yearly' ? y === monthValue : y === new Date().getFullYear())) yearlyExpValues[m] += parseFloat(exp.Amount || exp.amount || 0);
//       });

//       // Constructing 24 bars: Jan(Inc), Jan(Exp), Feb(Inc), Feb(Exp)...
//       for (let i = 0; i < 12; i++) {
//         combinedLabels.push(`${months[i]} (I)`, `${months[i]} (E)`);
//         combinedData.push(yearlyIncValues[i]);
//         combinedData.push(yearlyExpValues[i]);
//         barColors.push('#4CAF50'); // Green for Income
//         barColors.push('#F44336'); // Red for Expense
//       }

//       setYearlyGraphData({
//         labels: combinedLabels,
//         datasets: [
//           {
//             data: combinedData,
//             colors: barColors.map(color => (opacity = 1) => color) 
//           }
//         ]
//       });

//     } catch (error) {
//       console.error("Fetch Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, [monthValue, mode]);

//   if (loading && !open) {
//     return <View style={styles.loader}><ActivityIndicator size="large" color="#5A35F0" /></View>;
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView nestedScrollEnabled={true} keyboardShouldPersistTaps="handled">
//         <View style={styles.header}>
//           <Text style={styles.title}>Reports</Text>

//           <View style={styles.toggle}>
//             <TouchableOpacity style={[styles.toggleBtn, mode === 'Monthly' && styles.activeToggle]} onPress={() => setMode('Monthly')}>
//               <Text style={mode === 'Monthly' ? styles.activeText : styles.inactiveText}>Monthly</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={[styles.toggleBtn, mode === 'Yearly' && styles.activeToggle]} onPress={() => setMode('Yearly')}>
//               <Text style={mode === 'Yearly' ? styles.activeText : styles.inactiveText}>Yearly</Text>
//             </TouchableOpacity>
//           </View>

//           <View style={styles.dropdownContainer}>
//             <DropDownPicker
//               open={open}
//               value={monthValue}
//               items={items}
//               setOpen={setOpen}
//               setValue={setMonthValue}
//               setItems={setItems}
//               listMode="SCROLLVIEW"
//               dropDownMaxHeight={200}
//               nestedScrollEnabled={true}
//               placeholder="Select Period"
//               style={styles.dropdown}
//               dropDownContainerStyle={styles.dropdownList}
//             />
//           </View>
//         </View>

//         <View style={styles.summaryRow}>
//           <View style={[styles.summaryBox, { backgroundColor: '#4CAF50' }]}>
//             <Text style={styles.summaryText}>Total Income</Text>
//             <Text style={styles.summaryAmount}>Rs {totalIncome}</Text>
//           </View>
//           <View style={[styles.summaryBox, { backgroundColor: '#F44336' }]}>
//             <Text style={styles.summaryText}>Total Expense</Text>
//             <Text style={styles.summaryAmount}>Rs {totalExpense}</Text>
//           </View>
//         </View>

//         {mode === 'Yearly' && (
//           <View style={styles.chartContainer}>
//             <Text style={styles.sectionTitle}>Yearly Overview</Text>
            
//             <View style={styles.legendRow}>
//               <View style={styles.legendItem}>
//                 <View style={[styles.dot, { backgroundColor: '#4CAF50' }]} />
//                 <Text style={styles.legendText}>Income (I)</Text>
//               </View>
//               <View style={styles.legendItem}>
//                 <View style={[styles.dot, { backgroundColor: '#F44336' }]} />
//                 <Text style={styles.legendText}>Expense (E)</Text>
//               </View>
//             </View>

//             <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//               <BarChart
//                 data={yearlyGraphData}
//                 width={screenWidth * 3.5} // Increased width for 24 bars
//                 height={250}
//                 chartConfig={chartConfig}
//                 style={{ borderRadius: 15, marginVertical: 10 }}
//                 fromZero={true}
//                 flatColor={true}
//                 withInnerLines={true}
//                 showValuesOnTopOfBars={true}
//                 withCustomBarColorFromData={true}
//               />
//             </ScrollView>
//           </View>
//         )}

//         {mode === 'Monthly' && (
//           <View style={{ paddingBottom: 30 }}>
//             <Text style={styles.sectionTitle}>Expense Breakdown</Text>
//             {expenseBreakdown.map((item, index) => (
//               <View key={index} style={styles.item}>
//                 <View style={styles.row}>
//                   <Text style={styles.name}>{item.name}</Text>
//                   <Text style={styles.value}>Rs {item.amount}</Text>
//                 </View>
//                 <View style={styles.barBg}>
//                   <View style={[styles.barFill, { width: `${totalExpense > 0 ? (item.amount / totalExpense) * 100 : 0}%`, backgroundColor: '#F44336' }]} />
//                 </View>
//               </View>
//             ))}
//             {expenseBreakdown.length === 0 && <Text style={styles.noData}>No data for this month.</Text>}
//           </View>
//         )}
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const chartConfig = {
//   backgroundColor: '#fff',
//   backgroundGradientFrom: '#fff',
//   backgroundGradientTo: '#fff',
//   decimalPlaces: 0,
//   color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
//   labelColor: () => '#333',
//   barPercentage: 0.6,
//   propsForLabels: {
//     fontSize: 10,
//   }
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   header: { paddingHorizontal: 20, paddingTop: 10, zIndex: 5000 },
//   title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
//   toggle: { flexDirection: 'row', backgroundColor: '#ddd', borderRadius: 25, marginTop: 15, overflow: 'hidden' },
//   toggleBtn: { flex: 1, padding: 12, alignItems: 'center' },
//   activeToggle: { backgroundColor: '#5A35F0' },
//   activeText: { color: '#fff', fontWeight: 'bold' },
//   inactiveText: { color: '#666' },
//   dropdownContainer: { marginTop: 15, zIndex: 6000, elevation: 10 },
//   dropdown: { borderColor: '#ddd', borderRadius: 10, backgroundColor: '#fff' },
//   dropdownList: { borderColor: '#ddd', backgroundColor: '#fff', elevation: 5 },
//   summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 15 },
//   summaryBox: { width: '48%', padding: 20, borderRadius: 15, elevation: 3 },
//   summaryText: { color: '#fff', fontSize: 13, opacity: 0.9 },
//   summaryAmount: { color: '#fff', fontWeight: 'bold', fontSize: 18, marginTop: 5 },
//   sectionTitle: { margin: 15, fontSize: 18, fontWeight: 'bold', color: '#333' },
//   item: { marginHorizontal: 15, marginVertical: 10 },
//   row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
//   name: { fontWeight: '600', color: '#444' },
//   value: { color: '#666', fontWeight: 'bold' },
//   barBg: { height: 10, backgroundColor: '#e0e0e0', borderRadius: 5 },
//   barFill: { height: 10, borderRadius: 5 },
//   chartContainer: { margin: 15, backgroundColor: '#fff', padding: 15, borderRadius: 20, elevation: 2 },
//   legendRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 10 },
//   legendItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 10 },
//   dot: { width: 10, height: 10, borderRadius: 5, marginRight: 5 },
//   legendText: { fontSize: 12, color: '#666' },
//   noData: { textAlign: 'center', marginTop: 30, color: '#999', fontSize: 16 }
// });
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Dimensions,
//   ActivityIndicator,
//   Modal
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { BarChart } from 'react-native-chart-kit';

// const screenWidth = Dimensions.get('window').width;

// const monthsList = [
//   { label: 'January', value: 0 },
//   { label: 'February', value: 1 },
//   { label: 'March', value: 2 },
//   { label: 'April', value: 3 },
//   { label: 'May', value: 4 },
//   { label: 'June', value: 5 },
//   { label: 'July', value: 6 },
//   { label: 'August', value: 7 },
//   { label: 'September', value: 8 },
//   { label: 'October', value: 9 },
//   { label: 'November', value: 10 },
//   { label: 'December', value: 11 },
// ];

// const yearsList = [
//   { label: '2024', value: 2024 }, { label: '2025', value: 2025 },
//   { label: '2026', value: 2026 }, { label: '2027', value: 2027 },
//   { label: '2028', value: 2028 }, { label: '2029', value: 2029 },
//   { label: '2030', value: 2030 },
// ];

// export default function ReportsScreen({ route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || user?.Id || user?.id || route.params?.uid;

//   const [mode, setMode] = useState('Monthly');
//   const [loading, setLoading] = useState(true);

//   const [totalIncome, setTotalIncome] = useState(0);
//   const [totalExpense, setTotalExpense] = useState(0);
//   const [expenseBreakdown, setExpenseBreakdown] = useState([]);
//   const [yearlyGraphData, setYearlyGraphData] = useState({
//     labels: [],
//     datasets: [{ data: [] }]
//   });

//   const [monthValue, setMonthValue] = useState(new Date().getMonth());
//   const [items, setItems] = useState(monthsList);
//   const [modalVisible, setModalVisible] = useState(false);

//   useEffect(() => {
//     if (mode === 'Monthly') {
//       setItems(monthsList);
//       setMonthValue(new Date().getMonth());
//     } else {
//       setItems(yearsList);
//       setMonthValue(new Date().getFullYear());
//     }
//   }, [mode]);

//   const fetchData = async () => {
//     try {
//       setLoading(true);
      
//       const [incRes, expRes, userRes] = await Promise.all([
//         fetch(`http://192.168.43.126:5007/api/Income`),
//         fetch(`http://192.168.43.126:5007/api/Expense`),
//         fetch(`http://192.168.43.126:5007/api/Users`)
//       ]);

//       const incData = await incRes.json();
//       const expData = await expRes.json();
//       const userData = await userRes.json();

//       // Family members/Children ki IDs nikalna
//       const childUserIds = userData
//         .filter(u => {
//           const pId = u.ParentId || u.parentId || u.ParentUID || u.parentUID;
//           return pId !== undefined && pId !== null && String(pId) === String(userId);
//         })
//         .map(u => String(u.UID || u.uid || u.Id || u.id));

//       const validUserIds = [String(userId), ...childUserIds];

//       // Income aur Expenses ko flexible tarike se filter karna (har tarah ki property check kar ke)
//       const myIncome = incData.filter(item => {
//         const itemUid = String(item.UID || item.uid || item.UserId || item.userId || item.Id || item.id || '');
//         return validUserIds.includes(itemUid);
//       });

//       const myExpenses = expData.filter(item => {
//         const itemUid = String(item.UID || item.uid || item.UserId || item.userId || item.Id || item.id || '');
//         return validUserIds.includes(itemUid);
//       });

//       const getMonthFromDate = (dateStr) => {
//         if (!dateStr) return -1;
//         const d = new Date(dateStr);
//         return isNaN(d.getTime()) ? -1 : d.getMonth();
//       };

//       const getYearFromDate = (dateStr) => {
//         if (!dateStr) return -1;
//         const d = new Date(dateStr);
//         return isNaN(d.getTime()) ? -1 : d.getFullYear();
//       };

//       const currentIncome = myIncome.filter(inc => {
//         const dStr = inc.Date || inc.date || inc.CreatedAt || inc.createdAt;
//         return mode === 'Monthly' ? getMonthFromDate(dStr) === monthValue : getYearFromDate(dStr) === monthValue;
//       });

//       const currentExpenses = myExpenses.filter(exp => {
//         const dStr = exp.Date || exp.date || exp.CreatedAt || exp.createdAt;
//         return mode === 'Monthly' ? getMonthFromDate(dStr) === monthValue : getYearFromDate(dStr) === monthValue;
//       });

//       const mIncomeSum = currentIncome.reduce((sum, item) => sum + parseFloat(item.Amount || item.amount || 0), 0);
//       const mExpenseSum = currentExpenses.reduce((sum, item) => sum + parseFloat(item.Amount || item.amount || 0), 0);

//       setTotalIncome(mIncomeSum);
//       setTotalExpense(mExpenseSum);

//       const groups = currentExpenses.reduce((acc, item) => {
//         const cat = item.Category || item.category || item.Source || item.source || "Others";
//         acc[cat] = (acc[cat] || 0) + parseFloat(item.Amount || item.amount || 0);
//         return acc;
//       }, {});

//       setExpenseBreakdown(Object.keys(groups).map((key) => ({
//         name: key,
//         amount: groups[key],
//         color: '#F44336'
//       })));

//       const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
//       const combinedLabels = [];
//       const combinedData = [];
//       const barColors = [];

//       const yearlyIncValues = new Array(12).fill(0);
//       const yearlyExpValues = new Array(12).fill(0);

//       myIncome.forEach(inc => {
//         const dStr = inc.Date || inc.date || inc.CreatedAt || inc.createdAt;
//         const m = getMonthFromDate(dStr);
//         const y = getYearFromDate(dStr);
//         if (m >= 0 && (mode === 'Yearly' ? y === monthValue : y === new Date().getFullYear())) {
//           yearlyIncValues[m] += parseFloat(inc.Amount || inc.amount || 0);
//         }
//       });

//       myExpenses.forEach(exp => {
//         const dStr = exp.Date || exp.date || exp.CreatedAt || exp.createdAt;
//         const m = getMonthFromDate(dStr);
//         const y = getYearFromDate(dStr);
//         if (m >= 0 && (mode === 'Yearly' ? y === monthValue : y === new Date().getFullYear())) {
//           yearlyExpValues[m] += parseFloat(exp.Amount || exp.amount || 0);
//         }
//       });

//       for (let i = 0; i < 12; i++) {
//         combinedLabels.push(`${months[i]} (I)`, `${months[i]} (E)`);
//         combinedData.push(yearlyIncValues[i]);
//         combinedData.push(yearlyExpValues[i]);
//         barColors.push('#4CAF50');
//         barColors.push('#F44336');
//       }

//       setYearlyGraphData({
//         labels: combinedLabels,
//         datasets: [
//           {
//             data: combinedData,
//             colors: barColors.map(color => (opacity = 1) => color) 
//           }
//         ]
//       });

//     } catch (error) {
//       console.error("Fetch Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, [monthValue, mode]);

//   const getSelectedLabel = () => {
//     const activeList = mode === 'Monthly' ? monthsList : yearsList;
//     const found = activeList.find(i => i.value === monthValue);
//     return found ? found.label : 'Select Period';
//   };

//   if (loading && !modalVisible) {
//     return <View style={styles.loader}><ActivityIndicator size="large" color="#5A35F0" /></View>;
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView 
//         nestedScrollEnabled={true} 
//         keyboardShouldPersistTaps="handled"
//         contentContainerStyle={{ paddingBottom: 40 }}
//       >
//         <View style={styles.header}>
//           <Text style={styles.title}>Reports (Family & Self)</Text>

//           <View style={styles.toggle}>
//             <TouchableOpacity style={[styles.toggleBtn, mode === 'Monthly' && styles.activeToggle]} onPress={() => setMode('Monthly')}>
//               <Text style={mode === 'Monthly' ? styles.activeText : styles.inactiveText}>Monthly</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={[styles.toggleBtn, mode === 'Yearly' && styles.activeToggle]} onPress={() => setMode('Yearly')}>
//               <Text style={mode === 'Yearly' ? styles.activeText : styles.inactiveText}>Yearly</Text>
//             </TouchableOpacity>
//           </View>

//           <TouchableOpacity style={styles.dropdownButton} onPress={() => setModalVisible(true)}>
//             <Text style={styles.dropdownButtonText}>{getSelectedLabel()}</Text>
//             <Text style={styles.dropdownArrow}>▼</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={styles.summaryRow}>
//           <View style={[styles.summaryBox, { backgroundColor: '#4CAF50' }]}>
//             <Text style={styles.summaryText}>Total Income</Text>
//             <Text style={styles.summaryAmount}>Rs {totalIncome}</Text>
//           </View>
//           <View style={[styles.summaryBox, { backgroundColor: '#F44336' }]}>
//             <Text style={styles.summaryText}>Total Expense</Text>
//             <Text style={styles.summaryAmount}>Rs {totalExpense}</Text>
//           </View>
//         </View>

//         {mode === 'Yearly' && (
//           <View style={styles.chartContainer}>
//             <Text style={styles.sectionTitle}>Yearly Overview</Text>
            
//             <View style={styles.legendRow}>
//               <View style={styles.legendItem}>
//                 <View style={[styles.dot, { backgroundColor: '#4CAF50' }]} />
//                 <Text style={styles.legendText}>Income (I)</Text>
//               </View>
//               <View style={styles.legendItem}>
//                 <View style={[styles.dot, { backgroundColor: '#F44336' }]} />
//                 <Text style={styles.legendText}>Expense (E)</Text>
//               </View>
//             </View>

//             <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//               <BarChart
//                 data={yearlyGraphData}
//                 width={screenWidth * 3.5}
//                 height={250}
//                 chartConfig={chartConfig}
//                 style={{ borderRadius: 15, marginVertical: 10 }}
//                 fromZero={true}
//                 flatColor={true}
//                 withInnerLines={true}
//                 showValuesOnTopOfBars={true}
//                 withCustomBarColorFromData={true}
//               />
//             </ScrollView>
//           </View>
//         )}

//         {mode === 'Monthly' && (
//           <View style={{ marginTop: 10 }}>
//             <Text style={styles.sectionTitle}>Expense Breakdown (Self + Family)</Text>
//             {expenseBreakdown.map((item, index) => (
//               <View key={index} style={styles.item}>
//                 <View style={styles.row}>
//                   <Text style={styles.name}>{item.name}</Text>
//                   <Text style={styles.value}>Rs {item.amount}</Text>
//                 </View>
//                 <View style={styles.barBg}>
//                   <View style={[styles.barFill, { width: `${totalExpense > 0 ? (item.amount / totalExpense) * 100 : 0}%`, backgroundColor: '#F44336' }]} />
//                 </View>
//               </View>
//             ))}
//             {expenseBreakdown.length === 0 && <Text style={styles.noData}>No data for this month.</Text>}
//           </View>
//         )}
//       </ScrollView>

//       <Modal
//         visible={modalVisible}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setModalVisible(false)}
//       >
//         <TouchableOpacity 
//           style={styles.modalOverlay} 
//           activeOpacity={1} 
//           onPress={() => setModalVisible(false)}
//         >
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Select {mode === 'Monthly' ? 'Month' : 'Year'}</Text>
//             <ScrollView style={{ maxHeight: 350 }} showsVerticalScrollIndicator={true}>
//               {items.map((item) => (
//                 <TouchableOpacity
//                   key={item.value}
//                   style={[
//                     styles.modalItem,
//                     monthValue === item.value && styles.selectedModalItem
//                   ]}
//                   onPress={() => {
//                     setMonthValue(item.value);
//                     setModalVisible(false);
//                   }}
//                 >
//                   <Text style={[
//                     styles.modalItemText,
//                     monthValue === item.value && styles.selectedModalItemText
//                   ]}>
//                     {item.label}
//                   </Text>
//                 </TouchableOpacity>
//               ))}
//             </ScrollView>
//             <TouchableOpacity 
//               style={styles.closeBtn} 
//               onPress={() => setModalVisible(false)}
//             >
//               <Text style={styles.closeBtnText}>Cancel</Text>
//             </TouchableOpacity>
//           </View>
//         </TouchableOpacity>
//       </Modal>
//     </SafeAreaView>
//   );
// }

// const chartConfig = {
//   backgroundColor: '#fff',
//   backgroundGradientFrom: '#fff',
//   backgroundGradientTo: '#fff',
//   decimalPlaces: 0,
//   color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
//   labelColor: () => '#333',
//   barPercentage: 0.6,
//   propsForLabels: {
//     fontSize: 10,
//   }
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   header: { paddingHorizontal: 20, paddingTop: 10 },
//   title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
//   toggle: { flexDirection: 'row', backgroundColor: '#ddd', borderRadius: 25, marginTop: 15, overflow: 'hidden' },
//   toggleBtn: { flex: 1, padding: 12, alignItems: 'center' },
//   activeToggle: { backgroundColor: '#5A35F0' },
//   activeText: { color: '#fff', fontWeight: 'bold' },
//   inactiveText: { color: '#666' },
  
//   dropdownButton: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 10,
//     padding: 15,
//     marginTop: 15,
//     elevation: 2,
//   },
//   dropdownButtonText: { fontSize: 16, color: '#333', fontWeight: '600' },
//   dropdownArrow: { fontSize: 12, color: '#666' },

//   summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 15 },
//   summaryBox: { width: '48%', padding: 20, borderRadius: 15, elevation: 3 },
//   summaryText: { color: '#fff', fontSize: 13, opacity: 0.9 },
//   summaryAmount: { color: '#fff', fontWeight: 'bold', fontSize: 18, marginTop: 5 },
//   sectionTitle: { margin: 15, fontSize: 18, fontWeight: 'bold', color: '#333' },
//   item: { marginHorizontal: 15, marginVertical: 10 },
//   row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
//   name: { fontWeight: '600', color: '#444' },
//   value: { color: '#666', fontWeight: 'bold' },
//   barBg: { height: 10, backgroundColor: '#e0e0e0', borderRadius: 5 },
//   barFill: { height: 10, borderRadius: 5 },
//   chartContainer: { margin: 15, backgroundColor: '#fff', padding: 15, borderRadius: 20, elevation: 2 },
//   legendRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 10 },
//   legendItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 10 },
//   dot: { width: 10, height: 10, borderRadius: 5, marginRight: 5 },
//   legendText: { fontSize: 12, color: '#666' },
//   noData: { textAlign: 'center', marginTop: 30, color: '#999', fontSize: 16 },

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContent: {
//     width: '85%',
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     padding: 20,
//     elevation: 10,
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333',
//     marginBottom: 15,
//     textAlign: 'center',
//   },
//   modalItem: {
//     paddingVertical: 12,
//     paddingHorizontal: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#f0f0f0',
//   },
//   selectedModalItem: {
//     backgroundColor: '#5A35F0',
//     borderRadius: 8,
//   },
//   modalItemText: {
//     fontSize: 16,
//     color: '#333',
//     textAlign: 'center',
//   },
//   selectedModalItemText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   closeBtn: {
//     marginTop: 15,
//     padding: 12,
//     backgroundColor: '#ddd',
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   closeBtnText: {
//     color: '#333',
//     fontWeight: 'bold',
//   }
// });

// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Dimensions,
//   ActivityIndicator,
//   Modal
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { BarChart } from 'react-native-chart-kit';

// const screenWidth = Dimensions.get('window').width;

// const monthsList = [
//   { label: 'January', value: 0 },
//   { label: 'February', value: 1 },
//   { label: 'March', value: 2 },
//   { label: 'April', value: 3 },
//   { label: 'May', value: 4 },
//   { label: 'June', value: 5 },
//   { label: 'July', value: 6 },
//   { label: 'August', value: 7 },
//   { label: 'September', value: 8 },
//   { label: 'October', value: 9 },
//   { label: 'November', value: 10 },
//   { label: 'December', value: 11 },
// ];

// const yearsList = [
//   { label: '2024', value: 2024 }, { label: '2025', value: 2025 },
//   { label: '2026', value: 2026 }, { label: '2027', value: 2027 },
//   { label: '2028', value: 2028 }, { label: '2029', value: 2029 },
//   { label: '2030', value: 2030 },
// ];

// export default function ReportsScreen({ route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || user?.Id || user?.id || route.params?.uid;

//   const [mode, setMode] = useState('Monthly');
//   const [loading, setLoading] = useState(true);

//   const [totalIncome, setTotalIncome] = useState(0);
//   const [totalExpense, setTotalExpense] = useState(0);
//   const [expenseBreakdown, setExpenseBreakdown] = useState([]);
//   const [yearlyGraphData, setYearlyGraphData] = useState({
//     labels: [],
//     datasets: [{ data: [] }]
//   });

//   const [monthValue, setMonthValue] = useState(new Date().getMonth());
//   const [items, setItems] = useState(monthsList);
//   const [modalVisible, setModalVisible] = useState(false);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   useEffect(() => {
//     if (mode === 'Monthly') {
//       setItems(monthsList);
//       setMonthValue(new Date().getMonth());
//     } else {
//       setItems(yearsList);
//       setMonthValue(new Date().getFullYear());
//     }
//   }, [mode]);

//   const fetchData = async () => {
//     try {
//       setLoading(true);

//       // 1. Fetch Income, Main Expenses & Family Children
//       const [incRes, expRes, childrenRes] = await Promise.all([
//         fetch(`${API_BASE}/Income`),
//         fetch(`${API_BASE}/Expense`),
//         fetch(`${API_BASE}/Child/byUser/${userId}`)
//       ]);

//       const incData = incRes.ok ? await incRes.json() : [];
//       const expData = expRes.ok ? await expRes.json() : [];
//       const childrenData = childrenRes.ok ? await childrenRes.json() : [];

//       // 2. Fetch Expenses for all Children in Parallel
//       const childExpensePromises = Array.isArray(childrenData) ? childrenData.map(child => 
//         fetch(`${API_BASE}/Child/Expense/${child.CID || child.cid || child.id}`)
//           .then(res => res.ok ? res.json() : [])
//           .catch(() => [])
//       ) : [];

//       const childExpensesResults = await Promise.all(childExpensePromises);

//       // 3. User & Child IDs Filter
//       const childUserIds = Array.isArray(childrenData)
//         ? childrenData.map(c => String(c.CID || c.cid || c.id || c.UID || c.uid))
//         : [];
//       const validUserIds = [String(userId), ...childUserIds];

//       // 4. Format Main Expenses (Exclude expenses assigned to others)
//       const myMainExpenses = expData.filter(item => {
//         const itemUid = String(item.UID || item.uid || item.UserId || item.userId || item.Id || item.id || '');
//         const isOwner = validUserIds.includes(itemUid);
//         const assignedToUid = item.AssignedToUID || item.assignedToUID;
//         const isNotAssignedToOthers = !assignedToUid || assignedToUid == 0;
//         return isOwner && isNotAssignedToOthers;
//       }).map(item => ({
//         Category: item.Category || item.category || 'Others',
//         Amount: parseFloat(item.Amount || item.amount || 0),
//         Date: item.Date || item.date || item.CreatedAt || item.createdAt
//       }));

//       // 5. Format Child Expenses & Merge
//       let formattedChildExpenses = [];
//       childExpensesResults.forEach(list => {
//         if (Array.isArray(list)) {
//           list.forEach(cExp => {
//             formattedChildExpenses.push({
//               Category: cExp.Category || cExp.category || 'Child Expense',
//               Amount: parseFloat(cExp.TotalAmount || cExp.totalAmount || cExp.Amount || cExp.amount || 0),
//               Date: cExp.Date || cExp.date || cExp.CreatedAt || cExp.createdAt
//             });
//           });
//         }
//       });

//       const allCombinedExpenses = [...myMainExpenses, ...formattedChildExpenses];

//       // 6. Filter User Income
//       const myIncome = incData.filter(item => {
//         const itemUid = String(item.UID || item.uid || item.UserId || item.userId || item.Id || item.id || '');
//         return validUserIds.includes(itemUid);
//       });

//       const getMonthFromDate = (dateStr) => {
//         if (!dateStr) return -1;
//         const d = new Date(dateStr);
//         return isNaN(d.getTime()) ? -1 : d.getMonth();
//       };

//       const getYearFromDate = (dateStr) => {
//         if (!dateStr) return -1;
//         const d = new Date(dateStr);
//         return isNaN(d.getTime()) ? -1 : d.getFullYear();
//       };

//       // 7. Monthly / Yearly Filters
//       const currentIncome = myIncome.filter(inc => {
//         const dStr = inc.Date || inc.date || inc.CreatedAt || inc.createdAt;
//         return mode === 'Monthly' ? getMonthFromDate(dStr) === monthValue : getYearFromDate(dStr) === monthValue;
//       });

//       const currentExpenses = allCombinedExpenses.filter(exp => {
//         return mode === 'Monthly' ? getMonthFromDate(exp.Date) === monthValue : getYearFromDate(exp.Date) === monthValue;
//       });

//       const mIncomeSum = currentIncome.reduce((sum, item) => sum + parseFloat(item.Amount || item.amount || 0), 0);
//       const mExpenseSum = currentExpenses.reduce((sum, item) => sum + item.Amount, 0);

//       setTotalIncome(mIncomeSum);
//       setTotalExpense(mExpenseSum);

//       // 8. Category Breakdown Calculation
//       const groups = currentExpenses.reduce((acc, item) => {
//         const cat = item.Category || "Others";
//         acc[cat] = (acc[cat] || 0) + item.Amount;
//         return acc;
//       }, {});

//       setExpenseBreakdown(Object.keys(groups).map((key) => ({
//         name: key,
//         amount: groups[key],
//         color: '#F44336'
//       })));

//       // 9. Yearly Graph Processing
//       const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
//       const combinedLabels = [];
//       const combinedData = [];
//       const barColors = [];

//       const yearlyIncValues = new Array(12).fill(0);
//       const yearlyExpValues = new Array(12).fill(0);

//       myIncome.forEach(inc => {
//         const dStr = inc.Date || inc.date || inc.CreatedAt || inc.createdAt;
//         const m = getMonthFromDate(dStr);
//         const y = getYearFromDate(dStr);
//         if (m >= 0 && (mode === 'Yearly' ? y === monthValue : y === new Date().getFullYear())) {
//           yearlyIncValues[m] += parseFloat(inc.Amount || inc.amount || 0);
//         }
//       });

//       allCombinedExpenses.forEach(exp => {
//         const m = getMonthFromDate(exp.Date);
//         const y = getYearFromDate(exp.Date);
//         if (m >= 0 && (mode === 'Yearly' ? y === monthValue : y === new Date().getFullYear())) {
//           yearlyExpValues[m] += exp.Amount;
//         }
//       });

//       for (let i = 0; i < 12; i++) {
//         combinedLabels.push(`${months[i]} (I)`, `${months[i]} (E)`);
//         combinedData.push(yearlyIncValues[i]);
//         combinedData.push(yearlyExpValues[i]);
//         barColors.push('#4CAF50');
//         barColors.push('#F44336');
//       }

//       setYearlyGraphData({
//         labels: combinedLabels,
//         datasets: [
//           {
//             data: combinedData,
//             colors: barColors.map(color => (opacity = 1) => color) 
//           }
//         ]
//       });

//     } catch (error) {
//       console.error("Fetch Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, [monthValue, mode]);

//   const getSelectedLabel = () => {
//     const activeList = mode === 'Monthly' ? monthsList : yearsList;
//     const found = activeList.find(i => i.value === monthValue);
//     return found ? found.label : 'Select Period';
//   };

//   if (loading && !modalVisible) {
//     return <View style={styles.loader}><ActivityIndicator size="large" color="#5A35F0" /></View>;
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView 
//         nestedScrollEnabled={true} 
//         keyboardShouldPersistTaps="handled"
//         contentContainerStyle={{ paddingBottom: 40 }}
//       >
//         <View style={styles.header}>
//           <Text style={styles.title}>Reports (Family & Self)</Text>

//           <View style={styles.toggle}>
//             <TouchableOpacity style={[styles.toggleBtn, mode === 'Monthly' && styles.activeToggle]} onPress={() => setMode('Monthly')}>
//               <Text style={mode === 'Monthly' ? styles.activeText : styles.inactiveText}>Monthly</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={[styles.toggleBtn, mode === 'Yearly' && styles.activeToggle]} onPress={() => setMode('Yearly')}>
//               <Text style={mode === 'Yearly' ? styles.activeText : styles.inactiveText}>Yearly</Text>
//             </TouchableOpacity>
//           </View>

//           <TouchableOpacity style={styles.dropdownButton} onPress={() => setModalVisible(true)}>
//             <Text style={styles.dropdownButtonText}>{getSelectedLabel()}</Text>
//             <Text style={styles.dropdownArrow}>▼</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={styles.summaryRow}>
//           <View style={[styles.summaryBox, { backgroundColor: '#4CAF50' }]}>
//             <Text style={styles.summaryText}>Total Income</Text>
//             <Text style={styles.summaryAmount}>Rs {totalIncome.toLocaleString()}</Text>
//           </View>
//           <View style={[styles.summaryBox, { backgroundColor: '#F44336' }]}>
//             <Text style={styles.summaryText}>Total Expense</Text>
//             <Text style={styles.summaryAmount}>Rs {totalExpense.toLocaleString()}</Text>
//           </View>
//         </View>

//         {mode === 'Yearly' && (
//           <View style={styles.chartContainer}>
//             <Text style={styles.sectionTitle}>Yearly Overview</Text>
            
//             <View style={styles.legendRow}>
//               <View style={styles.legendItem}>
//                 <View style={[styles.dot, { backgroundColor: '#4CAF50' }]} />
//                 <Text style={styles.legendText}>Income (I)</Text>
//               </View>
//               <View style={styles.legendItem}>
//                 <View style={[styles.dot, { backgroundColor: '#F44336' }]} />
//                 <Text style={styles.legendText}>Expense (E)</Text>
//               </View>
//             </View>

//             <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//               <BarChart
//                 data={yearlyGraphData}
//                 width={screenWidth * 3.5}
//                 height={250}
//                 chartConfig={chartConfig}
//                 style={{ borderRadius: 15, marginVertical: 10 }}
//                 fromZero={true}
//                 flatColor={true}
//                 withInnerLines={true}
//                 showValuesOnTopOfBars={true}
//                 withCustomBarColorFromData={true}
//               />
//             </ScrollView>
//           </View>
//         )}

//         {mode === 'Monthly' && (
//           <View style={{ marginTop: 10 }}>
//             <Text style={styles.sectionTitle}>Expense Breakdown (Self + Family)</Text>
//             {expenseBreakdown.map((item, index) => (
//               <View key={index} style={styles.item}>
//                 <View style={styles.row}>
//                   <Text style={styles.name}>{item.name}</Text>
//                   <Text style={styles.value}>Rs {item.amount.toLocaleString()}</Text>
//                 </View>
//                 <View style={styles.barBg}>
//                   <View style={[styles.barFill, { width: `${totalExpense > 0 ? (item.amount / totalExpense) * 100 : 0}%`, backgroundColor: '#F44336' }]} />
//                 </View>
//               </View>
//             ))}
//             {expenseBreakdown.length === 0 && <Text style={styles.noData}>No data for this month.</Text>}
//           </View>
//         )}
//       </ScrollView>

//       <Modal
//         visible={modalVisible}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setModalVisible(false)}
//       >
//         <TouchableOpacity 
//           style={styles.modalOverlay} 
//           activeOpacity={1} 
//           onPress={() => setModalVisible(false)}
//         >
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Select {mode === 'Monthly' ? 'Month' : 'Year'}</Text>
//             <ScrollView style={{ maxHeight: 350 }} showsVerticalScrollIndicator={true}>
//               {items.map((item) => (
//                 <TouchableOpacity
//                   key={item.value}
//                   style={[
//                     styles.modalItem,
//                     monthValue === item.value && styles.selectedModalItem
//                   ]}
//                   onPress={() => {
//                     setMonthValue(item.value);
//                     setModalVisible(false);
//                   }}
//                 >
//                   <Text style={[
//                     styles.modalItemText,
//                     monthValue === item.value && styles.selectedModalItemText
//                   ]}>
//                     {item.label}
//                   </Text>
//                 </TouchableOpacity>
//               ))}
//             </ScrollView>
//             <TouchableOpacity 
//               style={styles.closeBtn} 
//               onPress={() => setModalVisible(false)}
//             >
//               <Text style={styles.closeBtnText}>Cancel</Text>
//             </TouchableOpacity>
//           </View>
//         </TouchableOpacity>
//       </Modal>
//     </SafeAreaView>
//   );
// }

// const chartConfig = {
//   backgroundColor: '#fff',
//   backgroundGradientFrom: '#fff',
//   backgroundGradientTo: '#fff',
//   decimalPlaces: 0,
//   color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
//   labelColor: () => '#333',
//   barPercentage: 0.6,
//   propsForLabels: {
//     fontSize: 10,
//   }
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   header: { paddingHorizontal: 20, paddingTop: 10 },
//   title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
//   toggle: { flexDirection: 'row', backgroundColor: '#ddd', borderRadius: 25, marginTop: 15, overflow: 'hidden' },
//   toggleBtn: { flex: 1, padding: 12, alignItems: 'center' },
//   activeToggle: { backgroundColor: '#5A35F0' },
//   activeText: { color: '#fff', fontWeight: 'bold' },
//   inactiveText: { color: '#666' },
  
//   dropdownButton: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 10,
//     padding: 15,
//     marginTop: 15,
//     elevation: 2,
//   },
//   dropdownButtonText: { fontSize: 16, color: '#333', fontWeight: '600' },
//   dropdownArrow: { fontSize: 12, color: '#666' },

//   summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 15 },
//   summaryBox: { width: '48%', padding: 20, borderRadius: 15, elevation: 3 },
//   summaryText: { color: '#fff', fontSize: 13, opacity: 0.9 },
//   summaryAmount: { color: '#fff', fontWeight: 'bold', fontSize: 18, marginTop: 5 },
//   sectionTitle: { margin: 15, fontSize: 18, fontWeight: 'bold', color: '#333' },
//   item: { marginHorizontal: 15, marginVertical: 10 },
//   row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
//   name: { fontWeight: '600', color: '#444' },
//   value: { color: '#666', fontWeight: 'bold' },
//   barBg: { height: 10, backgroundColor: '#e0e0e0', borderRadius: 5 },
//   barFill: { height: 10, borderRadius: 5 },
//   chartContainer: { margin: 15, backgroundColor: '#fff', padding: 15, borderRadius: 20, elevation: 2 },
//   legendRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 10 },
//   legendItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 10 },
//   dot: { width: 10, height: 10, borderRadius: 5, marginRight: 5 },
//   legendText: { fontSize: 12, color: '#666' },
//   noData: { textAlign: 'center', marginTop: 30, color: '#999', fontSize: 16 },

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContent: {
//     width: '85%',
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     padding: 20,
//     elevation: 10,
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333',
//     marginBottom: 15,
//     textAlign: 'center',
//   },
//   modalItem: {
//     paddingVertical: 12,
//     paddingHorizontal: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#f0f0f0',
//   },
//   selectedModalItem: {
//     backgroundColor: '#5A35F0',
//     borderRadius: 8,
//   },
//   modalItemText: {
//     fontSize: 16,
//     color: '#333',
//     textAlign: 'center',
//   },
//   selectedModalItemText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   closeBtn: {
//     marginTop: 15,
//     padding: 12,
//     backgroundColor: '#ddd',
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   closeBtnText: {
//     color: '#333',
//     fontWeight: 'bold',
//   }
// });



import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  ActivityIndicator,
  Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BarChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

const monthsList = [
  { label: 'January', value: 0 },
  { label: 'February', value: 1 },
  { label: 'March', value: 2 },
  { label: 'April', value: 3 },
  { label: 'May', value: 4 },
  { label: 'June', value: 5 },
  { label: 'July', value: 6 },
  { label: 'August', value: 7 },
  { label: 'September', value: 8 },
  { label: 'October', value: 9 },
  { label: 'November', value: 10 },
  { label: 'December', value: 11 },
];

const yearsList = [
  { label: '2024', value: 2024 }, { label: '2025', value: 2025 },
  { label: '2026', value: 2026 }, { label: '2027', value: 2027 },
  { label: '2028', value: 2028 }, { label: '2029', value: 2029 },
  { label: '2030', value: 2030 },
];

export default function ReportsScreen({ route }) {
  const user = route.params?.user;
  const userId = user?.uid || user?.UID || user?.Id || user?.id || route.params?.uid || 1;

  const [mode, setMode] = useState('Monthly');
  const [loading, setLoading] = useState(true);

  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [expenseBreakdown, setExpenseBreakdown] = useState([]);
  const [yearlyGraphData, setYearlyGraphData] = useState({
    labels: [],
    datasets: [{ data: [] }]
  });

  const [monthValue, setMonthValue] = useState(new Date().getMonth());
  const [items, setItems] = useState(monthsList);
  const [modalVisible, setModalVisible] = useState(false);

  const API_BASE = "http://192.168.43.126:5007/api";

  useEffect(() => {
    if (mode === 'Monthly') {
      setItems(monthsList);
      setMonthValue(new Date().getMonth());
    } else {
      setItems(yearsList);
      setMonthValue(new Date().getFullYear());
    }
  }, [mode]);

  const fetchData = async () => {
    try {
      setLoading(true);

      // 1. Fetch Income, Main Expenses & Direct Child Expenses by User ID using your new endpoint
      const [incRes, expRes, childExpRes] = await Promise.all([
        fetch(`${API_BASE}/Income`),
        fetch(`${API_BASE}/Expense`),
        fetch(`${API_BASE}/Child/Expense/ByUser/${userId}`)
      ]);

      const incData = incRes.ok ? await incRes.json() : [];
      const expData = expRes.ok ? await expRes.json() : [];
      const childExpData = childExpRes.ok ? await childExpRes.json() : [];

      console.log("Child Expenses from API:", childExpData);

      // 2. Format Main Expenses (Excluding assigned expenses)
      const myMainExpenses = expData.filter(item => {
        const itemUid = String(item.UID || item.uid || item.UserId || item.userId || item.Id || item.id || '');
        const isOwner = itemUid === String(userId);
        const assignedToUid = item.AssignedToUID || item.assignedToUID;
        const isNotAssignedToOthers = !assignedToUid || assignedToUid == 0;
        return isOwner && isNotAssignedToOthers;
      }).map(item => ({
        Category: item.Category || item.category || 'Others',
        Amount: parseFloat(item.Amount || item.amount || 0),
        Date: item.Date || item.date || item.CreatedAt || item.createdAt
      }));

      // 3. Format Child Expenses (Categorizing them neatly as 'Child Expense' or individual components)
      const formattedChildExpenses = Array.isArray(childExpData) ? childExpData.map(cExp => ({
        Category: 'Child Expense', // Ya aap yahan SchoolFee / VanFee bhi alag kar sakte hain
        Amount: parseFloat(cExp.TotalAmount || cExp.totalAmount || cExp.Amount || cExp.amount || 0),
        Date: cExp.PayDate || cExp.payDate || cExp.SavedAt || cExp.savedAt || cExp.Date || cExp.date
      })) : [];

      const allCombinedExpenses = [...myMainExpenses, ...formattedChildExpenses];

      // 4. Filter User Income
      const myIncome = incData.filter(item => {
        const itemUid = String(item.UID || item.uid || item.UserId || item.userId || item.Id || item.id || '');
        return itemUid === String(userId);
      });

      const getMonthFromDate = (dateStr) => {
        if (!dateStr) return -1;
        const d = new Date(dateStr);
        return isNaN(d.getTime()) ? -1 : d.getMonth();
      };

      const getYearFromDate = (dateStr) => {
        if (!dateStr) return -1;
        const d = new Date(dateStr);
        return isNaN(d.getTime()) ? -1 : d.getFullYear();
      };

      // 5. Monthly / Yearly Filters
      const currentIncome = myIncome.filter(inc => {
        const dStr = inc.Date || inc.date || inc.CreatedAt || inc.createdAt;
        return mode === 'Monthly' ? getMonthFromDate(dStr) === monthValue : getYearFromDate(dStr) === monthValue;
      });

      const currentExpenses = allCombinedExpenses.filter(exp => {
        return mode === 'Monthly' ? getMonthFromDate(exp.Date) === monthValue : getYearFromDate(exp.Date) === monthValue;
      });

      const mIncomeSum = currentIncome.reduce((sum, item) => sum + parseFloat(item.Amount || item.amount || 0), 0);
      const mExpenseSum = currentExpenses.reduce((sum, item) => sum + item.Amount, 0);

      setTotalIncome(mIncomeSum);
      setTotalExpense(mExpenseSum);

      // 6. Expense Breakdown by Category
      const groups = currentExpenses.reduce((acc, item) => {
        const cat = item.Category || "Others";
        acc[cat] = (acc[cat] || 0) + item.Amount;
        return acc;
      }, {});

      setExpenseBreakdown(Object.keys(groups).map((key) => ({
        name: key,
        amount: groups[key],
        color: '#F44336'
      })));

      // 7. Yearly Graph Processing
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const combinedLabels = [];
      const combinedData = [];
      const barColors = [];

      const yearlyIncValues = new Array(12).fill(0);
      const yearlyExpValues = new Array(12).fill(0);

      myIncome.forEach(inc => {
        const dStr = inc.Date || inc.date || inc.CreatedAt || inc.createdAt;
        const m = getMonthFromDate(dStr);
        const y = getYearFromDate(dStr);
        if (m >= 0 && (mode === 'Yearly' ? y === monthValue : y === new Date().getFullYear())) {
          yearlyIncValues[m] += parseFloat(inc.Amount || inc.amount || 0);
        }
      });

      allCombinedExpenses.forEach(exp => {
        const m = getMonthFromDate(exp.Date);
        const y = getYearFromDate(exp.Date);
        if (m >= 0 && (mode === 'Yearly' ? y === monthValue : y === new Date().getFullYear())) {
          yearlyExpValues[m] += exp.Amount;
        }
      });

      for (let i = 0; i < 12; i++) {
        combinedLabels.push(`${months[i]} (I)`, `${months[i]} (E)`);
        combinedData.push(yearlyIncValues[i]);
        combinedData.push(yearlyExpValues[i]);
        barColors.push('#4CAF50');
        barColors.push('#F44336');
      }

      setYearlyGraphData({
        labels: combinedLabels,
        datasets: [
          {
            data: combinedData,
            colors: barColors.map(color => (opacity = 1) => color) 
          }
        ]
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

  const getSelectedLabel = () => {
    const activeList = mode === 'Monthly' ? monthsList : yearsList;
    const found = activeList.find(i => i.value === monthValue);
    return found ? found.label : 'Select Period';
  };

  if (loading && !modalVisible) {
    return <View style={styles.loader}><ActivityIndicator size="large" color="#5A35F0" /></View>;
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        nestedScrollEnabled={true} 
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Reports (Family & Self)</Text>

          <View style={styles.toggle}>
            <TouchableOpacity style={[styles.toggleBtn, mode === 'Monthly' && styles.activeToggle]} onPress={() => setMode('Monthly')}>
              <Text style={mode === 'Monthly' ? styles.activeText : styles.inactiveText}>Monthly</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.toggleBtn, mode === 'Yearly' && styles.activeToggle]} onPress={() => setMode('Yearly')}>
              <Text style={mode === 'Yearly' ? styles.activeText : styles.inactiveText}>Yearly</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.dropdownButton} onPress={() => setModalVisible(true)}>
            <Text style={styles.dropdownButtonText}>{getSelectedLabel()}</Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.summaryRow}>
          <View style={[styles.summaryBox, { backgroundColor: '#4CAF50' }]}>
            <Text style={styles.summaryText}>Total Income</Text>
            <Text style={styles.summaryAmount}>Rs {totalIncome.toLocaleString()}</Text>
          </View>
          <View style={[styles.summaryBox, { backgroundColor: '#F44336' }]}>
            <Text style={styles.summaryText}>Total Expense</Text>
            <Text style={styles.summaryAmount}>Rs {totalExpense.toLocaleString()}</Text>
          </View>
        </View>

        {mode === 'Yearly' && (
          <View style={styles.chartContainer}>
            <Text style={styles.sectionTitle}>Yearly Overview</Text>
            
            <View style={styles.legendRow}>
              <View style={styles.legendItem}>
                <View style={[styles.dot, { backgroundColor: '#4CAF50' }]} />
                <Text style={styles.legendText}>Income (I)</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.dot, { backgroundColor: '#F44336' }]} />
                <Text style={styles.legendText}>Expense (E)</Text>
              </View>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <BarChart
                data={yearlyGraphData}
                width={screenWidth * 3.5}
                height={250}
                chartConfig={chartConfig}
                style={{ borderRadius: 15, marginVertical: 10 }}
                fromZero={true}
                flatColor={true}
                withInnerLines={true}
                showValuesOnTopOfBars={true}
                withCustomBarColorFromData={true}
              />
            </ScrollView>
          </View>
        )}

        {mode === 'Monthly' && (
          <View style={{ marginTop: 10 }}>
            <Text style={styles.sectionTitle}>Expense Breakdown (Self + Family)</Text>
            {expenseBreakdown.map((item, index) => (
              <View key={index} style={styles.item}>
                <View style={styles.row}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.value}>Rs {item.amount.toLocaleString()}</Text>
                </View>
                <View style={styles.barBg}>
                  <View style={[styles.barFill, { width: `${totalExpense > 0 ? (item.amount / totalExpense) * 100 : 0}%`, backgroundColor: '#F44336' }]} />
                </View>
              </View>
            ))}
            {expenseBreakdown.length === 0 && <Text style={styles.noData}>No data for this month.</Text>}
          </View>
        )}
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select {mode === 'Monthly' ? 'Month' : 'Year'}</Text>
            <ScrollView style={{ maxHeight: 350 }} showsVerticalScrollIndicator={true}>
              {items.map((item) => (
                <TouchableOpacity
                  key={item.value}
                  style={[
                    styles.modalItem,
                    monthValue === item.value && styles.selectedModalItem
                  ]}
                  onPress={() => {
                    setMonthValue(item.value);
                    setModalVisible(false);
                  }}
                >
                  <Text style={[
                    styles.modalItemText,
                    monthValue === item.value && styles.selectedModalItemText
                  ]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity 
              style={styles.closeBtn} 
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const chartConfig = {
  backgroundColor: '#fff',
  backgroundGradientFrom: '#fff',
  backgroundGradientTo: '#fff',
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  labelColor: () => '#333',
  barPercentage: 0.6,
  propsForLabels: {
    fontSize: 10,
  }
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { paddingHorizontal: 20, paddingTop: 10 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  toggle: { flexDirection: 'row', backgroundColor: '#ddd', borderRadius: 25, marginTop: 15, overflow: 'hidden' },
  toggleBtn: { flex: 1, padding: 12, alignItems: 'center' },
  activeToggle: { backgroundColor: '#5A35F0' },
  activeText: { color: '#fff', fontWeight: 'bold' },
  inactiveText: { color: '#666' },
  
  dropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    marginTop: 15,
    elevation: 2,
  },
  dropdownButtonText: { fontSize: 16, color: '#333', fontWeight: '600' },
  dropdownArrow: { fontSize: 12, color: '#666' },

  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 15 },
  summaryBox: { width: '48%', padding: 20, borderRadius: 15, elevation: 3 },
  summaryText: { color: '#fff', fontSize: 13, opacity: 0.9 },
  summaryAmount: { color: '#fff', fontWeight: 'bold', fontSize: 18, marginTop: 5 },
  sectionTitle: { margin: 15, fontSize: 18, fontWeight: 'bold', color: '#333' },
  item: { marginHorizontal: 15, marginVertical: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  name: { fontWeight: '600', color: '#444' },
  value: { color: '#666', fontWeight: 'bold' },
  barBg: { height: 10, backgroundColor: '#e0e0e0', borderRadius: 5 },
  barFill: { height: 10, borderRadius: 5 },
  chartContainer: { margin: 15, backgroundColor: '#fff', padding: 15, borderRadius: 20, elevation: 2 },
  legendRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 10 },
  legendItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 10 },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 5 },
  legendText: { fontSize: 12, color: '#666' },
  noData: { textAlign: 'center', marginTop: 30, color: '#999', fontSize: 16 },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalItem: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  selectedModalItem: {
    backgroundColor: '#5A35F0',
    borderRadius: 8,
  },
  modalItemText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  selectedModalItemText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  closeBtn: {
    marginTop: 15,
    padding: 12,
    backgroundColor: '#ddd',
    borderRadius: 10,
    alignItems: 'center',
  },
  closeBtnText: {
    color: '#333',
    fontWeight: 'bold',
  }
});