// import React, { useState, useEffect } from 'react'; 
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   ActivityIndicator, 
//   Alert
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/MaterialIcons';

// export default function ExpensesListScreen({ navigation, route }) {
//   // 🔥 Login user ki ID nikalna
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid;

//   const [expenseData, setExpenseData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const fetchExpenses = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch("http://192.168.43.126:5007/api/Expense");
//       if (response.ok) {
//         const data = await response.json();
        
//         // 🔥 Sirf login user ke expenses filter karna
//         const filteredData = data.filter(item => (item.uid || item.UID) == userId);
//         setExpenseData(filteredData);
//       } else {
//         Alert.alert("Error", "Failed to fetch expenses");
//       }
//     } catch (error) {
//       console.log("Fetch Error:", error);
//       Alert.alert("Error", "API not reachable ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const unsubscribe = navigation.addListener('focus', () => {
//       fetchExpenses();
//     });
//     return unsubscribe;
//   }, [navigation, userId]);

//   // 🔥 Total Expense ab sirf filtered data ka hi calculate hoga
//   const totalExpense = expenseData.reduce((sum, item) => sum + (item.amount || item.Amount || 0), 0);

//   const getIcon = (category) => {
//     switch (category) {
//       case 'Medical': return 'favorite';
//       case 'Grocery': return 'shopping-cart';
//       case 'Gas': return 'local-fire-department';
//       case 'Water': return 'water-drop';
//       case 'Electricity': return 'bolt';
//       case 'Rent': return 'home';
//       default: return 'payments';
//     }
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <ScrollView style={styles.container}>

//         {/* HEADER */}
//         <LinearGradient colors={['#4A6CF7', '#3F51B5']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Expenses</Text>
//         </LinearGradient>

//         {/* LIST OR LOADING */}
//         <View style={styles.listContainer}>
//           {loading ? (
//             <ActivityIndicator size="large" color="#4A6CF7" style={{ marginTop: 20 }} />
//           ) : (
//             expenseData.map((item, index) => (
//               <View key={item.eid || item.EID || index} style={styles.card}>
//                 <Icon name={getIcon(item.category || item.Category)} size={28} color="#000" />
                
//                 <View style={styles.textContainer}>
//                   <Text style={styles.itemTitle}>{item.category || item.Category}</Text>
//                   <Text style={styles.date}>
//                     {new Date(item.date || item.Date).toLocaleDateString()}
//                   </Text>
//                   {(item.description || item.Description) ? (
//                     <Text style={styles.desc}>{item.description || item.Description}</Text>
//                   ) : null}
//                 </View>

//                 <Text style={styles.amount}>
//                   -Rs {(item.amount || item.Amount || 0).toLocaleString()}
//                 </Text>
//               </View>
//             ))
//           )}

//           {/* TOTAL */}
//           {!loading && expenseData.length > 0 && (
//             <View style={styles.totalCard}>
//               <Text style={styles.totalText}>Total Expenses</Text>
//               <Text style={styles.totalAmount}>
//                 -Rs {totalExpense.toLocaleString()}
//               </Text>
//             </View>
//           )}
          
//           {!loading && expenseData.length === 0 && (
//             <Text style={{textAlign: 'center', marginTop: 20, color: '#888'}}>No expenses recorded yet.</Text>
//           )}
          
//           <View style={{ height: 100 }} />
//         </View>
//       </ScrollView>

//       {/* ADD BUTTON - Passing context forward */}
//       <TouchableOpacity 
//         style={styles.fab}
//         onPress={() => navigation.navigate('AddExpense', { user: user, uid: userId })}
//       >
//         <Text style={styles.fabText}>+</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 10 },
//   listContainer: { marginTop: 10 },
//   card: {
//     backgroundColor: '#fff',
//     margin: 10,
//     padding: 15,
//     borderRadius: 15,
//     flexDirection: 'row',
//     alignItems: 'center',
//     elevation: 3
//   },
//   textContainer: { flex: 1, marginLeft: 10 },
//   itemTitle: { fontSize: 18, fontWeight: 'bold', color: '#000' },
//   date: { color: '#777', marginTop: 2, fontSize: 12 },
//   desc: { color: '#888', fontSize: 13, fontStyle: 'italic' },
//   amount: { color: 'red', fontWeight: 'bold' },
//   totalCard: {
//     backgroundColor: '#fff',
//     margin: 10,
//     padding: 15,
//     borderRadius: 15,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     elevation: 3,
//   },
//   totalText: { fontSize: 16, fontWeight: 'bold', color: '#555' },
//   totalAmount: { color: 'red', fontWeight: 'bold' },
//   fab: {
//     position: 'absolute',
//     bottom: 30,
//     right: 25,
//     backgroundColor: '#4CAF50',
//     width: 65,
//     height: 65,
//     borderRadius: 32.5,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 8,
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowRadius: 5,
//     shadowOffset: { width: 0, height: 2 }
//   },
//   fabText: { color: '#fff', fontSize: 35, fontWeight: 'bold' }
// });
// import React, { useState, useCallback } from 'react'; 
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   ActivityIndicator, 
//   Alert
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import { useFocusEffect } from '@react-navigation/native';

// export default function ExpensesListScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid;

//   const [expenseData, setExpenseData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const fetchAllExpenses = async () => {
//     try {
//       setLoading(true);

//       // 1. General Expenses fetch karein
//       const generalRes = await fetch(`${API_BASE}/Expense`);
//       let generalList = [];
//       if (generalRes.ok) {
//         const data = await generalRes.json();
//         generalList = data
//           .filter(item => String(item.uid || item.UID) === String(userId))
//           .map(item => ({
//             id: String(item.eid || item.EID || Math.random()),
//             category: item.category || item.Category || 'General',
//             date: item.date || item.Date,
//             description: item.description || item.Description || '',
//             amount: parseFloat(item.amount || item.Amount) || 0,
//             type: 'general'
//           }));
//       }

//       // 2. Fetch Children to map CID -> Name
//       let childrenMap = {};
//       try {
//         const childrenRes = await fetch(`${API_BASE}/Child/byUser/${userId}`);
//         if (childrenRes.ok) {
//           const childrenData = await childrenRes.json();
//           childrenData.forEach(c => {
//             const cId = c.cid || c.CID;
//             const cName = c.name || c.Name;
//             childrenMap[cId] = cName;
//           });
//         }
//       } catch (err) {
//         console.log("Error fetching children list:", err);
//       }

//       // 3. Child Expenses Fetch Karein
//       let childExpensesList = [];
//       try {
//         const childExpRes = await fetch(`${API_BASE}/Child/Expense/ByUser/${userId}`);
//         if (childExpRes.ok) {
//           const childData = await childExpRes.json();
//           childExpensesList = childData.map(item => {
//             const childId = item.cid || item.CID;
//             const childName = childrenMap[childId] || 'Child';
            
//             return {
//               id: String(item.expenseID || item.ExpenseID || Math.random()),
//               category: `Child Expense (${childName})`,
//               date: item.payDate || item.PayDate || item.startDate || item.StartDate,
//               description: `School: ${item.schoolFee || item.SchoolFee || 0} | Van: ${item.vanFee || item.VanFee || 0}`,
//               amount: parseFloat(item.totalAmount || item.TotalAmount) || 0,
//               type: 'child'
//             };
//           });
//         }
//       } catch (err) {
//         console.log("Child expenses fetch sub-error:", err);
//       }

//       const combined = [...generalList, ...childExpensesList];
//       setExpenseData(combined);

//     } catch (error) {
//       console.log("Fetch Error:", error);
//       Alert.alert("Error", "API not reachable ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // FIX: useFocusEffect prevents infinite re-render loops on screen focus
//   useFocusEffect(
//     useCallback(() => {
//       fetchAllExpenses();
//     }, [userId])
//   );

//   const totalExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);

//   const getIcon = (category) => {
//     if (category.includes('Child')) return 'school';
//     switch (category) {
//       case 'Medical': return 'favorite';
//       case 'Grocery': return 'shopping-cart';
//       case 'Gas': return 'local-fire-department';
//       case 'Water': return 'water-drop';
//       case 'Electricity': return 'bolt';
//       case 'Rent': return 'home';
//       default: return 'payments';
//     }
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <ScrollView style={styles.container}>
//         {/* HEADER */}
//         <LinearGradient colors={['#4A6CF7', '#3F51B5']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>All Expenses</Text>
//         </LinearGradient>

//         {/* LIST OR LOADING */}
//         <View style={styles.listContainer}>
//           {loading ? (
//             <ActivityIndicator size="large" color="#4A6CF7" style={{ marginTop: 20 }} />
//           ) : (
//             expenseData.map((item, index) => (
//               <View key={item.id || index} style={styles.card}>
//                 <Icon name={getIcon(item.category)} size={28} color="#000" />
                
//                 <View style={styles.textContainer}>
//                   <Text style={styles.itemTitle}>{item.category}</Text>
//                   <Text style={styles.date}>
//                     {item.date ? new Date(item.date).toLocaleDateString() : ''}
//                   </Text>
//                   {item.description ? (
//                     <Text style={styles.desc}>{item.description}</Text>
//                   ) : null}
//                 </View>

//                 <Text style={styles.amount}>
//                   -Rs {item.amount.toLocaleString()}
//                 </Text>
//               </View>
//             ))
//           )}

//           {/* TOTAL */}
//           {!loading && expenseData.length > 0 && (
//             <View style={styles.totalCard}>
//               <Text style={styles.totalText}>Total Expenses</Text>
//               <Text style={styles.totalAmount}>
//                 -Rs {totalExpense.toLocaleString()}
//               </Text>
//             </View>
//           )}
          
//           {!loading && expenseData.length === 0 && (
//             <Text style={{textAlign: 'center', marginTop: 20, color: '#888'}}>No expenses recorded yet.</Text>
//           )}
          
//           <View style={{ height: 100 }} />
//         </View>
//       </ScrollView>

//       {/* ADD BUTTON */}
//       <TouchableOpacity 
//         style={styles.fab}
//         onPress={() => navigation.navigate('AddExpense', { user: user, uid: userId })}
//       >
//         <Text style={styles.fabText}>+</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 10 },
//   listContainer: { marginTop: 10 },
//   card: {
//     backgroundColor: '#fff',
//     margin: 10,
//     padding: 15,
//     borderRadius: 15,
//     flexDirection: 'row',
//     alignItems: 'center',
//     elevation: 3
//   },
//   textContainer: { flex: 1, marginLeft: 10 },
//   itemTitle: { fontSize: 18, fontWeight: 'bold', color: '#000' },
//   date: { color: '#777', marginTop: 2, fontSize: 12 },
//   desc: { color: '#888', fontSize: 13, fontStyle: 'italic' },
//   amount: { color: 'red', fontWeight: 'bold' },
//   totalCard: {
//     backgroundColor: '#fff',
//     margin: 10,
//     padding: 15,
//     borderRadius: 15,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     elevation: 3,
//   },
//   totalText: { fontSize: 16, fontWeight: 'bold', color: '#555' },
//   totalAmount: { color: 'red', fontWeight: 'bold' },
//   fab: {
//     position: 'absolute',
//     bottom: 30,
//     right: 25,
//     backgroundColor: '#4CAF50',
//     width: 65,
//     height: 65,
//     borderRadius: 32.5,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 8,
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowRadius: 5,
//     shadowOffset: { width: 0, height: 2 }
//   },
//   fabText: { color: '#fff', fontSize: 35, fontWeight: 'bold' }
// });
// import React, { useState, useCallback } from 'react'; 
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   ActivityIndicator, 
//   Alert
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import { useFocusEffect } from '@react-navigation/native';

// export default function ExpensesListScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || '1';

//   const [expenseData, setExpenseData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const fetchAllExpenses = async () => {
//     try {
//       setLoading(true);

//       // 1. General Expenses fetch karein
//       const generalRes = await fetch(`${API_BASE}/Expense`);
//       let generalList = [];
//       if (generalRes.ok) {
//         const data = await generalRes.json();
//         generalList = data
//           .filter(item => String(item.uid || item.UID) === String(userId))
//           .map(item => ({
//             id: `gen-${item.eid || item.EID || Math.random()}`,
//             category: item.category || item.Category || 'General',
//             date: item.date || item.Date,
//             description: item.description || item.Description || '',
//             amount: parseFloat(item.amount || item.Amount) || 0,
//             type: 'general'
//           }));
//       }

//       // 2. Fetch Children to map CID -> Name
//       let childrenMap = {};
//       try {
//         const childrenRes = await fetch(`${API_BASE}/Child/byUser/${userId}`);
//         if (childrenRes.ok) {
//           const childrenData = await childrenRes.json();
//           childrenData.forEach(c => {
//             const cId = c.cid || c.CID;
//             const cName = c.name || c.Name;
//             childrenMap[cId] = cName;
//           });
//         }
//       } catch (err) {
//         console.log("Error fetching children list:", err);
//       }

//       // 3. Child Expenses Fetch Karein
//       let childExpensesList = [];
//       try {
//         const childExpRes = await fetch(`${API_BASE}/Child/Expense/ByUser/${userId}`);
//         if (childExpRes.ok) {
//           const childData = await childExpRes.json();
//           childExpensesList = childData.map(item => {
//             const childId = item.cid || item.CID;
//             const childName = childrenMap[childId] || 'Child';
            
//             return {
//               id: `child-${item.expenseID || item.ExpenseID || Math.random()}`,
//               category: `Child Expense (${childName})`,
//               date: item.payDate || item.PayDate || item.startDate || item.StartDate,
//               description: `School: ${item.schoolFee || item.SchoolFee || 0} | Van: ${item.vanFee || item.VanFee || 0}`,
//               amount: parseFloat(item.totalAmount || item.TotalAmount) || 0,
//               type: 'child'
//             };
//           });
//         }
//       } catch (err) {
//         console.log("Child expenses fetch sub-error:", err);
//       }

//       // 4. Zakat Payments Fetch Karein (Yeh direct Zakat API se data uthayega aur expenses mein shamil karega)
//       let zakatExpensesList = [];
//       try {
//         const zakatRes = await fetch(`${API_BASE}/ZakatPayments/byUser/${userId}`);
//         if (zakatRes.ok) {
//           const zakatData = await zakatRes.json();
//           zakatExpensesList = zakatData.map(item => ({
//             id: `zakat-${item.id || Math.random()}`,
//             category: 'Zakat',
//             date: item.date || new Date().toISOString(),
//             description: `Zakat Payment Paid via ${item.method || 'App'}`,
//             amount: parseFloat(item.amount) || 0,
//             type: 'zakat'
//           }));
//         }
//       } catch (err) {
//         console.log("Zakat payments fetch sub-error:", err);
//       }

//       // Sab ko combine kar ke state mein save kar dein
//       const combined = [...generalList, ...childExpensesList, ...zakatExpensesList];
//       setExpenseData(combined);

//     } catch (error) {
//       console.log("Fetch Error:", error);
//       Alert.alert("Error", "API not reachable ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchAllExpenses();
//     }, [userId])
//   );

//   // Total expense calculate hoga jismein ab Zakat ki amount bhi shamil hogi
//   const totalExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);

//   const getIcon = (category) => {
//     if (category.includes('Child')) return 'school';
//     if (category === 'Zakat') return 'volunteer-activism';
//     switch (category) {
//       case 'Medical': return 'favorite';
//       case 'Grocery': return 'shopping-cart';
//       case 'Gas': return 'local-fire-department';
//       case 'Water': return 'water-drop';
//       case 'Electricity': return 'bolt';
//       case 'Rent': return 'home';
//       default: return 'payments';
//     }
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <ScrollView style={styles.container}>
//         {/* HEADER */}
//         <LinearGradient colors={['#4A6CF7', '#3F51B5']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>All Expenses</Text>
//         </LinearGradient>

//         {/* LIST OR LOADING */}
//         <View style={styles.listContainer}>
//           {loading ? (
//             <ActivityIndicator size="large" color="#4A6CF7" style={{ marginTop: 20 }} />
//           ) : (
//             expenseData.map((item, index) => (
//               <View key={item.id || index} style={styles.card}>
//                 <Icon name={getIcon(item.category)} size={28} color="#000" />
                
//                 <View style={styles.textContainer}>
//                   <Text style={styles.itemTitle}>{item.category}</Text>
//                   <Text style={styles.date}>
//                     {item.date ? (isNaN(Date.parse(item.date)) ? item.date : new Date(item.date).toLocaleDateString()) : ''}
//                   </Text>
//                   {item.description ? (
//                     <Text style={styles.desc}>{item.description}</Text>
//                   ) : null}
//                 </View>

//                 <Text style={styles.amount}>
//                   -Rs {item.amount.toLocaleString()}
//                 </Text>
//               </View>
//             ))
//           )}

//           {/* TOTAL */}
//           {!loading && expenseData.length > 0 && (
//             <View style={styles.totalCard}>
//               <Text style={styles.totalText}>Total Expenses</Text>
//               <Text style={styles.totalAmount}>
//                 -Rs {totalExpense.toLocaleString()}
//               </Text>
//             </View>
//           )}
          
//           {!loading && expenseData.length === 0 && (
//             <Text style={{textAlign: 'center', marginTop: 20, color: '#888'}}>No expenses recorded yet.</Text>
//           )}
          
//           <View style={{ height: 100 }} />
//         </View>
//       </ScrollView>

//       {/* ADD BUTTON */}
//       <TouchableOpacity 
//         style={styles.fab}
//         onPress={() => navigation.navigate('AddExpense', { user: user, uid: userId })}
//       >
//         <Text style={styles.fabText}>+</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 10 },
//   listContainer: { marginTop: 10 },
//   card: {
//     backgroundColor: '#fff',
//     margin: 10,
//     padding: 15,
//     borderRadius: 15,
//     flexDirection: 'row',
//     alignItems: 'center',
//     elevation: 3
//   },
//   textContainer: { flex: 1, marginLeft: 10 },
//   itemTitle: { fontSize: 18, fontWeight: 'bold', color: '#000' },
//   date: { color: '#777', marginTop: 2, fontSize: 12 },
//   desc: { color: '#888', fontSize: 13, fontStyle: 'italic' },
//   amount: { color: 'red', fontWeight: 'bold' },
//   totalCard: {
//     backgroundColor: '#fff',
//     margin: 10,
//     padding: 15,
//     borderRadius: 15,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     elevation: 3,
//   },
//   totalText: { fontSize: 16, fontWeight: 'bold', color: '#555' },
//   totalAmount: { color: 'red', fontWeight: 'bold' },
//   fab: {
//     position: 'absolute',
//     bottom: 30,
//     right: 25,
//     backgroundColor: '#4CAF50',
//     width: 65,
//     height: 65,
//     borderRadius: 32.5,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 8,
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowRadius: 5,
//     shadowOffset: { width: 0, height: 2 }
//   },
//   fabText: { color: '#fff', fontSize: 35, fontWeight: 'bold' }
// });


// import React, { useState, useCallback } from 'react'; 
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   ActivityIndicator, 
//   Alert
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import { useFocusEffect } from '@react-navigation/native';

// export default function ExpensesListScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || '1';

//   const [expenseData, setExpenseData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const fetchAllExpenses = async () => {
//     try {
//       setLoading(true);

//       // 1. General Expenses fetch karein (Sirf apne personal unassigned expenses layen)
//       const generalRes = await fetch(`${API_BASE}/Expense`);
//       let generalList = [];
//       if (generalRes.ok) {
//         const data = await generalRes.json();
//         generalList = data
//           .filter(item => {
//             const isOwner = String(item.uid || item.UID) === String(userId);
            
//             // Safe extraction of AssignedToUID
//             const assignedToUid = item.AssignedToUID || item.assignedToUID || item.AssignedTo || item.assignedTo;
            
//             // Expense sirf tab hi personal list mein dikhega jab isay kisi ko assign NA kiya gaya ho
//             const isNotAssigned = !assignedToUid || assignedToUid == 0;
            
//             return isOwner && isNotAssigned;
//           })
//           .map(item => ({
//             id: `gen-${item.eid || item.EID || Math.random()}`,
//             category: item.category || item.Category || 'General',
//             date: item.date || item.Date,
//             description: item.description || item.Description || '',
//             amount: parseFloat(item.amount || item.Amount) || 0,
//             type: 'general'
//           }));
//       }

//       // 2. Fetch Children to map CID -> Name
//       let childrenMap = {};
//       try {
//         const childrenRes = await fetch(`${API_BASE}/Child/byUser/${userId}`);
//         if (childrenRes.ok) {
//           const childrenData = await childrenRes.json();
//           childrenData.forEach(c => {
//             const cId = c.cid || c.CID;
//             const cName = c.name || c.Name;
//             childrenMap[cId] = cName;
//           });
//         }
//       } catch (err) {
//         console.log("Error fetching children list:", err);
//       }

//       // 3. Child Expenses Fetch Karein
//       let childExpensesList = [];
//       try {
//         const childExpRes = await fetch(`${API_BASE}/Child/Expense/ByUser/${userId}`);
//         if (childExpRes.ok) {
//           const childData = await childExpRes.json();
//           childExpensesList = childData.map(item => {
//             const childId = item.cid || item.CID;
//             const childName = childrenMap[childId] || 'Child';
            
//             return {
//               id: `child-${item.expenseID || item.ExpenseID || Math.random()}`,
//               category: `Child Expense (${childName})`,
//               date: item.payDate || item.PayDate || item.startDate || item.StartDate,
//               description: `School: ${item.schoolFee || item.SchoolFee || 0} | Van: ${item.vanFee || item.VanFee || 0}`,
//               amount: parseFloat(item.totalAmount || item.TotalAmount) || 0,
//               type: 'child'
//             };
//           });
//         }
//       } catch (err) {
//         console.log("Child expenses fetch sub-error:", err);
//       }

//       // 4. Zakat Payments Fetch Karein
//       let zakatExpensesList = [];
//       try {
//         const zakatRes = await fetch(`${API_BASE}/ZakatPayments/byUser/${userId}`);
//         if (zakatRes.ok) {
//           const zakatData = await zakatRes.json();
//           zakatExpensesList = zakatData.map(item => ({
//             id: `zakat-${item.id || Math.random()}`,
//             category: 'Zakat',
//             date: item.date || new Date().toISOString(),
//             description: `Zakat Payment Paid via ${item.method || 'App'}`,
//             amount: parseFloat(item.amount) || 0,
//             type: 'zakat'
//           }));
//         }
//       } catch (err) {
//         console.log("Zakat payments fetch sub-error:", err);
//       }

//       // Sab ko combine kar ke state mein save kar dein
//       const combined = [...generalList, ...childExpensesList, ...zakatExpensesList];
//       setExpenseData(combined);

//     } catch (error) {
//       console.log("Fetch Error:", error);
//       Alert.alert("Error", "API not reachable ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchAllExpenses();
//     }, [userId])
//   );

//   const totalExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);

//   const getIcon = (category) => {
//     if (category.includes('Child')) return 'school';
//     if (category === 'Zakat') return 'volunteer-activism';
//     switch (category) {
//       case 'Medical': return 'favorite';
//       case 'Grocery': return 'shopping-cart';
//       case 'Gas': return 'local-fire-department';
//       case 'Water': return 'water-drop';
//       case 'Electricity': return 'bolt';
//       case 'Rent': return 'home';
//       default: return 'payments';
//     }
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <ScrollView style={styles.container}>
//         {/* HEADER */}
//         <LinearGradient colors={['#4A6CF7', '#3F51B5']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>All Expenses</Text>
//         </LinearGradient>

//         {/* LIST OR LOADING */}
//         <View style={styles.listContainer}>
//           {loading ? (
//             <ActivityIndicator size="large" color="#4A6CF7" style={{ marginTop: 20 }} />
//           ) : (
//             expenseData.map((item, index) => (
//               <View key={item.id || index} style={styles.card}>
//                 <Icon name={getIcon(item.category)} size={28} color="#000" />
                
//                 <View style={styles.textContainer}>
//                   <Text style={styles.itemTitle}>{item.category}</Text>
//                   <Text style={styles.date}>
//                     {item.date ? (isNaN(Date.parse(item.date)) ? item.date : new Date(item.date).toLocaleDateString()) : ''}
//                   </Text>
//                   {item.description ? (
//                     <Text style={styles.desc}>{item.description}</Text>
//                   ) : null}
//                 </View>

//                 <Text style={styles.amount}>
//                   -Rs {item.amount.toLocaleString()}
//                 </Text>
//               </View>
//             ))
//           )}

//           {/* TOTAL */}
//           {!loading && expenseData.length > 0 && (
//             <View style={styles.totalCard}>
//               <Text style={styles.totalText}>Total Expenses</Text>
//               <Text style={styles.totalAmount}>
//                 -Rs {totalExpense.toLocaleString()}
//               </Text>
//             </View>
//           )}
          
//           {!loading && expenseData.length === 0 && (
//             <Text style={{textAlign: 'center', marginTop: 20, color: '#888'}}>No expenses recorded yet.</Text>
//           )}
          
//           <View style={{ height: 100 }} />
//         </View>
//       </ScrollView>

//       {/* ADD BUTTON */}
//       <TouchableOpacity 
//         style={styles.fab}
//         onPress={() => navigation.navigate('AddExpense', { user: user, uid: userId })}
//       >
//         <Text style={styles.fabText}>+</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 10 },
//   listContainer: { marginTop: 10 },
//   card: {
//     backgroundColor: '#fff',
//     margin: 10,
//     padding: 15,
//     borderRadius: 15,
//     flexDirection: 'row',
//     alignItems: 'center',
//     elevation: 3
//   },
//   textContainer: { flex: 1, marginLeft: 10 },
//   itemTitle: { fontSize: 18, fontWeight: 'bold', color: '#000' },
//   date: { color: '#777', marginTop: 2, fontSize: 12 },
//   desc: { color: '#888', fontSize: 13, fontStyle: 'italic' },
//   amount: { color: 'red', fontWeight: 'bold' },
//   totalCard: {
//     backgroundColor: '#fff',
//     margin: 10,
//     padding: 15,
//     borderRadius: 15,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     elevation: 3,
//   },
//   totalText: { fontSize: 16, fontWeight: 'bold', color: '#555' },
//   totalAmount: { color: 'red', fontWeight: 'bold' },
//   fab: {
//     position: 'absolute',
//     bottom: 30,
//     right: 25,
//     backgroundColor: '#4CAF50',
//     width: 65,
//     height: 65,
//     borderRadius: 32.5,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 8,
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowRadius: 5,
//     shadowOffset: { width: 0, height: 2 }
//   },
//   fabText: { color: '#fff', fontSize: 35, fontWeight: 'bold' }
// });



// import React, { useState, useCallback } from 'react'; 
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   ActivityIndicator, 
//   Alert
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import { useFocusEffect } from '@react-navigation/native';

// export default function ExpensesListScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || '1';

//   const [expenseData, setExpenseData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const fetchAllExpenses = async () => {
//     try {
//       setLoading(true);

//       // 1. General Expenses fetch karein
//       const generalRes = await fetch(`${API_BASE}/Expense`);
//       let generalList = [];
//       if (generalRes.ok) {
//         const data = await generalRes.json();
//         generalList = data
//           .filter(item => {
//             const itemUid = String(item.uid || item.UID || '');
//             const currentUid = String(userId);
            
//             // Check karein ke yeh current user ka expense hai
//             const isOwner = itemUid === currentUid;
            
//             // Check karein ke kya yeh expense kisi aur ko assigned pending to nahi hai
//             const assignedToUid = item.assignedToUID || item.AssignedToUID;
//             const isNotPendingAssignment = !assignedToUid || assignedToUid == 0;

//             return isOwner && isNotPendingAssignment;
//           })
//           .map(item => ({
//             id: `gen-${item.eid || item.EID || Math.random()}`,
//             category: item.category || item.Category || 'General',
//             date: item.date || item.Date,
//             description: item.description || item.Description || '',
//             amount: parseFloat(item.amount || item.Amount) || 0,
//             type: 'general'
//           }));
//       }

//       // 2. Fetch Children to map CID -> Name
//       let childrenMap = {};
//       try {
//         const childrenRes = await fetch(`${API_BASE}/Child/byUser/${userId}`);
//         if (childrenRes.ok) {
//           const childrenData = await childrenRes.json();
//           childrenData.forEach(c => {
//             const cId = c.cid || c.CID;
//             const cName = c.name || c.Name;
//             childrenMap[cId] = cName;
//           });
//         }
//       } catch (err) {
//         console.log("Error fetching children list:", err);
//       }

//       // 3. Child Expenses Fetch Karein
//       let childExpensesList = [];
//       try {
//         const childExpRes = await fetch(`${API_BASE}/Child/Expense/ByUser/${userId}`);
//         if (childExpRes.ok) {
//           const childData = await childExpRes.json();
//           childExpensesList = childData.map(item => {
//             const childId = item.cid || item.CID;
//             const childName = childrenMap[childId] || 'Child';
            
//             return {
//               id: `child-${item.expenseID || item.ExpenseID || Math.random()}`,
//               category: `Child Expense (${childName})`,
//               date: item.payDate || item.PayDate || item.startDate || item.StartDate,
//               description: `School: ${item.schoolFee || item.SchoolFee || 0} | Van: ${item.vanFee || item.VanFee || 0}`,
//               amount: parseFloat(item.totalAmount || item.TotalAmount) || 0,
//               type: 'child'
//             };
//           });
//         }
//       } catch (err) {
//         console.log("Child expenses fetch sub-error:", err);
//       }

//       // 4. Zakat Payments Fetch Karein
//       let zakatExpensesList = [];
//       try {
//         const zakatRes = await fetch(`${API_BASE}/ZakatPayments/byUser/${userId}`);
//         if (zakatRes.ok) {
//           const zakatData = await zakatRes.json();
//           zakatExpensesList = zakatData.map(item => ({
//             id: `zakat-${item.id || Math.random()}`,
//             category: 'Zakat',
//             date: item.date || new Date().toISOString(),
//             description: `Zakat Payment Paid via ${item.method || 'App'}`,
//             amount: parseFloat(item.amount) || 0,
//             type: 'zakat'
//           }));
//         }
//       } catch (err) {
//         console.log("Zakat payments fetch sub-error:", err);
//       }

//       // Sab ko combine kar ke state mein save kar dein
//       const combined = [...generalList, ...childExpensesList, ...zakatExpensesList];
//       setExpenseData(combined);

//     } catch (error) {
//       console.log("Fetch Error:", error);
//       Alert.alert("Error", "API not reachable ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchAllExpenses();
//     }, [userId])
//   );

//   const totalExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);

//   const getIcon = (category) => {
//     if (category.includes('Child')) return 'school';
//     if (category === 'Zakat') return 'volunteer-activism';
//     switch (category) {
//       case 'Medical': return 'favorite';
//       case 'Grocery': return 'shopping-cart';
//       case 'Gas': return 'local-fire-department';
//       case 'Water': return 'water-drop';
//       case 'Electricity': return 'bolt';
//       case 'Rent': return 'home';
//       default: return 'payments';
//     }
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <ScrollView style={styles.container}>
//         {/* HEADER */}
//         <LinearGradient colors={['#4A6CF7', '#3F51B5']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>All Expenses</Text>
//         </LinearGradient>

//         {/* LIST OR LOADING */}
//         <View style={styles.listContainer}>
//           {loading ? (
//             <ActivityIndicator size="large" color="#4A6CF7" style={{ marginTop: 20 }} />
//           ) : (
//             expenseData.map((item, index) => (
//               <View key={item.id || index} style={styles.card}>
//                 <Icon name={getIcon(item.category)} size={28} color="#000" />
                
//                 <View style={styles.textContainer}>
//                   <Text style={styles.itemTitle}>{item.category}</Text>
//                   <Text style={styles.date}>
//                     {item.date ? (isNaN(Date.parse(item.date)) ? item.date : new Date(item.date).toLocaleDateString()) : ''}
//                   </Text>
//                   {item.description ? (
//                     <Text style={styles.desc}>{item.description}</Text>
//                   ) : null}
//                 </View>

//                 <Text style={styles.amount}>
//                   -Rs {item.amount.toLocaleString()}
//                 </Text>
//               </View>
//             ))
//           )}

//           {/* TOTAL */}
//           {!loading && expenseData.length > 0 && (
//             <View style={styles.totalCard}>
//               <Text style={styles.totalText}>Total Expenses</Text>
//               <Text style={styles.totalAmount}>
//                 -Rs {totalExpense.toLocaleString()}
//               </Text>
//             </View>
//           )}
          
//           {!loading && expenseData.length === 0 && (
//             <Text style={{textAlign: 'center', marginTop: 20, color: '#888'}}>No expenses recorded yet.</Text>
//           )}
          
//           <View style={{ height: 100 }} />
//         </View>
//       </ScrollView>

//       {/* ADD BUTTON */}
//       <TouchableOpacity 
//         style={styles.fab}
//         onPress={() => navigation.navigate('AddExpense', { user: user, uid: userId })}
//       >
//         <Text style={styles.fabText}>+</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 10 },
//   listContainer: { marginTop: 10 },
//   card: {
//     backgroundColor: '#fff',
//     margin: 10,
//     padding: 15,
//     borderRadius: 15,
//     flexDirection: 'row',
//     alignItems: 'center',
//     elevation: 3
//   },
//   textContainer: { flex: 1, marginLeft: 10 },
//   itemTitle: { fontSize: 18, fontWeight: 'bold', color: '#000' },
//   date: { color: '#777', marginTop: 2, fontSize: 12 },
//   desc: { color: '#888', fontSize: 13, fontStyle: 'italic' },
//   amount: { color: 'red', fontWeight: 'bold' },
//   totalCard: {
//     backgroundColor: '#fff',
//     margin: 10,
//     padding: 15,
//     borderRadius: 15,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     elevation: 3,
//   },
//   totalText: { fontSize: 16, fontWeight: 'bold', color: '#555' },
//   totalAmount: { color: 'red', fontWeight: 'bold' },
//   fab: {
//     position: 'absolute',
//     bottom: 30,
//     right: 25,
//     backgroundColor: '#4CAF50',
//     width: 65,
//     height: 65,
//     borderRadius: 32.5,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 8,
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowRadius: 5,
//     shadowOffset: { width: 0, height: 2 }
//   },
//   fabText: { color: '#fff', fontSize: 35, fontWeight: 'bold' }
// });






// import React, { useState, useCallback } from 'react'; 
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   ActivityIndicator, 
//   Alert
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import { useFocusEffect } from '@react-navigation/native';

// export default function ExpensesListScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || '1';

//   const [expenseData, setExpenseData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const fetchAllExpenses = async () => {
//     try {
//       setLoading(true);

//       // 1. General Expenses fetch karein
//       const generalRes = await fetch(`${API_BASE}/Expense`);
//       let generalList = [];
//       if (generalRes.ok) {
//         const data = await generalRes.json();
//         generalList = data
//           .filter(item => {
//             const itemUid = String(item.uid || item.UID || '');
//             const currentUid = String(userId);
//             const assignedToUid = item.assignedToUID || item.AssignedToUID;
//             const description = item.description || item.Description || '';

//             // Condition A: Current user ke apne direct personal unassigned expenses
//             const isMyDirectExpense = (itemUid === currentUid) && (!assignedToUid || assignedToUid == 0);

//             // Condition B: Aise expenses jo assign kiye thay aur ab pay ho chuke hain 
//             // (Inhein assigner ki list mein record ke tor par dikhana hai taake pata ho pay ho gaya).
//             const isPaidAssignedRecord = description.includes('(Paid by');

//             return isMyDirectExpense || isPaidAssignedRecord;
//           })
//           .map(item => {
//             const description = item.description || item.Description || '';
//             const itemUid = String(item.uid || item.UID || '');
//             const currentUid = String(userId);

//             // Agar yeh expense kisi aur ne pay kiya hai aur current user assigner hai, 
//             // toh iski amount 0 show karein taake assigner ke balance par asar na paray.
//             const isPaidBySomeoneElse = description.includes('(Paid by') && (itemUid !== currentUid);
//             const actualAmount = parseFloat(item.amount || item.Amount) || 0;

//             return {
//               id: `gen-${item.eid || item.EID || Math.random()}`,
//               category: item.category || item.Category || 'General',
//               date: item.date || item.Date,
//               description: description,
//               amount: isPaidBySomeoneElse ? 0 : actualAmount,
//               type: 'general',
//               isPaidRecord: isPaidBySomeoneElse
//             };
//           });
//       }

//       // 2. Fetch Children to map CID -> Name
//       let childrenMap = {};
//       try {
//         const childrenRes = await fetch(`${API_BASE}/Child/byUser/${userId}`);
//         if (childrenRes.ok) {
//           const childrenData = await childrenRes.json();
//           childrenData.forEach(c => {
//             const cId = c.cid || c.CID;
//             const cName = c.name || c.Name;
//             childrenMap[cId] = cName;
//           });
//         }
//       } catch (err) {
//         console.log("Error fetching children list:", err);
//       }

//       // 3. Child Expenses Fetch Karein
//       let childExpensesList = [];
//       try {
//         const childExpRes = await fetch(`${API_BASE}/Child/Expense/ByUser/${userId}`);
//         if (childExpRes.ok) {
//           const childData = await childExpRes.json();
//           childExpensesList = childData.map(item => {
//             const childId = item.cid || item.CID;
//             const childName = childrenMap[childId] || 'Child';
            
//             return {
//               id: `child-${item.expenseID || item.ExpenseID || Math.random()}`,
//               category: `Child Expense (${childName})`,
//               date: item.payDate || item.PayDate || item.startDate || item.StartDate,
//               description: `School: ${item.schoolFee || item.SchoolFee || 0} | Van: ${item.vanFee || item.VanFee || 0}`,
//               amount: parseFloat(item.totalAmount || item.TotalAmount) || 0,
//               type: 'child',
//               isPaidRecord: false
//             };
//           });
//         }
//       } catch (err) {
//         console.log("Child expenses fetch sub-error:", err);
//       }

//       // 4. Zakat Payments Fetch Karein
//       let zakatExpensesList = [];
//       try {
//         const zakatRes = await fetch(`${API_BASE}/ZakatPayments/byUser/${userId}`);
//         if (zakatRes.ok) {
//           const zakatData = await zakatRes.json();
//           zakatExpensesList = zakatData.map(item => ({
//             id: `zakat-${item.id || Math.random()}`,
//             category: 'Zakat',
//             date: item.date || new Date().toISOString(),
//             description: `Zakat Payment Paid via ${item.method || 'App'}`,
//             amount: parseFloat(item.amount) || 0,
//             type: 'zakat',
//             isPaidRecord: false
//           }));
//         }
//       } catch (err) {
//         console.log("Zakat payments fetch sub-error:", err);
//       }

//       // Sab ko combine kar ke state mein save kar dein
//       const combined = [...generalList, ...childExpensesList, ...zakatExpensesList];
//       setExpenseData(combined);

//     } catch (error) {
//       console.log("Fetch Error:", error);
//       Alert.alert("Error", "API not reachable ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchAllExpenses();
//     }, [userId])
//   );

//   // Sirf woh amounts sum hongi jo is user ki apni hain (isPaidRecord wali amount 0 hogi)
//   const totalExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);

//   const getIcon = (category) => {
//     if (category.includes('Child')) return 'school';
//     if (category === 'Zakat') return 'volunteer-activism';
//     switch (category) {
//       case 'Medical': return 'favorite';
//       case 'Grocery': return 'shopping-cart';
//       case 'Gas': return 'local-fire-department';
//       case 'Water': return 'water-drop';
//       case 'Electricity': return 'bolt';
//       case 'Rent': return 'home';
//       default: return 'payments';
//     }
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <ScrollView style={styles.container}>
//         {/* HEADER */}
//         <LinearGradient colors={['#4A6CF7', '#3F51B5']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>All Expenses</Text>
//         </LinearGradient>

//         {/* LIST OR LOADING */}
//         <View style={styles.listContainer}>
//           {loading ? (
//             <ActivityIndicator size="large" color="#4A6CF7" style={{ marginTop: 20 }} />
//           ) : (
//             expenseData.map((item, index) => (
//               <View key={item.id || index} style={[styles.card, item.isPaidRecord && styles.paidRecordCard]}>
//                 <Icon name={getIcon(item.category)} size={28} color={item.isPaidRecord ? "#4CAF50" : "#000"} />
                
//                 <View style={styles.textContainer}>
//                   <Text style={styles.itemTitle}>
//                     {item.category} {item.isPaidRecord ? "(Paid)" : ""}
//                   </Text>
//                   <Text style={styles.date}>
//                     {item.date ? (isNaN(Date.parse(item.date)) ? item.date : new Date(item.date).toLocaleDateString()) : ''}
//                   </Text>
//                   {item.description ? (
//                     <Text style={styles.desc}>{item.description}</Text>
//                   ) : null}
//                 </View>

//                 <Text style={[styles.amount, item.isPaidRecord && styles.paidRecordAmount]}>
//                   {item.isPaidRecord ? "Paid ✓" : `-Rs ${item.amount.toLocaleString()}`}
//                 </Text>
//               </View>
//             ))
//           )}

//           {/* TOTAL */}
//           {!loading && expenseData.length > 0 && (
//             <View style={styles.totalCard}>
//               <Text style={styles.totalText}>Total Expenses</Text>
//               <Text style={styles.totalAmount}>
//                 -Rs {totalExpense.toLocaleString()}
//               </Text>
//             </View>
//           )}
          
//           {!loading && expenseData.length === 0 && (
//             <Text style={{textAlign: 'center', marginTop: 20, color: '#888'}}>No expenses recorded yet.</Text>
//           )}
          
//           <View style={{ height: 100 }} />
//         </View>
//       </ScrollView>

//       {/* ADD BUTTON */}
//       <TouchableOpacity 
//         style={styles.fab}
//         onPress={() => navigation.navigate('AddExpense', { user: user, uid: userId })}
//       >
//         <Text style={styles.fabText}>+</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 10 },
//   listContainer: { marginTop: 10 },
//   card: {
//     backgroundColor: '#fff',
//     margin: 10,
//     padding: 15,
//     borderRadius: 15,
//     flexDirection: 'row',
//     alignItems: 'center',
//     elevation: 3
//   },
//   paidRecordCard: {
//     backgroundColor: '#F1F8E9',
//     borderColor: '#C8E6C9',
//     borderWidth: 1
//   },
//   textContainer: { flex: 1, marginLeft: 10 },
//   itemTitle: { fontSize: 18, fontWeight: 'bold', color: '#000' },
//   date: { color: '#777', marginTop: 2, fontSize: 12 },
//   desc: { color: '#888', fontSize: 13, fontStyle: 'italic' },
//   amount: { color: 'red', fontWeight: 'bold' },
//   paidRecordAmount: { color: '#4CAF50', fontSize: 14, fontWeight: 'bold' },
//   totalCard: {
//     backgroundColor: '#fff',
//     margin: 10,
//     padding: 15,
//     borderRadius: 15,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     elevation: 3,
//   },
//   totalText: { fontSize: 16, fontWeight: 'bold', color: '#555' },
//   totalAmount: { color: 'red', fontWeight: 'bold' },
//   fab: {
//     position: 'absolute',
//     bottom: 30,
//     right: 25,
//     backgroundColor: '#4CAF50',
//     width: 65,
//     height: 65,
//     borderRadius: 32.5,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 8,
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowRadius: 5,
//     shadowOffset: { width: 0, height: 2 }
//   },
//   fabText: { color: '#fff', fontSize: 35, fontWeight: 'bold' }
// });






import React, { useState, useCallback } from 'react'; 
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator, 
  Alert
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useFocusEffect } from '@react-navigation/native';

export default function ExpensesListScreen({ navigation, route }) {
  const user = route.params?.user;
  // Current user ki ID
  const currentUserId = String(user?.uid || user?.UID || user?.userId || user?.UserId || route.params?.uid || '1');
  
  // Saif ki main ID (agar Saif ki UID 1 hai ya username Saif hai)
  const isSaif = currentUserId === '1' || (user?.name || user?.Name || '').toLowerCase() === 'saif';

  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE = "http://192.168.43.126:5007/api";

  const fetchAllExpenses = async () => {
    try {
      setLoading(true);
      let rawList = [];

      // 1. General Expenses Fetch Karein
      try {
        const generalRes = await fetch(`${API_BASE}/Expense`);
        if (generalRes.ok) {
          const gData = await generalRes.json();
          if (Array.isArray(gData)) rawList.push(...gData);
        }
      } catch (e) {
        console.log("Error fetching general expenses:", e);
      }

      // 2. Direct Assigned Expenses for current logged-in user
      try {
        const assignedRes = await fetch(`${API_BASE}/Expense/assignedTo/${currentUserId}`);
        if (assignedRes.ok) {
          const aData = await assignedRes.json();
          if (Array.isArray(aData)) rawList.push(...aData);
        }
      } catch (e) {
        console.log("Error fetching assigned expenses:", e);
      }

      // 3. Agar main user SAIF hai, toh baaki tamam family members (Ali, Moiz, Munir etc.) 
      // ke assigned endpoints se bhi fetch karo taake unke pay kiye hue records Saif ko nazar aayein
      if (isSaif) {
        // Aapke baaki family members ki UIDs (e.g., 2, 3, 4, 5)
        const otherMemberIds = ['2', '3', '4', '5']; 
        for (let mId of otherMemberIds) {
          try {
            const mRes = await fetch(`${API_BASE}/Expense/assignedTo/${mId}`);
            if (mRes.ok) {
              const mData = await mRes.json();
              if (Array.isArray(mData)) rawList.push(...mData);
            }
          } catch (err) {
            // ignore if member ID not found
          }
        }
      }

      // 4. FILTERING RULES:
      // - Saif (Main User): Apne personal expenses + wo tamam expenses jo usne Ali/Moiz/Munir ko assign kiye ya unhone pay kar diye.
      // - Ali (Assignee): Sirf wo expenses jo Ali ko assign hue ya Ali ne pay kiye.
      // - Munir/Moiz: Ali ke expenses inhein bilkul show NAHI honge.
      
      const processed = rawList
        .filter(item => {
          const itemCreatorUid = String(item.uid || item.UID || item.userId || '');
          const itemAssignedUid = String(
            item.assignedToUID || item.AssignedToUID || 
            item.assignedUID || item.AssignedUID || ''
          );
          const desc = item.description || item.Description || '';

          const hasValidAssignment = itemAssignedUid && 
                                     itemAssignedUid !== '0' && 
                                     itemAssignedUid !== 'null' && 
                                     itemAssignedUid !== '' && 
                                     itemAssignedUid !== 'undefined';

          if (isSaif) {
            // Saif ko sab dikhao jo isne create kiye, ya kisi ko assign kiye, ya kisi member ne pay kiye
            return true; 
          } else {
            // Member (e.g. Ali) ko SIRF tab dikhao agar creator wo khud hai YA usko assign hua tha
            // Is se Munir ko Ali ka expense bilkul show nahi hoga.
            return itemCreatorUid === currentUserId || itemAssignedUid === currentUserId;
          }
        })
        .map(item => {
          const desc = item.description || item.Description || '';
          const isPaid = desc.includes('(Paid by');

          return {
            id: String(item.eid || item.EID || Math.random()),
            category: item.category || item.Category || 'General',
            date: item.date || item.Date,
            description: desc,
            // Agar Paid record hai toh Saif ke total budget mein double subtract na ho is liye 0 amount
            amount: isPaid && isSaif ? 0 : (parseFloat(item.amount || item.Amount) || 0),
            isPaidRecord: isPaid
          };
        });

      // Duplicates remove karein EID ki bunyaad par
      const uniqueMap = new Map();
      processed.forEach(item => {
        uniqueMap.set(item.id, item);
      });

      setExpenseData(Array.from(uniqueMap.values()));

    } catch (error) {
      console.log("Fetch Error:", error);
      Alert.alert("Error", "API not reachable ❌");
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchAllExpenses();
    }, [currentUserId])
  );

  const totalExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);

  const getIcon = (category) => {
    switch (category) {
      case 'Medical': return 'favorite';
      case 'Grocery': return 'shopping-cart';
      case 'Gas': return 'local-fire-department';
      case 'Water': return 'water-drop';
      case 'Electricity': return 'bolt';
      case 'Rent': return 'home';
      default: return 'payments';
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        {/* HEADER */}
        <LinearGradient colors={['#4A6CF7', '#3F51B5']} style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.back}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>All Expenses</Text>
        </LinearGradient>

        {/* LIST OR LOADING */}
        <View style={styles.listContainer}>
          {loading ? (
            <ActivityIndicator size="large" color="#4A6CF7" style={{ marginTop: 20 }} />
          ) : (
            expenseData.map((item, index) => (
              <View key={item.id || index} style={[styles.card, item.isPaidRecord && styles.paidRecordCard]}>
                <Icon name={getIcon(item.category)} size={28} color={item.isPaidRecord ? "#4CAF50" : "#000"} />
                
                <View style={styles.textContainer}>
                  <Text style={styles.itemTitle}>
                    {item.category} {item.isPaidRecord ? "✅ (Paid)" : ""}
                  </Text>
                  <Text style={styles.date}>
                    {item.date ? (isNaN(Date.parse(item.date)) ? item.date : new Date(item.date).toLocaleDateString()) : ''}
                  </Text>
                  {item.description ? (
                    <Text style={styles.desc}>{item.description}</Text>
                  ) : null}
                </View>

                <Text style={[styles.amount, item.isPaidRecord && styles.paidRecordAmount]}>
                  {item.isPaidRecord ? "Paid ✅" : `-Rs ${item.amount.toLocaleString()}`}
                </Text>
              </View>
            ))
          )}

          {/* TOTAL */}
          {!loading && expenseData.length > 0 && (
            <View style={styles.totalCard}>
              <Text style={styles.totalText}>Total Expenses</Text>
              <Text style={styles.totalAmount}>
                -Rs {totalExpense.toLocaleString()}
              </Text>
            </View>
          )}
          
          {!loading && expenseData.length === 0 && (
            <Text style={{textAlign: 'center', marginTop: 20, color: '#888'}}>No expenses recorded yet.</Text>
          )}
          
          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* ADD BUTTON */}
      <TouchableOpacity 
        style={styles.fab}
        onPress={() => navigation.navigate('AddExpense', { user: user, uid: currentUserId })}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  header: { padding: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  back: { color: '#fff', fontSize: 16 },
  title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 10 },
  listContainer: { marginTop: 10 },
  card: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3
  },
  paidRecordCard: {
    backgroundColor: '#F1F8E9',
    borderColor: '#C8E6C9',
    borderWidth: 1
  },
  textContainer: { flex: 1, marginLeft: 10 },
  itemTitle: { fontSize: 18, fontWeight: 'bold', color: '#000' },
  date: { color: '#777', marginTop: 2, fontSize: 12 },
  desc: { color: '#888', fontSize: 13, fontStyle: 'italic' },
  amount: { color: 'red', fontWeight: 'bold' },
  paidRecordAmount: { color: '#4CAF50', fontSize: 14, fontWeight: 'bold' },
  totalCard: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 3,
  },
  totalText: { fontSize: 16, fontWeight: 'bold', color: '#555' },
  totalAmount: { color: 'red', fontWeight: 'bold' },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 25,
    backgroundColor: '#4CAF50',
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 }
  },
  fabText: { color: '#fff', fontSize: 35, fontWeight: 'bold' }
});