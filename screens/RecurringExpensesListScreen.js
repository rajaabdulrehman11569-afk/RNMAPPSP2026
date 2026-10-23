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

// export default function RecurringExpensesListScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || '1';

//   const [recurringData, setRecurringData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const fetchRecurringExpenses = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(`${API_BASE}/RecurringExpense/byUser/${userId}`);
      
//       if (response.ok) {
//         const data = await response.json();
//         setRecurringData(Array.isArray(data) ? data : []);
//       } else {
//         setRecurringData([]);
//       }
//     } catch (error) {
//       console.log("Fetch Recurring Error:", error);
//       Alert.alert("Error", "Could not fetch recurring expenses ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchRecurringExpenses();
//     }, [userId])
//   );

//   const totalRecurring = recurringData.reduce((sum, item) => sum + (parseFloat(item.amount || item.Amount) || 0), 0);

//   return (
//     <View style={{ flex: 1 }}>
//       <ScrollView style={styles.container}>
//         {/* HEADER */}
//         <LinearGradient colors={['#607D8B', '#455A64']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Recurring Expenses</Text>
//           <Text style={{ color: '#fff', fontSize: 13, marginTop: 4 }}>Auto-pay active for this month 🔄</Text>
//         </LinearGradient>

//         <View style={styles.listContainer}>
//           {loading ? (
//             <ActivityIndicator size="large" color="#607D8B" style={{ marginTop: 20 }} />
//           ) : (
//             recurringData.map((item, index) => (
//               <View key={item.id || index} style={styles.card}>
//                 <Icon name="autorenew" size={28} color="#607D8B" />
                
//                 <View style={styles.textContainer}>
//                   <Text style={styles.itemTitle}>{item.category || item.Category}</Text>
//                   <Text style={styles.autoPayBadge}>Auto-Pay: Every Month 🔄</Text>
//                   {item.description ? (
//                     <Text style={styles.desc}>{item.description || item.Description}</Text>
//                   ) : null}
//                 </View>

//                 <View style={{ alignItems: 'flex-end' }}>
//                   <Text style={styles.amount}>
//                     Rs {parseFloat(item.amount || item.Amount || 0).toLocaleString()}
//                   </Text>
//                   <Text style={styles.statusText}>Paid This Month ✓</Text>
//                 </View>
//               </View>
//             ))
//           )}

//           {!loading && recurringData.length > 0 && (
//             <View style={styles.totalCard}>
//               <Text style={styles.totalText}>Total Auto-Pay Amount</Text>
//               <Text style={styles.totalAmount}>
//                 Rs {totalRecurring.toLocaleString()}
//               </Text>
//             </View>
//           )}
          
//           {!loading && recurringData.length === 0 && (
//             <View style={{ alignItems: 'center', marginTop: 40 }}>
//               <Icon name="event-repeat" size={50} color="#ccc" />
//               <Text style={{ textAlign: 'center', marginTop: 10, color: '#888', fontSize: 16 }}>No recurring expenses set yet.</Text>
//             </View>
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
//   title: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginTop: 8 },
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
//   textContainer: { flex: 1, marginLeft: 12, marginRight: 8 },
//   itemTitle: { fontSize: 16, fontWeight: 'bold', color: '#000' },
//   autoPayBadge: { fontSize: 11, fontWeight: '600', color: '#607D8B', marginTop: 2 },
//   statusText: { fontSize: 11, color: '#4CAF50', fontWeight: 'bold', marginTop: 4 },
//   desc: { color: '#888', fontSize: 12, fontStyle: 'italic', marginTop: 2 },
//   amount: { color: '#607D8B', fontWeight: 'bold', fontSize: 15 },
//   totalCard: {
//     backgroundColor: '#fff',
//     margin: 10,
//     padding: 15,
//     borderRadius: 15,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     elevation: 3,
//   },
//   totalText: { fontSize: 15, fontWeight: 'bold', color: '#555' },
//   totalAmount: { color: '#607D8B', fontWeight: 'bold', fontSize: 16 }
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

// export default function RecurringExpensesListScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || '1';

//   const [recurringData, setRecurringData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const fetchRecurringExpenses = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(`${API_BASE}/Expense`);
      
//       if (response.ok) {
//         const data = await response.json();
//         const filteredList = Array.isArray(data) 
//           ? data.filter(item => {
//               const itemUid = String(item.uid || item.UID || '');
//               const desc = item.description || item.Description || '';
//               return itemUid === String(userId) && desc.includes('[Recurring - Auto Pay]');
//             })
//           : [];
//         setRecurringData(filteredList);
//       } else {
//         setRecurringData([]);
//       }
//     } catch (error) {
//       console.log("Fetch Recurring Error:", error);
//       Alert.alert("Error", "Could not fetch recurring expenses ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchRecurringExpenses();
//     }, [userId])
//   );

//   const totalRecurring = recurringData.reduce((sum, item) => sum + (parseFloat(item.amount || item.Amount) || 0), 0);

//   return (
//     <View style={{ flex: 1 }}>
//       <ScrollView style={styles.container}>
//         {/* HEADER */}
//         <LinearGradient colors={['#607D8B', '#455A64']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Recurring Expenses</Text>
//           <Text style={{ color: '#fff', fontSize: 13, marginTop: 4 }}>Auto-pay active for this month 🔄</Text>
//         </LinearGradient>

//         <View style={styles.listContainer}>
//           {loading ? (
//             <ActivityIndicator size="large" color="#607D8B" style={{ marginTop: 20 }} />
//           ) : (
//             recurringData.map((item, index) => (
//               <View key={item.id || index} style={styles.card}>
//                 <Icon name="autorenew" size={28} color="#607D8B" />
                
//                 <View style={styles.textContainer}>
//                   <Text style={styles.itemTitle}>{item.category || item.Category}</Text>
//                   <Text style={styles.autoPayBadge}>Auto-Pay: Every Month 🔄</Text>
//                   {item.description ? (
//                     <Text style={styles.desc}>{item.description || item.Description}</Text>
//                   ) : null}
//                 </View>

//                 <View style={{ alignItems: 'flex-end' }}>
//                   <Text style={styles.amount}>
//                     Rs {parseFloat(item.amount || item.Amount || 0).toLocaleString()}
//                   </Text>
//                   <Text style={styles.statusText}>Paid This Month ✓</Text>
//                 </View>
//               </View>
//             ))
//           )}

//           {!loading && recurringData.length > 0 && (
//             <View style={styles.totalCard}>
//               <Text style={styles.totalText}>Total Auto-Pay Amount</Text>
//               <Text style={styles.totalAmount}>
//                 Rs {totalRecurring.toLocaleString()}
//               </Text>
//             </View>
//           )}
          
//           {!loading && recurringData.length === 0 && (
//             <View style={{ alignItems: 'center', marginTop: 40 }}>
//               <Icon name="event-repeat" size={50} color="#ccc" />
//               <Text style={{ textAlign: 'center', marginTop: 10, color: '#888', fontSize: 16 }}>No recurring expenses set yet.</Text>
//             </View>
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
//   title: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginTop: 8 },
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
//   textContainer: { flex: 1, marginLeft: 12, marginRight: 8 },
//   itemTitle: { fontSize: 16, fontWeight: 'bold', color: '#000' },
//   autoPayBadge: { fontSize: 11, fontWeight: '600', color: '#607D8B', marginTop: 2 },
//   statusText: { fontSize: 11, color: '#4CAF50', fontWeight: 'bold', marginTop: 4 },
//   desc: { color: '#888', fontSize: 12, fontStyle: 'italic', marginTop: 2 },
//   amount: { color: '#607D8B', fontWeight: 'bold', fontSize: 15 },
//   totalCard: {
//     backgroundColor: '#fff',
//     margin: 10,
//     padding: 15,
//     borderRadius: 15,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     elevation: 3,
//   },
//   totalText: { fontSize: 15, fontWeight: 'bold', color: '#555' },
//   totalAmount: { color: '#607D8B', fontWeight: 'bold', fontSize: 16 }
// });







import React, { useState, useCallback } from 'react'; 
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator, 
  Alert,
  Modal,
  Switch
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useFocusEffect } from '@react-navigation/native';

export default function RecurringExpensesListScreen({ navigation, route }) {
  // --- ALL HOOKS AT THE TOP LEVEL ---
  const user = route.params?.user;
  const userId = user?.uid || user?.UID || route.params?.uid || '1';

  const [recurringData, setRecurringData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit Modal States
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [isEnabled, setIsEnabled] = useState(true);
  const [updating, setUpdating] = useState(false);

  const API_BASE = "http://192.168.43.126:5007/api";

  const fetchRecurringExpenses = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/Expense`);
      
      if (response.ok) {
        const data = await response.json();
        const filteredList = Array.isArray(data) 
          ? data.filter(item => {
              const itemUid = String(item.uid || item.UID || '');
              const desc = item.description || item.Description || '';
              return itemUid === String(userId) && desc.includes('[Recurring - Auto Pay]');
            })
          : [];
        setRecurringData(filteredList);
      } else {
        setRecurringData([]);
      }
    } catch (error) {
      console.log("Fetch Recurring Error:", error);
      Alert.alert("Error", "Could not fetch recurring expenses ❌");
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchRecurringExpenses();
    }, [userId])
  );

  // Open Edit Modal
  const handleOpenEdit = (item) => {
    setSelectedExpense(item);
    const desc = item.description || item.Description || '';
    const isCurrentlyDisabled = desc.includes('[Status: Disabled]');
    setIsEnabled(!isCurrentlyDisabled);
    setModalVisible(true);
  };

  // Save Enable/Disable Status
  const handleSaveStatus = async () => {
    if (!selectedExpense) return;

    try {
      setUpdating(true);
      const expenseId = selectedExpense.eid || selectedExpense.EID;
      let currentDesc = selectedExpense.description || selectedExpense.Description || '';

      currentDesc = currentDesc.replace(' [Status: Active]', '').replace(' [Status: Disabled]', '');
      const newStatusTag = isEnabled ? ' [Status: Active]' : ' [Status: Disabled]';
      const updatedDescription = currentDesc + newStatusTag;

      const updatedPayload = {
        EID: expenseId,
        UID: parseInt(userId),
        Category: selectedExpense.category || selectedExpense.Category,
        Amount: parseFloat(selectedExpense.amount || selectedExpense.Amount),
        Description: updatedDescription,
        Date: selectedExpense.date || selectedExpense.Date,
        AssignedToUID: 0
      };

      const response = await fetch(`${API_BASE}/Expense/${expenseId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPayload),
      });

      if (response.ok) {
        Alert.alert("Success", isEnabled ? "Auto-pay Enabled ho gaya hai! ✅" : "Auto-pay Disable kar diya gaya hai (Next month pay nahi hoga) ⏸️");
        setModalVisible(false);
        fetchRecurringExpenses();
      } else {
        Alert.alert("Error", "Status update karne mein masla aaya hai.");
      }
    } catch (error) {
      console.log("Update Error:", error);
      Alert.alert("Error", "Network connection failed.");
    } finally {
      setUpdating(false);
    }
  };

  const totalRecurring = recurringData.reduce((sum, item) => {
    const desc = item.description || item.Description || '';
    const isDisabled = desc.includes('[Status: Disabled]');
    if (isDisabled) return sum;
    return sum + (parseFloat(item.amount || item.Amount) || 0);
  }, 0);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        {/* HEADER */}
        <LinearGradient colors={['#607D8B', '#455A64']} style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.back}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Recurring Expenses</Text>
          <Text style={{ color: '#fff', fontSize: 13, marginTop: 4 }}>Auto-pay active management 🔄</Text>
        </LinearGradient>

        <View style={styles.listContainer}>
          {loading ? (
            <ActivityIndicator size="large" color="#607D8B" style={{ marginTop: 20 }} />
          ) : (
            recurringData.map((item, index) => {
              const desc = item.description || item.Description || '';
              const isDisabled = desc.includes('[Status: Disabled]');

              return (
                <View key={item.id || index} style={[styles.card, isDisabled && { backgroundColor: '#f9f9f9', opacity: 0.7 }]}>
                  <Icon name="autorenew" size={28} color={isDisabled ? "#999" : "#607D8B"} />
                  
                  <View style={styles.textContainer}>
                    <Text style={[styles.itemTitle, isDisabled && { textDecorationLine: 'line-through', color: '#777' }]}>
                      {item.category || item.Category}
                    </Text>
                    <Text style={[styles.autoPayBadge, isDisabled ? { color: '#D32F2F' } : { color: '#4CAF50' }]}>
                      {isDisabled ? "Status: Disabled (Paused ⏸️)" : "Status: Active (Auto-Pay On 🔄)"}
                    </Text>
                    {desc ? (
                      <Text style={styles.desc}>{desc}</Text>
                    ) : null}
                  </View>

                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={[styles.amount, isDisabled && { color: '#999' }]}>
                      Rs {parseFloat(item.amount || item.Amount || 0).toLocaleString()}
                    </Text>
                    
                    <TouchableOpacity 
                      style={styles.editButton}
                      onPress={() => handleOpenEdit(item)}
                    >
                      <Text style={styles.editButtonText}>Edit</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })
          )}

          {!loading && recurringData.length > 0 && (
            <View style={styles.totalCard}>
              <Text style={styles.totalText}>Active Auto-Pay Total</Text>
              <Text style={styles.totalAmount}>
                Rs {totalRecurring.toLocaleString()}
              </Text>
            </View>
          )}
          
          {!loading && recurringData.length === 0 && (
            <View style={{ alignItems: 'center', marginTop: 40 }}>
              <Icon name="event-repeat" size={50} color="#ccc" />
              <Text style={{ textAlign: 'center', marginTop: 10, color: '#888', fontSize: 16 }}>No recurring expenses set yet.</Text>
            </View>
          )}
          
          <View style={{ height: 40 }} />
        </View>
      </ScrollView>

      {/* EDIT MODAL */}
      <Modal visible={modalVisible} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Manage Auto-Pay</Text>
            <Text style={{ color: '#666', fontSize: 13, marginBottom: 20, textAlign: 'center' }}>
              {selectedExpense?.category || selectedExpense?.Category} ke liye auto-pay status tabdeel karein:
            </Text>

            <View style={styles.switchRow}>
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: isEnabled ? '#4CAF50' : '#D32F2F' }}>
                {isEnabled ? "Enable (Auto-Pay On)" : "Disable (Paused)"}
              </Text>
              <Switch
                trackColor={{ false: "#d7d7d7", true: "#A5D6A7" }}
                thumbColor={isEnabled ? "#4CAF50" : "#f4f3f4"}
                onValueChange={(val) => setIsEnabled(val)}
                value={isEnabled}
              />
            </View>

            <Text style={{ fontSize: 11, color: '#888', textAlign: 'center', marginBottom: 20, fontStyle: 'italic' }}>
              {isEnabled ? "Yeh expense is month aur aane wale mahino mein pay hoga." : "Aapne disable kar diya hai, is month yeh auto-pay nahi hoga."}
            </Text>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
              <TouchableOpacity 
                style={[styles.modalBtn, { backgroundColor: '#ccc', marginRight: 5, flex: 1 }]} 
                onPress={() => setModalVisible(false)}
              >
                <Text style={{ color: '#333', fontWeight: 'bold', textAlign: 'center' }}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.modalBtn, { backgroundColor: '#607D8B', marginLeft: 5, flex: 1, opacity: updating ? 0.7 : 1 }]} 
                onPress={handleSaveStatus}
                disabled={updating}
              >
                <Text style={{ color: '#fff', fontWeight: 'bold', textAlign: 'center' }}>
                  {updating ? "Saving..." : "Save"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  header: { padding: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  back: { color: '#fff', fontSize: 16 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginTop: 8 },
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
  textContainer: { flex: 1, marginLeft: 12, marginRight: 8 },
  itemTitle: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  autoPayBadge: { fontSize: 11, fontWeight: '600', marginTop: 2 },
  desc: { color: '#888', fontSize: 12, fontStyle: 'italic', marginTop: 2 },
  amount: { color: '#607D8B', fontWeight: 'bold', fontSize: 15, marginBottom: 8 },
  editButton: {
    backgroundColor: '#607D8B',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 8,
    elevation: 1
  },
  editButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  totalCard: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 3,
  },
  totalText: { fontSize: 15, fontWeight: 'bold', color: '#555' },
  totalAmount: { color: '#607D8B', fontWeight: 'bold', fontSize: 16 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, marginBottom: 15, borderWidth: 1, borderColor: '#eee' },
  modalBtn: { paddingVertical: 12, borderRadius: 10, alignItems: 'center' }
});