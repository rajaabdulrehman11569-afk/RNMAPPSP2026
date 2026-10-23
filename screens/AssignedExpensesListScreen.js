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

// export default function AssignedExpensesListScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || '1';

//   const [expenseData, setExpenseData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const fetchAssignedExpenses = async () => {
//     try {
//       setLoading(true);

//       // Assigned expenses fetch karein jo is user ko assign hue hain
//       const response = await fetch(`${API_BASE}/Expense/assignedTo/${userId}`);
      
//       if (response.ok) {
//         const data = await response.json();
        
//         const assignedList = Array.isArray(data) ? data.map(item => ({
//           id: `assigned-${item.eid || item.EID || Math.random()}`,
//           category: item.category || item.Category || 'Assigned Expense',
//           date: item.date || item.Date,
//           // Assigned by name ya description show karne ke liye
//           assignedBy: item.AssignedByName || item.assignedByName || item.AssignedBy || item.assignedBy || 'Kisi ne',
//           description: item.description || item.Description || '',
//           amount: parseFloat(item.amount || item.Amount) || 0,
//         })) : [];

//         setExpenseData(assignedList);
//       } else {
//         setExpenseData([]);
//       }

//     } catch (error) {
//       console.log("Fetch Assigned Expenses Error:", error);
//       Alert.alert("Error", "API not reachable ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchAssignedExpenses();
//     }, [userId])
//   );

//   const totalAssignedExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);

//   const getIcon = (category) => {
//     const catLower = category.toLowerCase();
//     if (catLower.includes('medical')) return 'favorite';
//     if (catLower.includes('grocery')) return 'shopping-cart';
//     if (catLower.includes('gas')) return 'local-fire-department';
//     if (catLower.includes('water')) return 'water-drop';
//     if (catLower.includes('electricity')) return 'bolt';
//     if (catLower.includes('rent')) return 'home';
//     return 'assignment';
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <ScrollView style={styles.container}>
//         {/* HEADER */}
//         <LinearGradient colors={['#FF9800', '#F57C00']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Assigned Expenses</Text>
//         </LinearGradient>

//         {/* LIST OR LOADING */}
//         <View style={styles.listContainer}>
//           {loading ? (
//             <ActivityIndicator size="large" color="#FF9800" style={{ marginTop: 20 }} />
//           ) : (
//             expenseData.map((item, index) => (
//               <View key={item.id || index} style={styles.card}>
//                 <Icon name={getIcon(item.category)} size={28} color="#FF9800" />
                
//                 <View style={styles.textContainer}>
//                   <Text style={styles.itemTitle}>{item.category}</Text>
//                   <Text style={styles.assignedByText}>Assigned by: {item.assignedBy}</Text>
//                   <Text style={styles.date}>
//                     {item.date ? (isNaN(Date.parse(item.date)) ? item.date : new Date(item.date).toLocaleDateString()) : ''}
//                   </Text>
//                   {item.description ? (
//                     <Text style={styles.desc}>{item.description}</Text>
//                   ) : null}
//                 </View>

//                 <Text style={styles.amount}>
//                   Rs {item.amount.toLocaleString()}
//                 </Text>
//               </View>
//             ))
//           )}

//           {/* TOTAL */}
//           {!loading && expenseData.length > 0 && (
//             <View style={styles.totalCard}>
//               <Text style={styles.totalText}>Total Assigned</Text>
//               <Text style={styles.totalAmount}>
//                 Rs {totalAssignedExpense.toLocaleString()}
//               </Text>
//             </View>
//           )}
          
//           {!loading && expenseData.length === 0 && (
//             <Text style={{textAlign: 'center', marginTop: 20, color: '#888'}}>No assigned expenses found.</Text>
//           )}
          
//           <View style={{ height: 40 }} />
//         </View>
//       </ScrollView>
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
//   assignedByText: { fontSize: 13, fontWeight: '600', color: '#E65100', marginTop: 2 },
//   date: { color: '#777', marginTop: 2, fontSize: 12 },
//   desc: { color: '#888', fontSize: 13, fontStyle: 'italic' },
//   amount: { color: '#E65100', fontWeight: 'bold', fontSize: 16 },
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
//   totalAmount: { color: '#E65100', fontWeight: 'bold', fontSize: 16 }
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

// export default function AssignedExpensesListScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || '1';
//   const userName = user?.name || user?.Name || 'User';

//   const [expenseData, setExpenseData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const fetchAssignedExpenses = async () => {
//     try {
//       setLoading(true);

//       // Sirf is user ko assigned expenses fetch karein
//       const response = await fetch(`${API_BASE}/Expense/assignedTo/${userId}`);
      
//       if (response.ok) {
//         const data = await response.json();
        
//         const assignedList = Array.isArray(data) ? data.map(item => ({
//           id: `assigned-${item.eid || item.EID || Math.random()}`,
//           originalId: item.eid || item.EID, 
//           category: item.category || item.Category || 'Assigned Expense',
//           date: item.date || item.Date,
//           assignedBy: item.AssignedByName || item.assignedByName || item.AssignedBy || item.assignedBy || 'Someone',
//           description: item.description || item.Description || '',
//           amount: parseFloat(item.amount || item.Amount) || 0,
//         })) : [];

//         setExpenseData(assignedList);
//       } else {
//         setExpenseData([]);
//       }

//     } catch (error) {
//       console.log("Fetch Assigned Expenses Error:", error);
//       Alert.alert("Error", "API not reachable ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // --- Pay Expense Function (Shifts expense to current user & subtracts from balance / adds to monthly expense) ---
//   const handlePayExpense = async (item) => {
//     try {
//       if (!item.originalId) {
//         Alert.alert("Error", "Invalid Expense ID.");
//         return;
//       }

//       // Backend update object: UID current user ka ban jaye ga aur AssignedToUID 0 ho jaye ga
//       const updatedData = {
//         EID: item.originalId,
//         UID: parseInt(userId), 
//         Category: item.category,
//         Amount: item.amount,
//         Date: item.date || new Date().toISOString(),
//         Description: `${item.description} (Paid by ${userName})`,
//         AssignedToUID: 0 // Assignment khatam taake yeh ab current user ke main expenses aur balance mein count ho
//       };

//       const response = await fetch(`${API_BASE}/Expense/${item.originalId}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(updatedData),
//       });

//       if (response.ok) {
//         Alert.alert(
//           "Success", 
//           "Expense successfully pay ho gaya hai! Ab yeh aapke remaining balance aur monthly expense list mein shamil ho gaya hai."
//         );
//         fetchAssignedExpenses(); // List refresh hogi aur yeh item yahan se remove ho jaye ga
//       } else {
//         Alert.alert("Error", "Expense pay karne mein masla aaya hai.");
//       }
//     } catch (error) {
//       console.log("Pay Expense Error:", error);
//       Alert.alert("Error", "Network connection failed.");
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchAssignedExpenses();
//     }, [userId])
//   );

//   const totalAssignedExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);

//   const getIcon = (category) => {
//     const catLower = category ? category.toLowerCase() : '';
//     if (catLower.includes('medical')) return 'favorite';
//     if (catLower.includes('grocery')) return 'shopping-cart';
//     if (catLower.includes('gas')) return 'local-fire-department';
//     if (catLower.includes('water')) return 'water-drop';
//     if (catLower.includes('electricity')) return 'bolt';
//     if (catLower.includes('rent')) return 'home';
//     return 'assignment';
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <ScrollView style={styles.container}>
//         {/* HEADER */}
//         <LinearGradient colors={['#FF9800', '#F57C00']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Assigned Expenses</Text>
//         </LinearGradient>

//         {/* LIST OR LOADING */}
//         <View style={styles.listContainer}>
//           {loading ? (
//             <ActivityIndicator size="large" color="#FF9800" style={{ marginTop: 20 }} />
//           ) : (
//             expenseData.map((item, index) => (
//               <View key={item.id || index} style={styles.card}>
//                 <Icon name={getIcon(item.category)} size={28} color="#FF9800" />
                
//                 <View style={styles.textContainer}>
//                   <Text style={styles.itemTitle}>{item.category}</Text>
//                   <Text style={styles.assignedByText}>Assigned by: {item.assignedBy}</Text>
//                   <Text style={styles.date}>
//                     {item.date ? (isNaN(Date.parse(item.date)) ? item.date : new Date(item.date).toLocaleDateString()) : ''}
//                   </Text>
//                   {item.description ? (
//                     <Text style={styles.desc}>{item.description}</Text>
//                   ) : null}
//                 </View>

//                 <View style={styles.rightContainer}>
//                   <Text style={styles.amount}>Rs {item.amount.toLocaleString()}</Text>
                  
//                   {/* PAY BUTTON */}
//                   <TouchableOpacity 
//                     style={styles.payButton} 
//                     onPress={() => handlePayExpense(item)}
//                   >
//                     <Text style={styles.payButtonText}>Pay</Text>
//                   </TouchableOpacity>
//                 </View>
//               </View>
//             ))
//           )}

//           {/* TOTAL */}
//           {!loading && expenseData.length > 0 && (
//             <View style={styles.totalCard}>
//               <Text style={styles.totalText}>Total Assigned</Text>
//               <Text style={styles.totalAmount}>
//                 Rs {totalAssignedExpense.toLocaleString()}
//               </Text>
//             </View>
//           )}
          
//           {!loading && expenseData.length === 0 && (
//             <Text style={{textAlign: 'center', marginTop: 30, color: '#888', fontSize: 16}}>No assigned expenses pending.</Text>
//           )}
          
//           <View style={{ height: 40 }} />
//         </View>
//       </ScrollView>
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
//   textContainer: { flex: 1, marginLeft: 10, marginRight: 10 },
//   itemTitle: { fontSize: 16, fontWeight: 'bold', color: '#000' },
//   assignedByText: { fontSize: 12, fontWeight: '600', color: '#E65100', marginTop: 2 },
//   date: { color: '#777', marginTop: 2, fontSize: 11 },
//   desc: { color: '#888', fontSize: 12, fontStyle: 'italic' },
//   rightContainer: { alignItems: 'flex-end' },
//   amount: { color: '#E65100', fontWeight: 'bold', fontSize: 15, marginBottom: 8 },
//   payButton: {
//     backgroundColor: '#4CAF50',
//     paddingHorizontal: 16,
//     paddingVertical: 6,
//     borderRadius: 8,
//     elevation: 2
//   },
//   payButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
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
//   totalAmount: { color: '#E65100', fontWeight: 'bold', fontSize: 16 }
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

// export default function AssignedExpensesListScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || '1';
//   const userName = user?.name || user?.Name || 'User';

//   const [expenseData, setExpenseData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const fetchAssignedExpenses = async () => {
//     try {
//       setLoading(true);

//       const response = await fetch(`${API_BASE}/Expense/assignedTo/${userId}`);
      
//       if (response.ok) {
//         const data = await response.json();
        
//         const assignedList = Array.isArray(data) ? data.map(item => ({
//           id: `assigned-${item.eid || item.EID || Math.random()}`,
//           originalId: item.eid || item.EID, 
//           category: item.category || item.Category || 'Assigned Expense',
//           date: item.date || item.Date,
//           assignedBy: item.AssignedByName || item.assignedByName || item.AssignedBy || item.assignedBy || 'Someone',
//           description: item.description || item.Description || '',
//           amount: parseFloat(item.amount || item.Amount) || 0,
//         })) : [];

//         setExpenseData(assignedList);
//       } else {
//         setExpenseData([]);
//       }

//     } catch (error) {
//       console.log("Fetch Assigned Expenses Error:", error);
//       Alert.alert("Error", "API not reachable ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handlePayExpense = async (item) => {
//     try {
//       if (!item.originalId) {
//         Alert.alert("Error", "Invalid Expense ID.");
//         return;
//       }

//       const updatedData = {
//         EID: item.originalId,
//         UID: parseInt(userId), 
//         Category: item.category,
//         Amount: item.amount,
//         Date: item.date || new Date().toISOString(),
//         Description: `${item.description} (Paid by ${userName})`,
//         AssignedToUID: null 
//       };

//       const response = await fetch(`${API_BASE}/Expense/${item.originalId}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(updatedData),
//       });

//       if (response.ok) {
//         Alert.alert(
//           "Success", 
//           "Expense successfully pay ho gaya hai! Ab yeh aapke remaining balance aur monthly expense mein shamil ho gaya hai."
//         );
//         fetchAssignedExpenses(); 
//       } else {
//         const errRes = await response.json().catch(() => ({}));
//         Alert.alert("Error", errRes.message || "Expense pay karne mein masla aaya hai.");
//       }
//     } catch (error) {
//       console.log("Pay Expense Error:", error);
//       Alert.alert("Error", "Network connection failed.");
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchAssignedExpenses();
//     }, [userId])
//   );

//   const totalAssignedExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);

//   const getIcon = (category) => {
//     const catLower = category ? category.toLowerCase() : '';
//     if (catLower.includes('medical')) return 'favorite';
//     if (catLower.includes('grocery')) return 'shopping-cart';
//     if (catLower.includes('gas')) return 'local-fire-department';
//     if (catLower.includes('water')) return 'water-drop';
//     if (catLower.includes('electricity')) return 'bolt';
//     if (catLower.includes('rent')) return 'home';
//     return 'assignment';
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <ScrollView style={styles.container}>
//         <LinearGradient colors={['#FF9800', '#F57C00']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Assigned Expenses</Text>
//         </LinearGradient>

//         <View style={styles.listContainer}>
//           {loading ? (
//             <ActivityIndicator size="large" color="#FF9800" style={{ marginTop: 20 }} />
//           ) : (
//             expenseData.map((item, index) => (
//               <View key={item.id || index} style={styles.card}>
//                 <Icon name={getIcon(item.category)} size={28} color="#FF9800" />
                
//                 <View style={styles.textContainer}>
//                   <Text style={styles.itemTitle}>{item.category}</Text>
//                   <Text style={styles.assignedByText}>Assigned by: {item.assignedBy}</Text>
//                   <Text style={styles.date}>
//                     {item.date ? (isNaN(Date.parse(item.date)) ? item.date : new Date(item.date).toLocaleDateString()) : ''}
//                   </Text>
//                   {item.description ? (
//                     <Text style={styles.desc}>{item.description}</Text>
//                   ) : null}
//                 </View>

//                 <View style={styles.rightContainer}>
//                   <Text style={styles.amount}>Rs {item.amount.toLocaleString()}</Text>
                  
//                   <TouchableOpacity 
//                     style={styles.payButton} 
//                     onPress={() => handlePayExpense(item)}
//                   >
//                     <Text style={styles.payButtonText}>Pay</Text>
//                   </TouchableOpacity>
//                 </View>
//               </View>
//             ))
//           )}

//           {!loading && expenseData.length > 0 && (
//             <View style={styles.totalCard}>
//               <Text style={styles.totalText}>Total Assigned</Text>
//               <Text style={styles.totalAmount}>
//                 Rs {totalAssignedExpense.toLocaleString()}
//               </Text>
//             </View>
//           )}
          
//           {!loading && expenseData.length === 0 && (
//             <Text style={{textAlign: 'center', marginTop: 30, color: '#888', fontSize: 16}}>No assigned expenses pending.</Text>
//           )}
          
//           <View style={{ height: 40 }} />
//         </View>
//       </ScrollView>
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
//   textContainer: { flex: 1, marginLeft: 10, marginRight: 10 },
//   itemTitle: { fontSize: 16, fontWeight: 'bold', color: '#000' },
//   assignedByText: { fontSize: 12, fontWeight: '600', color: '#E65100', marginTop: 2 },
//   date: { color: '#777', marginTop: 2, fontSize: 11 },
//   desc: { color: '#888', fontSize: 12, fontStyle: 'italic' },
//   rightContainer: { alignItems: 'flex-end' },
//   amount: { color: '#E65100', fontWeight: 'bold', fontSize: 15, marginBottom: 8 },
//   payButton: {
//     backgroundColor: '#4CAF50',
//     paddingHorizontal: 16,
//     paddingVertical: 6,
//     borderRadius: 8,
//     elevation: 2
//   },
//   payButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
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
//   totalAmount: { color: '#E65100', fontWeight: 'bold', fontSize: 16 }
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

// export default function AssignedExpensesListScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || '1';
//   const userName = user?.name || user?.Name || 'User';

//   const [expenseData, setExpenseData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const fetchAssignedExpenses = async () => {
//     try {
//       setLoading(true);

//       const response = await fetch(`${API_BASE}/Expense/assignedTo/${userId}`);
      
//       if (response.ok) {
//         const data = await response.json();
        
//         const assignedList = Array.isArray(data) ? data.map(item => ({
//           id: `assigned-${item.eid || item.EID || Math.random()}`,
//           originalId: item.eid || item.EID, 
//           category: item.category || item.Category || 'Assigned Expense',
//           date: item.date || item.Date,
//           dueDate: item.dueDate || item.DueDate || null, // <-- Yeh yahan add kiya gaya hai
//           assignedBy: item.AssignedByName || item.assignedByName || item.AssignedBy || item.assignedBy || 'Someone',
//           description: item.description || item.Description || '',
//           amount: parseFloat(item.amount || item.Amount) || 0,
//         })) : [];

//         setExpenseData(assignedList);
//       } else {
//         setExpenseData([]);
//       }

//     } catch (error) {
//       console.log("Fetch Assigned Expenses Error:", error);
//       Alert.alert("Error", "API not reachable ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handlePayExpense = async (item) => {
//     try {
//       if (!item.originalId) {
//         Alert.alert("Error", "Invalid Expense ID.");
//         return;
//       }

//       const updatedData = {
//         EID: item.originalId,
//         UID: parseInt(userId), 
//         Category: item.category,
//         Amount: item.amount,
//         Date: item.date || new Date().toISOString(),
//         DueDate: item.dueDate, // Pay karte waqt due date ko waisa hi maintain rakhein
//         Description: `${item.description} (Paid by ${userName})`,
//         AssignedToUID: null 
//       };

//       const response = await fetch(`${API_BASE}/Expense/${item.originalId}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(updatedData),
//       });

//       if (response.ok) {
//         Alert.alert(
//           "Success", 
//           "Expense successfully pay ho gaya hai! Ab yeh aapke remaining balance aur monthly expense mein shamil ho gaya hai."
//         );
//         fetchAssignedExpenses(); 
//       } else {
//         const errRes = await response.json().catch(() => ({}));
//         Alert.alert("Error", errRes.message || "Expense pay karne mein masla aaya hai.");
//       }
//     } catch (error) {
//       console.log("Pay Expense Error:", error);
//       Alert.alert("Error", "Network connection failed.");
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchAssignedExpenses();
//     }, [userId])
//   );

//   const totalAssignedExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);

//   const getIcon = (category) => {
//     const catLower = category ? category.toLowerCase() : '';
//     if (catLower.includes('medical')) return 'favorite';
//     if (catLower.includes('grocery')) return 'shopping-cart';
//     if (catLower.includes('gas')) return 'local-fire-department';
//     if (catLower.includes('water')) return 'water-drop';
//     if (catLower.includes('electricity')) return 'bolt';
//     if (catLower.includes('rent')) return 'home';
//     return 'assignment';
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <ScrollView style={styles.container}>
//         <LinearGradient colors={['#FF9800', '#F57C00']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Assigned Expenses</Text>
//         </LinearGradient>

//         <View style={styles.listContainer}>
//           {loading ? (
//             <ActivityIndicator size="large" color="#FF9800" style={{ marginTop: 20 }} />
//           ) : (
//             expenseData.map((item, index) => (
//               <View key={item.id || index} style={styles.card}>
//                 <Icon name={getIcon(item.category)} size={28} color="#FF9800" />
                
//                 <View style={styles.textContainer}>
//                   <Text style={styles.itemTitle}>{item.category}</Text>
//                   <Text style={styles.assignedByText}>Assigned by: {item.assignedBy}</Text>
                  
//                   {/* Expense Date */}
//                   <Text style={styles.date}>
//                     Date: {item.date ? (isNaN(Date.parse(item.date)) ? item.date : new Date(item.date).toLocaleDateString()) : ''}
//                   </Text>

//                   {/* Due Date Display */}
//                   {item.dueDate ? (
//                     <Text style={styles.dueDateText}>
//                       ⏰ Due Date: {isNaN(Date.parse(item.dueDate)) ? item.dueDate : new Date(item.dueDate).toLocaleDateString()}
//                     </Text>
//                   ) : null}

//                   {item.description ? (
//                     <Text style={styles.desc}>{item.description}</Text>
//                   ) : null}
//                 </View>

//                 <View style={styles.rightContainer}>
//                   <Text style={styles.amount}>Rs {item.amount.toLocaleString()}</Text>
                  
//                   <TouchableOpacity 
//                     style={styles.payButton} 
//                     onPress={() => handlePayExpense(item)}
//                   >
//                     <Text style={styles.payButtonText}>Pay</Text>
//                   </TouchableOpacity>
//                 </View>
//               </View>
//             ))
//           )}

//           {!loading && expenseData.length > 0 && (
//             <View style={styles.totalCard}>
//               <Text style={styles.totalText}>Total Assigned</Text>
//               <Text style={styles.totalAmount}>
//                 Rs {totalAssignedExpense.toLocaleString()}
//               </Text>
//             </View>
//           )}
          
//           {!loading && expenseData.length === 0 && (
//             <Text style={{textAlign: 'center', marginTop: 30, color: '#888', fontSize: 16}}>No assigned expenses pending.</Text>
//           )}
          
//           <View style={{ height: 40 }} />
//         </View>
//       </ScrollView>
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
//   textContainer: { flex: 1, marginLeft: 10, marginRight: 10 },
//   itemTitle: { fontSize: 16, fontWeight: 'bold', color: '#000' },
//   assignedByText: { fontSize: 12, fontWeight: '600', color: '#E65100', marginTop: 2 },
//   date: { color: '#777', marginTop: 2, fontSize: 11 },
//   dueDateText: { color: '#F57F17', fontWeight: 'bold', marginTop: 2, fontSize: 11 },
//   desc: { color: '#888', fontSize: 12, fontStyle: 'italic', marginTop: 2 },
//   rightContainer: { alignItems: 'flex-end' },
//   amount: { color: '#E65100', fontWeight: 'bold', fontSize: 15, marginBottom: 8 },
//   payButton: {
//     backgroundColor: '#4CAF50',
//     paddingHorizontal: 16,
//     paddingVertical: 6,
//     borderRadius: 8,
//     elevation: 2
//   },
//   payButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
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
//   totalAmount: { color: '#E65100', fontWeight: 'bold', fontSize: 16 }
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

export default function AssignedExpensesListScreen({ navigation, route }) {
  const user = route.params?.user;
  const userId = user?.uid || user?.UID || route.params?.uid || '1';
  const userName = user?.name || user?.Name || 'User';

  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE = "http://192.168.43.126:5007/api";

  const fetchAssignedExpenses = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_BASE}/Expense/assignedTo/${userId}`);
      
      if (response.ok) {
        const data = await response.json();
        
        const assignedList = Array.isArray(data) ? data.map(item => ({
          id: `assigned-${item.eid || item.EID || Math.random()}`,
          originalId: item.eid || item.EID, 
          category: item.category || item.Category || 'Assigned Expense',
          date: item.date || item.Date,
          dueDate: item.dueDate || item.DueDate || null,
          assignedBy: item.AssignedByName || item.assignedByName || item.AssignedBy || item.assignedBy || 'Someone',
          description: item.description || item.Description || '',
          amount: parseFloat(item.amount || item.Amount) || 0,
        })) : [];

        setExpenseData(assignedList);
      } else {
        setExpenseData([]);
      }

    } catch (error) {
      console.log("Fetch Assigned Expenses Error:", error);
      Alert.alert("Error", "API not reachable ❌");
    } finally {
      setLoading(false);
    }
  };

  const handlePayExpense = async (item) => {
    try {
      if (!item.originalId) {
        Alert.alert("Error", "Invalid Expense ID.");
        return;
      }

      // Dono casing formats (PascalCase & camelCase) bhejein taake C# model binder theek se read kar sakay
      const updatedData = {
        EID: item.originalId,
        UID: parseInt(userId), 
        Category: item.category,
        Amount: item.amount,
        Date: item.date || new Date().toISOString(),
        DueDate: item.dueDate, 
        Description: item.description, 
        PaidBy: userName,             
        paidBy: userName,             // CamelCase fallback
        PaidByUID: parseInt(userId),  
        paidByUID: parseInt(userId),  // CamelCase fallback
        IsRecurring: 0,
        isRecurring: 0,
        AssignedToUID: null 
      };

      const response = await fetch(`${API_BASE}/Expense/${item.originalId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
      });

      if (response.ok) {
        Alert.alert(
          "Success", 
          "Expense successfully pay ho gaya hai! Ab yeh aapke remaining balance aur monthly expense mein shamil ho gaya hai."
        );
        fetchAssignedExpenses(); 
      } else {
        const errRes = await response.json().catch(() => ({}));
        Alert.alert("Error", errRes.message || "Expense pay karne mein masla aaya hai.");
      }
    } catch (error) {
      console.log("Pay Expense Error:", error);
      Alert.alert("Error", "Network connection failed.");
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchAssignedExpenses();
    }, [userId])
  );

  const totalAssignedExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);

  const getIcon = (category) => {
    const catLower = category ? category.toLowerCase() : '';
    if (catLower.includes('medical')) return 'favorite';
    if (catLower.includes('grocery')) return 'shopping-cart';
    if (catLower.includes('gas')) return 'local-fire-department';
    if (catLower.includes('water')) return 'water-drop';
    if (catLower.includes('electricity')) return 'bolt';
    if (catLower.includes('rent')) return 'home';
    return 'assignment';
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <LinearGradient colors={['#FF9800', '#F57C00']} style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.back}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Assigned Expenses</Text>
        </LinearGradient>

        <View style={styles.listContainer}>
          {loading ? (
            <ActivityIndicator size="large" color="#FF9800" style={{ marginTop: 20 }} />
          ) : (
            expenseData.map((item, index) => (
              <View key={item.id || index} style={styles.card}>
                <Icon name={getIcon(item.category)} size={28} color="#FF9800" />
                
                <View style={styles.textContainer}>
                  <Text style={styles.itemTitle}>{item.category}</Text>
                  <Text style={styles.assignedByText}>Assigned by: {item.assignedBy}</Text>
                  
                  <Text style={styles.date}>
                    Date: {item.date ? (isNaN(Date.parse(item.date)) ? item.date : new Date(item.date).toLocaleDateString()) : ''}
                  </Text>

                  {item.dueDate ? (
                    <Text style={styles.dueDateText}>
                      ⏰ Due Date: {isNaN(Date.parse(item.dueDate)) ? item.dueDate : new Date(item.dueDate).toLocaleDateString()}
                    </Text>
                  ) : null}

                  {item.description ? (
                    <Text style={styles.desc}>{item.description}</Text>
                  ) : null}
                </View>

                <View style={styles.rightContainer}>
                  <Text style={styles.amount}>Rs {item.amount.toLocaleString()}</Text>
                  
                  <TouchableOpacity 
                    style={styles.payButton} 
                    onPress={() => handlePayExpense(item)}
                  >
                    <Text style={styles.payButtonText}>Pay</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}

          {!loading && expenseData.length > 0 && (
            <View style={styles.totalCard}>
              <Text style={styles.totalText}>Total Assigned</Text>
              <Text style={styles.totalAmount}>
                Rs {totalAssignedExpense.toLocaleString()}
              </Text>
            </View>
          )}
          
          {!loading && expenseData.length === 0 && (
            <Text style={{textAlign: 'center', marginTop: 30, color: '#888', fontSize: 16}}>No assigned expenses pending.</Text>
          )}
          
          <View style={{ height: 40 }} />
        </View>
      </ScrollView>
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
  textContainer: { flex: 1, marginLeft: 10, marginRight: 10 },
  itemTitle: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  assignedByText: { fontSize: 12, fontWeight: '600', color: '#E65100', marginTop: 2 },
  date: { color: '#777', marginTop: 2, fontSize: 11 },
  dueDateText: { color: '#F57F17', fontWeight: 'bold', marginTop: 2, fontSize: 11 },
  desc: { color: '#888', fontSize: 12, fontStyle: 'italic', marginTop: 2 },
  rightContainer: { alignItems: 'flex-end' },
  amount: { color: '#E65100', fontWeight: 'bold', fontSize: 15, marginBottom: 8 },
  payButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
    elevation: 2
  },
  payButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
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
  totalAmount: { color: '#E65100', fontWeight: 'bold', fontSize: 16 }
});