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
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import { useIsFocused } from '@react-navigation/native';

// const screenHeight = Dimensions.get('window').height;

// export default function Dashboard({ navigation, route }) {
//   const isFocused = useIsFocused();
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || 1;

//   const [loading, setLoading] = useState(true);
//   const [income, setIncome] = useState(0);
//   const [expense, setExpense] = useState(0);
//   const [childExpenseTotal, setChildExpenseTotal] = useState(0);
//   const [balance, setBalance] = useState(0);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const fetchDashboardData = async () => {
//     try {
//       // 1. Pehle user ke saare children fetch karein taake har child ke expenses mil sakein
//       const childrenRes = await fetch(`${API_BASE}/Child/byUser/${userId}`);
//       let childrenData = [];
//       if (childrenRes.ok) {
//         childrenData = await childrenRes.json();
//       }

//       // 2. Saari APIs ko aik sath call karein (Income, Expense, aur saare Children ke Expenses)
//       const childExpensePromises = childrenData.map(child => 
//         fetch(`${API_BASE}/Child/Expense/${child.CID || child.cid || child.id}`).then(res => res.ok ? res.json() : [])
//       );

//       const [incRes, expRes, ...childExpensesResults] = await Promise.all([
//         fetch(`${API_BASE}/Income`),
//         fetch(`${API_BASE}/Expense`),
//         ...childExpensePromises
//       ]);

//       const incData = await incRes.json();
//       const expData = await expRes.json();

//       // Calculate Total Income for this user
//       const totalInc = incData
//         .filter(item => (item.UID || item.uid) == userId)
//         .reduce((sum, item) => sum + parseFloat(item.Amount || item.amount || 0), 0);

//       // Calculate Total Regular Expense for this user
//       const totalExp = expData
//         .filter(item => (item.UID || item.uid) == userId)
//         .reduce((sum, item) => sum + parseFloat(item.Amount || item.amount || 0), 0);

//       // Calculate Total Child Expenses for this user's children
//       let totalChildExp = 0;
//       childExpensesResults.forEach(childExpList => {
//         childExpList.forEach(item => {
//           if ((item.UID || item.uid) == userId) {
//             totalChildExp += parseFloat(item.TotalAmount || item.totalAmount || 0);
//           }
//         });
//       });

//       setIncome(totalInc);
//       setExpense(totalExp + totalChildExp); // Regular expenses + Child expenses total combine kar diye hain
//       setChildExpenseTotal(totalChildExp);
//       setBalance(totalInc - (totalExp + totalChildExp)); // 🔥 Remaining Balance mein se Child Expense bhi minus ho gaya
//     } catch (error) {
//       console.log("Dashboard Fetch Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (isFocused) {
//       fetchDashboardData();
//     }
//   }, [isFocused]);

//   const currentMonthName = new Date().toLocaleString('default', { month: 'long' });
//   const currentYear = new Date().getFullYear();

//   return (
//     <View style={styles.container}>
//       {/* 🔥 HEADER */}
//       <View style={styles.header}>
//         <Text style={styles.welcomeText}>
//           Welcome, {user?.name || user?.Name || 'Guest'}{'\n'}
//         </Text>

//         <View style={styles.balanceContainer}>
//           <Text style={styles.balanceLabel}>Remaining balance</Text>
//           {loading ? (
//             <ActivityIndicator color="#fff" />
//           ) : (
//             <Text style={styles.balanceAmount}>Rs {balance.toLocaleString()}</Text>
//           )}
//           <Text style={styles.balanceMonth}>for {currentMonthName} {currentYear}</Text>
//         </View>

//         <View style={styles.row}>
//           {miniCard("Monthly income", `Rs ${income.toLocaleString()}`, "trending-up", "green")}
//           {miniCard("Monthly expense", `Rs ${expense.toLocaleString()}`, "trending-down", "red")}
//         </View>
//       </View>

//       {/* 🔥 BODY */}
//       <ScrollView style={styles.body}>
//         <Text style={styles.sectionTitle}>Quick Actions</Text>

//         <View style={styles.grid}>
//           {actionCard("Add income", "add", () => navigation.navigate('AddIncome', { user }))}
//           {actionCard("Add expense", "remove", () => navigation.navigate('AddExpense', { user }))}
//           {actionCard("Income List", "list", () => navigation.navigate('IncomeList', { user }))}
//           {actionCard("Expense List", "format-list-bulleted", () => navigation.navigate('ExpenseList', { user }))}
//           {actionCard("Add Family", "people", () => navigation.navigate('AddFamilyMember', { user }))}
//           {actionCard("View Reports", "bar-chart", () => navigation.navigate('Reports', { user }))}
//         </View>
//       </ScrollView>
//     </View>
//   );
// }

// /* 🔥 COMPONENTS */
// const miniCard = (title, amount, icon, color) => (
//   <View style={styles.miniCard}>
//     <View style={[
//       styles.iconCircle,
//       { backgroundColor: color === 'green' ? '#d4f8d4' : '#ffd6d6' }
//     ]}>
//       <Icon name={icon} size={14} color={color === 'green' ? 'green' : 'red'} />
//     </View>
//     <Text style={styles.miniTitle}>{title}</Text>
//     <Text style={styles.miniAmount}>{amount}</Text>
//   </View>
// );

// const actionCard = (title, icon, onPress) => (
//   <TouchableOpacity style={styles.card} onPress={onPress}>
//     <View style={styles.actionIconCircle}>
//       <Icon name={icon} size={26} color="#3D79FD" />
//     </View>
//     <Text style={styles.cardText}>{title}</Text>
//   </TouchableOpacity>
// );

// /* 🔥 STYLES */
// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F8F9FE' },
//   header: {
//     height: screenHeight * 0.40,
//     backgroundColor: '#3D79FD',
//     padding: 25,
//     borderBottomLeftRadius: 40,
//     borderBottomRightRadius: 40,
//     justifyContent: 'space-between',
//     elevation: 10
//   },
//   welcomeText: { color: '#fff', fontSize: 18, fontWeight: '300' },
//   balanceContainer: { alignItems: 'center' },
//   balanceLabel: { color: '#E0E0E0', fontSize: 14 },
//   balanceAmount: { color: '#fff', fontSize: 36, fontWeight: 'bold' },
//   balanceMonth: { color: '#E0E0E0', fontSize: 12, marginTop: 5 },
//   row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
//   miniCard: { width: '47%', backgroundColor: '#fff', borderRadius: 20, padding: 12, elevation: 5 },
//   iconCircle: { width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
//   miniTitle: { fontSize: 11, color: '#777', marginTop: 8 },
//   miniAmount: { fontSize: 14, fontWeight: 'bold', color: '#333' },
//   body: { flex: 1, padding: 20 },
//   sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333',marginBottom: 15 },
//   grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
//   card: {
//     width: '48%',
//     height: 110,
//     backgroundColor: '#fff',
//     borderRadius: 22,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 15,
//     elevation: 3,
//     borderWidth: 1,
//     borderColor: '#F0F0F0'
//   },
//   actionIconCircle: {
//     width: 50,
//     height: 50,
//     backgroundColor: '#F0F4FF',
//     borderRadius: 25,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 5
//   },
//   cardText: { fontSize: 13, fontWeight: '600', color: '#444' }
// });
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
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useIsFocused } from '@react-navigation/native';

const screenHeight = Dimensions.get('window').height;

export default function Dashboard({ navigation, route }) {
  const isFocused = useIsFocused();
  const user = route.params?.user;
  const userId = user?.uid || user?.UID || 1;

  const [loading, setLoading] = useState(true);
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);
  const [balance, setBalance] = useState(0);

  const API_BASE = "http://192.168.43.126:5007/api";

  const fetchDashboardData = async () => {
    try {
      // 1. Fetch children to include child expenses
      const childrenRes = await fetch(`${API_BASE}/Child/byUser/${userId}`);
      let childrenData = [];
      if (childrenRes.ok) {
        childrenData = await childrenRes.json();
      }

      const childExpensePromises = childrenData.map(child => 
        fetch(`${API_BASE}/Child/Expense/${child.CID || child.cid || child.id}`).then(res => res.ok ? res.json() : [])
      );

      const [incRes, expRes, ...childExpensesResults] = await Promise.all([
        fetch(`${API_BASE}/Income`),
        fetch(`${API_BASE}/Expense`),
        ...childExpensePromises
      ]);

      const incData = await incRes.json();
      const expData = await expRes.json();

      // Total Income
      const totalInc = incData
        .filter(item => (item.UID || item.uid) == userId)
        .reduce((sum, item) => sum + parseFloat(item.Amount || item.amount || 0), 0);

      // Total Regular Expenses (Includes Zakat since it's saved as an Expense now)
      const totalExp = expData
        .filter(item => (item.UID || item.uid) == userId)
        .reduce((sum, item) => sum + parseFloat(item.Amount || item.amount || 0), 0);

      // Total Child Expenses
      let totalChildExp = 0;
      childExpensesResults.forEach(childExpList => {
        childExpList.forEach(item => {
          if ((item.UID || item.uid) == userId) {
            totalChildExp += parseFloat(item.TotalAmount || item.totalAmount || 0);
          }
        });
      });

      const combinedExpense = totalExp + totalChildExp;

      setIncome(totalInc);
      setExpense(combinedExpense);
      setBalance(totalInc - combinedExpense);
    } catch (error) {
      console.log("Dashboard Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isFocused) {
      fetchDashboardData();
    }
  }, [isFocused]);

  const currentMonthName = new Date().toLocaleString('default', { month: 'long' });
  const currentYear = new Date().getFullYear();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>
          Welcome, {user?.name || user?.Name || 'Guest'}{'\n'}
        </Text>

        <View style={styles.balanceContainer}>
          <Text style={styles.balanceLabel}>Remaining balance</Text>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.balanceAmount}>Rs {balance.toLocaleString()}</Text>
          )}
          <Text style={styles.balanceMonth}>for {currentMonthName} {currentYear}</Text>
        </View>

        <View style={styles.row}>
          {miniCard("Monthly income", `Rs ${income.toLocaleString()}`, "trending-up", "green")}
          {miniCard("Monthly expense", `Rs ${expense.toLocaleString()}`, "trending-down", "red")}
        </View>
      </View>

      <ScrollView style={styles.body}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <View style={styles.grid}>
          {actionCard("Add income", "add", () => navigation.navigate('AddIncome', { user }))}
          {actionCard("Add expense", "remove", () => navigation.navigate('AddExpense', { user }))}
          {actionCard("Income List", "list", () => navigation.navigate('IncomeList', { user }))}
          {actionCard("Expense List", "format-list-bulleted", () => navigation.navigate('ExpenseList', { user }))}
          {actionCard("Add Family", "people", () => navigation.navigate('AddFamilyMember', { user }))}
          {actionCard("View Reports", "bar-chart", () => navigation.navigate('Reports', { user }))}
        </View>
      </ScrollView>
    </View>
  );
}

const miniCard = (title, amount, icon, color) => (
  <View style={styles.miniCard}>
    <View style={[
      styles.iconCircle,
      { backgroundColor: color === 'green' ? '#d4f8d4' : '#ffd6d6' }
    ]}>
      <Icon name={icon} size={14} color={color === 'green' ? 'green' : 'red'} />
    </View>
    <Text style={styles.miniTitle}>{title}</Text>
    <Text style={styles.miniAmount}>{amount}</Text>
  </View>
);

const actionCard = (title, icon, onPress) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    <View style={styles.actionIconCircle}>
      <Icon name={icon} size={26} color="#3D79FD" />
    </View>
    <Text style={styles.cardText}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FE' },
  header: {
    height: screenHeight * 0.40,
    backgroundColor: '#3D79FD',
    padding: 25,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    justifyContent: 'space-between',
    elevation: 10
  },
  welcomeText: { color: '#fff', fontSize: 18, fontWeight: '300' },
  balanceContainer: { alignItems: 'center' },
  balanceLabel: { color: '#E0E0E0', fontSize: 14 },
  balanceAmount: { color: '#fff', fontSize: 36, fontWeight: 'bold' },
  balanceMonth: { color: '#E0E0E0', fontSize: 12, marginTop: 5 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  miniCard: { width: '47%', backgroundColor: '#fff', borderRadius: 20, padding: 12, elevation: 5 },
  iconCircle: { width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  miniTitle: { fontSize: 11, color: '#777', marginTop: 8 },
  miniAmount: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  body: { flex: 1, padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: {
    width: '48%',
    height: 110,
    backgroundColor: '#fff',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F0F0'
  },
  actionIconCircle: {
    width: 50,
    height: 50,
    backgroundColor: '#F0F4FF',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5
  },
  cardText: { fontSize: 13, fontWeight: '600', color: '#444' }
});