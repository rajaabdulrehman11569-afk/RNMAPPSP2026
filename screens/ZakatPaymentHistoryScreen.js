// import React, { useState, useCallback } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   ActivityIndicator
// } from 'react-native';
// import { useFocusEffect } from '@react-navigation/native';

// export default function ZakatPaymentHistoryScreen({ navigation, route }) {
//   const user = route?.params?.user;
//   const zakatAmount = route?.params?.zakatDue || 0; 
//   const userId = user?.id?.toString() || user?.UID?.toString() || '1';

//   const [paymentHistory, setPaymentHistory] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // --- FETCH PAYMENT HISTORY FROM DATABASE ---
//   const fetchPaymentHistory = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(`http://192.168.43.126:5007/api/ZakatPayments/byUser/${userId}`);
//       if (response.ok) {
//         const data = await response.json();
//         setPaymentHistory(data);
//       } else {
//         Alert.alert('Error', 'Failed to fetch payment history.');
//       }
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Network Error', 'Could not connect to the server.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchPaymentHistory();
//     }, [])
//   );

//   // --- SAVE NEW PAYMENT & RECORD AS EXPENSE ---
//   const handleRecordNewPayment = async () => {
//     if (zakatAmount <= 0) {
//       Alert.alert('Notice', 'No Zakat due amount available to pay.');
//       return;
//     }

//     const today = new Date();
//     const formattedDate = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;

//     const newPaymentPayload = {
//       id: 0,
//       userId: userId,
//       date: formattedDate,
//       amount: zakatAmount,
//       status: 'Paid',
//       method: 'Online Wallet / App'
//     };

//     const expensePayload = {
//       UID: userId,
//       Title: "Zakat Payment",
//       Amount: zakatAmount,
//       Date: new Date().toISOString(),
//       Category: "Zakat"
//     };

//     try {
//       setLoading(true);

//       // 1. Save Zakat Payment record
//       const paymentResponse = await fetch('http://192.168.43.126:5007/api/ZakatPayments', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(newPaymentPayload),
//       });

//       // Agar response ok nahi hai ya text response mein success message hai toh handle karein
//       const resText = await paymentResponse.text();
//       let isSuccess = paymentResponse.ok;
      
//       if (!isSuccess && resText.includes("Zakat Payment Saved Successfully")) {
//         isSuccess = true; // Agar backend ne 200 ki bajaye text success bheja ho
//       }

//       if (!isSuccess) {
//         Alert.alert('Error', `Failed to save payment: ${resText}`);
//         return;
//       }

//       // 2. Save Zakat as an Expense so it reduces the dashboard balance
//       const expenseResponse = await fetch('http://192.168.43.126:5007/api/Expense', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(expensePayload),
//       });

//       if (!expenseResponse.ok) {
//         const expErr = await expenseResponse.text();
//         Alert.alert('Warning', `Zakat saved successfully, but failed to sync as an expense: ${expErr}`);
//       } else {
//         Alert.alert(
//           'Success', 
//           `Zakat payment of PKR ${zakatAmount.toLocaleString()} has been successfully recorded and deducted from your balance!`
//         );
//       }

//       fetchPaymentHistory(); // Refresh list from DB
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Network Error', 'Could not connect to server.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation && navigation.goBack()}>
//           <Text style={styles.backText}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Zakat Payment History</Text>
//         {user?.name && <Text style={styles.userText}>User: {user.name}</Text>}
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {/* ACTION CARD TO PAY & SAVE */}
//         <View style={styles.actionCard}>
//           <Text style={styles.actionCardTitle}>Ready to pay this year's Zakat?</Text>
//           <Text style={styles.actionCardAmount}>PKR {zakatAmount.toLocaleString()}</Text>
//           <TouchableOpacity style={styles.savePaymentButton} onPress={handleRecordNewPayment}>
//             <Text style={styles.savePaymentButtonText}>Confirm & Save Payment</Text>
//           </TouchableOpacity>
//         </View>

//         {/* HISTORY LIST HEADER */}
//         <Text style={styles.sectionHeader}>Past Payment Records</Text>

//         {/* PAYMENT LIST */}
//         {loading ? (
//           <ActivityIndicator size="large" color="#2E4C98" style={{ marginTop: 20 }} />
//         ) : paymentHistory.length === 0 ? (
//           <Text style={styles.noDataText}>No payment records found in database.</Text>
//         ) : (
//           paymentHistory.map((item) => (
//             <View key={item.id} style={styles.card}>
//               <View style={styles.cardLeft}>
//                 <Text style={styles.cardIcon}>📜</Text>
//                 <View>
//                   <Text style={styles.cardTitle}>Paid via {item.method}</Text>
//                   <Text style={styles.cardDate}>Date: {item.date}</Text>
//                 </View>
//               </View>
//               <View style={styles.cardRight}>
//                 <Text style={styles.cardAmount}>PKR {item.amount?.toLocaleString()}</Text>
//                 <View style={styles.badge}>
//                   <Text style={styles.badgeText}>{item.status}</Text>
//                 </View>
//               </View>
//             </View>
//           ))
//         )}

//         <View style={{ height: 40 }} />
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F4F6F9',
//   },
//   header: {
//     backgroundColor: '#2E4C98',
//     paddingTop: 50,
//     paddingBottom: 20,
//     paddingHorizontal: 20,
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//   },
//   backText: {
//     color: '#FFF',
//     fontSize: 16,
//     marginBottom: 8,
//   },
//   headerTitle: {
//     color: '#FFF',
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
//   userText: {
//     color: '#FFF',
//     opacity: 0.8,
//     marginTop: 4,
//     fontSize: 13,
//   },
//   scrollContainer: {
//     padding: 16,
//   },
//   actionCard: {
//     backgroundColor: '#FFF',
//     borderRadius: 12,
//     padding: 20,
//     alignItems: 'center',
//     marginBottom: 20,
//     elevation: 3,
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//   },
//   actionCardTitle: {
//     fontSize: 14,
//     color: '#555',
//     marginBottom: 4,
//   },
//   actionCardAmount: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#2E4C98',
//     marginBottom: 15,
//   },
//   savePaymentButton: {
//     backgroundColor: '#4CAF50',
//     borderRadius: 10,
//     height: 48,
//     width: '100%',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   savePaymentButtonText: {
//     color: '#FFF',
//     fontSize: 15,
//     fontWeight: 'bold',
//   },
//   sectionHeader: {
//     fontSize: 15,
//     fontWeight: 'bold',
//     color: '#000',
//     marginBottom: 10,
//   },
//   card: {
//     backgroundColor: '#FFF',
//     borderRadius: 12,
//     padding: 14,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 12,
//     elevation: 2,
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//   },
//   cardLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   cardIcon: {
//     fontSize: 28,
//     marginRight: 12,
//   },
//   cardTitle: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#000',
//     marginBottom: 2,
//   },
//   cardDate: {
//     fontSize: 12,
//     color: '#666',
//   },
//   cardRight: {
//     alignItems: 'flex-end',
//   },
//   cardAmount: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#2E4C98',
//     marginBottom: 4,
//   },
//   badge: {
//     backgroundColor: '#E8F5E9',
//     paddingHorizontal: 8,
//     paddingVertical: 2,
//     borderRadius: 6,
//   },
//   badgeText: {
//     color: '#2E7D32',
//     fontSize: 11,
//     fontWeight: 'bold',
//   },
//   noDataText: {
//     textAlign: 'center',
//     color: '#888',
//     marginTop: 20,
//     fontSize: 14,
//   },
// });
// import React, { useState, useCallback } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   ActivityIndicator
// } from 'react-native';
// import { useFocusEffect } from '@react-navigation/native';

// export default function ZakatPaymentHistoryScreen({ navigation, route }) {
//   const user = route?.params?.user;
//   const zakatAmount = route?.params?.zakatDue || 0; 
//   const userId = user?.id?.toString() || user?.UID?.toString() || '1';

//   const [paymentHistory, setPaymentHistory] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // --- FETCH PAYMENT HISTORY FROM DATABASE ---
//   const fetchPaymentHistory = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(`http://192.168.43.126:5007/api/ZakatPayments/byUser/${userId}`);
//       if (response.ok) {
//         const data = await response.json();
//         setPaymentHistory(data);
//       } else {
//         Alert.alert('Error', 'Failed to fetch payment history.');
//       }
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Network Error', 'Could not connect to the server.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchPaymentHistory();
//     }, [])
//   );

//   // --- SAVE NEW PAYMENT & RECORD AS EXPENSE ---
//   const handleRecordNewPayment = async () => {
//     if (zakatAmount <= 0) {
//       Alert.alert('Notice', 'No Zakat due amount available to pay.');
//       return;
//     }

//     const today = new Date();
//     const formattedDate = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;

//     const newPaymentPayload = {
//       id: 0,
//       userId: userId,
//       date: formattedDate,
//       amount: zakatAmount,
//       status: 'Paid',
//       method: 'Online Wallet / App'
//     };

//     // 🔥 Added the required "Description" field to satisfy C# backend validation
//     const expensePayload = {
//       UID: parseInt(userId) || 1,
//       Category: "Zakat",
//       Amount: zakatAmount,
//       Description: `Zakat Payment Paid via App (Amount: PKR ${zakatAmount})`,
//       Date: new Date().toISOString()
//     };

//     try {
//       setLoading(true);

//       // 1. Save Zakat Payment record
//       const paymentResponse = await fetch('http://192.168.43.126:5007/api/ZakatPayments', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(newPaymentPayload),
//       });

//       const resText = await paymentResponse.text();
//       let isSuccess = paymentResponse.ok;
      
//       if (!isSuccess && resText.includes("Zakat Payment Saved Successfully")) {
//         isSuccess = true; 
//       }

//       if (!isSuccess) {
//         Alert.alert('Error', `Failed to save payment: ${resText}`);
//         return;
//       }

//       // 2. Save Zakat as an Expense so it reduces the dashboard balance
//       const expenseResponse = await fetch('http://192.168.43.126:5007/api/Expense', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(expensePayload),
//       });

//       if (!expenseResponse.ok) {
//         const expErr = await expenseResponse.text();
//         Alert.alert('Warning', `Zakat saved successfully, but failed to sync as an expense: ${expErr}`);
//       } else {
//         Alert.alert(
//           'Success', 
//           `Zakat payment of PKR ${zakatAmount.toLocaleString()} has been successfully recorded and deducted from your balance!`
//         );
//       }

//       fetchPaymentHistory(); // Refresh list from DB
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Network Error', 'Could not connect to server.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation && navigation.goBack()}>
//           <Text style={styles.backText}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Zakat Payment History</Text>
//         {user?.name && <Text style={styles.userText}>User: {user.name}</Text>}
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {/* ACTION CARD TO PAY & SAVE */}
//         <View style={styles.actionCard}>
//           <Text style={styles.actionCardTitle}>Ready to pay this year's Zakat?</Text>
//           <Text style={styles.actionCardAmount}>PKR {zakatAmount.toLocaleString()}</Text>
//           <TouchableOpacity style={styles.savePaymentButton} onPress={handleRecordNewPayment}>
//             <Text style={styles.savePaymentButtonText}>Confirm & Save Payment</Text>
//           </TouchableOpacity>
//         </View>

//         {/* HISTORY LIST HEADER */}
//         <Text style={styles.sectionHeader}>Past Payment Records</Text>

//         {/* PAYMENT LIST */}
//         {loading ? (
//           <ActivityIndicator size="large" color="#2E4C98" style={{ marginTop: 20 }} />
//         ) : paymentHistory.length === 0 ? (
//           <Text style={styles.noDataText}>No payment records found in database.</Text>
//         ) : (
//           paymentHistory.map((item) => (
//             <View key={item.id} style={styles.card}>
//               <View style={styles.cardLeft}>
//                 <Text style={styles.cardIcon}>📜</Text>
//                 <View>
//                   <Text style={styles.cardTitle}>Paid via {item.method}</Text>
//                   <Text style={styles.cardDate}>Date: {item.date}</Text>
//                 </View>
//               </View>
//               <View style={styles.cardRight}>
//                 <Text style={styles.cardAmount}>PKR {item.amount?.toLocaleString()}</Text>
//                 <View style={styles.badge}>
//                   <Text style={styles.badgeText}>{item.status}</Text>
//                 </View>
//               </View>
//             </View>
//           ))
//         )}

//         <View style={{ height: 40 }} />
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F4F6F9',
//   },
//   header: {
//     backgroundColor: '#2E4C98',
//     paddingTop: 50,
//     paddingBottom: 20,
//     paddingHorizontal: 20,
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//   },
//   backText: {
//     color: '#FFF',
//     fontSize: 16,
//     marginBottom: 8,
//   },
//   headerTitle: {
//     color: '#FFF',
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
//   userText: {
//     color: '#FFF',
//     opacity: 0.8,
//     marginTop: 4,
//     fontSize: 13,
//   },
//   scrollContainer: {
//     padding: 16,
//   },
//   actionCard: {
//     backgroundColor: '#FFF',
//     borderRadius: 12,
//     padding: 20,
//     alignItems: 'center',
//     marginBottom: 20,
//     elevation: 3,
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//   },
//   actionCardTitle: {
//     fontSize: 14,
//     color: '#555',
//     marginBottom: 4,
//   },
//   actionCardAmount: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#2E4C98',
//     marginBottom: 15,
//   },
//   savePaymentButton: {
//     backgroundColor: '#4CAF50',
//     borderRadius: 10,
//     height: 48,
//     width: '100%',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   savePaymentButtonText: {
//     color: '#FFF',
//     fontSize: 15,
//     fontWeight: 'bold',
//   },
//   sectionHeader: {
//     fontSize: 15,
//     fontWeight: 'bold',
//     color: '#000',
//     marginBottom: 10,
//   },
//   card: {
//     backgroundColor: '#FFF',
//     borderRadius: 12,
//     padding: 14,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 12,
//     elevation: 2,
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//   },
//   cardLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   cardIcon: {
//     fontSize: 28,
//     marginRight: 12,
//   },
//   cardTitle: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#000',
//     marginBottom: 2,
//   },
//   cardDate: {
//     fontSize: 12,
//     color: '#666',
//   },
//   cardRight: {
//     alignItems: 'flex-end',
//   },
//   cardAmount: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#2E4C98',
//     marginBottom: 4,
//   },
//   badge: {
//     backgroundColor: '#E8F5E9',
//     paddingHorizontal: 8,
//     paddingVertical: 2,
//     borderRadius: 6,
//   },
//   badgeText: {
//     color: '#2E7D32',
//     fontSize: 11,
//     fontWeight: 'bold',
//   },
//   noDataText: {
//     textAlign: 'center',
//     color: '#888',
//     marginTop: 20,
//     fontSize: 14,
//   },
// });
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

export default function ZakatPaymentHistoryScreen({ navigation, route }) {
  // --- ALL HOOKS & VARIABLES AT THE VERY TOP LEVEL ---
  const user = route?.params?.user;
  const zakatAmount = route?.params?.zakatDue || 0; 
  const userId = user?.id?.toString() || user?.UID?.toString() || user?.uid?.toString() || '1';

  const [paymentHistory, setPaymentHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE = "http://192.168.43.126:5007/api";

  // --- FETCH PAYMENT HISTORY ---
  const fetchPaymentHistory = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/ZakatPayments/byUser/${userId}`);
      if (response.ok) {
        const data = await response.json();
        setPaymentHistory(data);
      } else {
        const expResponse = await fetch(`${API_BASE}/Expense`);
        if (expResponse.ok) {
          const expData = await expResponse.json();
          const zakatList = expData
            .filter(item => String(item.uid || item.UID) === String(userId) && (item.category || item.Category) === 'Zakat')
            .map(item => ({
              id: item.eid || item.EID || Math.random(),
              method: 'App / Online',
              date: item.date ? new Date(item.date).toLocaleDateString() : 'Today',
              amount: parseFloat(item.amount || item.Amount) || 0,
              status: 'Paid'
            }));
          setPaymentHistory(zakatList);
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useFocusEffect(
    useCallback(() => {
      fetchPaymentHistory();
    }, [fetchPaymentHistory])
  );

  // --- SAVE NEW PAYMENT & SYNC AS EXPENSE ---
  const handleRecordNewPayment = async () => {
    if (zakatAmount <= 0) {
      Alert.alert('Notice', 'No Zakat due amount available to pay.');
      return;
    }

    const today = new Date();
    const formattedDate = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;

    const newPaymentPayload = {
      id: 0,
      userId: userId,
      date: formattedDate,
      amount: zakatAmount,
      status: 'Paid',
      method: 'Online Wallet / App'
    };

    const expensePayload = {
      UID: parseInt(userId) || 1,
      Category: "Zakat",
      Amount: zakatAmount,
      Description: `Zakat Payment Paid via App (Amount: PKR ${zakatAmount})`,
      Date: new Date().toISOString()
    };

    try {
      setLoading(true);

      // 1. Save to ZakatPayments table
      await fetch(`${API_BASE}/ZakatPayments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPaymentPayload),
      }).catch(err => console.log("Zakat table post warning:", err));

      // 2. Save directly as Expense so it updates Balance and Expense List
      const expenseResponse = await fetch(`${API_BASE}/Expense`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expensePayload),
      });

      if (!expenseResponse.ok) {
        const expErr = await expenseResponse.text();
        Alert.alert('Error', `Failed to sync payment as an expense: ${expErr}`);
      } else {
        Alert.alert(
          'Success', 
          `Zakat payment of PKR ${zakatAmount.toLocaleString()} has been successfully recorded and deducted from your balance!`
        );
        fetchPaymentHistory();
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Network Error', 'Could not connect to server.');
    } finally {
      setLoading(false);
    }
  };

  // --- RENDER SECTION (No early returns above this line) ---
  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation && navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Zakat Payment History</Text>
        {user?.name && <Text style={styles.userText}>User: {user.name}</Text>}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* ACTION CARD TO PAY & SAVE */}
        <View style={styles.actionCard}>
          <Text style={styles.actionCardTitle}>Ready to pay this year's Zakat?</Text>
          <Text style={styles.actionCardAmount}>PKR {zakatAmount.toLocaleString()}</Text>
          <TouchableOpacity style={styles.savePaymentButton} onPress={handleRecordNewPayment}>
            <Text style={styles.savePaymentButtonText}>Confirm & Save Payment</Text>
          </TouchableOpacity>
        </View>

        {/* HISTORY LIST HEADER */}
        <Text style={styles.sectionHeader}>Past Payment Records</Text>

        {/* PAYMENT LIST */}
        {loading ? (
          <ActivityIndicator size="large" color="#2E4C98" style={{ marginTop: 20 }} />
        ) : paymentHistory.length === 0 ? (
          <Text style={styles.noDataText}>No payment records found in database.</Text>
        ) : (
          paymentHistory.map((item, index) => (
            <View key={item.id || index} style={styles.card}>
              <View style={styles.cardLeft}>
                <Text style={styles.cardIcon}>📜</Text>
                <View>
                  <Text style={styles.cardTitle}>Paid via {item.method || 'App'}</Text>
                  <Text style={styles.cardDate}>Date: {item.date}</Text>
                </View>
              </View>
              <View style={styles.cardRight}>
                <Text style={styles.cardAmount}>PKR {item.amount?.toLocaleString()}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.status || 'Paid'}</Text>
                </View>
              </View>
            </View>
          ))
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  header: {
    backgroundColor: '#2E4C98',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  backText: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 8,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  userText: {
    color: '#FFF',
    opacity: 0.8,
    marginTop: 4,
    fontSize: 13,
  },
  scrollContainer: {
    padding: 16,
  },
  actionCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  actionCardTitle: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
  actionCardAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E4C98',
    marginBottom: 15,
  },
  savePaymentButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 10,
    height: 48,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  savePaymentButtonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  sectionHeader: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 2,
  },
  cardDate: {
    fontSize: 12,
    color: '#666',
  },
  cardRight: {
    alignItems: 'flex-end',
  },
  cardAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E4C98',
    marginBottom: 4,
  },
  badge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    color: '#2E7D32',
    fontSize: 11,
    fontWeight: 'bold',
  },
  noDataText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 20,
    fontSize: 14,
  },
});