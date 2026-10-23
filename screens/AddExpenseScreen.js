// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   Modal
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { Picker } from '@react-native-picker/picker';

// export default function AddExpenseScreen({ navigation, route }) {
//   const user = route.params?.user;

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
  
//   // Custom Date States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Date Formatting Helper (YYYY-MM-DD)
//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const handleCategoryChange = (itemValue) => {
//     if (itemValue === 'AddChild') {
//       navigation.navigate('AddChildScreen', { user });
//       return;
//     } else if (itemValue === 'ZakatExpense') {
//       // FIX: Matched exact name registered in App.js ('AddZakatAsset')
//       navigation.navigate('AddZakatAsset', { user });
//       return;
//     }
//     setCategory(itemValue);
//   };

//   const handleSaveExpense = () => {
//     if (!amount) {
//       Alert.alert("Error", "Please fill Amount");
//       return;
//     }

//     // Local success flow without backend
//     Alert.alert("Success", "Expense Added Locally! ✅", [
//       { text: "OK", onPress: () => navigation.goBack() }
//     ]);
//   };

//   const changeDateDays = (days) => {
//     const newDate = new Date(selectedDate);
//     newDate.setDate(newDate.getDate() + days);
//     setSelectedDate(newDate);
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.back}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.title}>Add Expense</Text>
//         <Text style={{color: '#fff', opacity: 0.8}}>Logging as: {user?.name || 'Amir'}</Text>
//       </LinearGradient>

//       <View style={styles.card}>
//         <Text style={styles.label}>Expense Category</Text>
//         <View style={styles.dropdownWrapper}>
//           <Picker
//             selectedValue={category}
//             onValueChange={(itemValue) => handleCategoryChange(itemValue)}
//             style={styles.picker}
//             dropdownIconColor="black"
//           >
//             <Picker.Item label="🛒 Grocery" value="Grocery" color="#000" />
//             <Picker.Item label="👶 Add Child" value="AddChild" color="#E53935" />
//             <Picker.Item label="💰 Zakat Asset (Open Screen)" value="ZakatExpense" color="#E53935" />
//             <Picker.Item label="⚡ Electricity Bill" value="Electricity" color="#000" />
//             <Picker.Item label="🔥 Gas Bill" value="Gas" color="#000" />
//             <Picker.Item label="💧 Water Bill" value="Water" color="#000" />
//             <Picker.Item label="🏠 Rent" value="Rent" color="#000" />
//             <Picker.Item label="💊 Medical" value="Medical" color="#000" />
//             <Picker.Item label="⚙️ Others" value="Others" color="#000" />
//           </Picker>
//         </View>
//       </View>

//       <View style={styles.card}>
//         <Text style={styles.label}>Amount (Rs)</Text>
//         <TextInput
//           placeholder="e.g. 1500"
//           placeholderTextColor="#888"
//           value={amount}
//           onChangeText={setAmount}
//           keyboardType="numeric"
//           style={styles.input}
//         />
//       </View>

//       <View style={styles.card}>
//         <Text style={styles.label}>Description</Text>
//         <TextInput
//           placeholder="Add notes..."
//           placeholderTextColor="#888"
//           value={description}
//           onChangeText={setDescription}
//           style={styles.input}
//         />
//       </View>

//       <View style={styles.card}>
//         <Text style={styles.label}>Date</Text>
//         <TouchableOpacity 
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowCalendarModal(true)}
//         >
//           <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//           <Text style={{ fontSize: 18 }}>📅</Text>
//         </TouchableOpacity>
//       </View>

//       <TouchableOpacity style={styles.button} onPress={handleSaveExpense}>
//         <Text style={styles.btnText}>Save Expense</Text>
//       </TouchableOpacity>

//       <Modal
//         visible={showCalendarModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowCalendarModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Date</Text>
            
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
              
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//                 <Text style={{ color: '#777', fontSize: 12 }}>
//                   {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
//                 </Text>
//               </View>

//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.quickDateRow}>
//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => setSelectedDate(new Date())}
//               >
//                 <Text style={styles.quickDateChipText}>Today</Text>
//               </TouchableOpacity>

//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => {
//                   const yesterday = new Date();
//                   yesterday.setDate(yesterday.getDate() - 1);
//                   setSelectedDate(yesterday);
//                 }}
//               >
//                 <Text style={styles.quickDateChipText}>Yesterday</Text>
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity 
//               style={styles.confirmBtn}
//               onPress={() => setShowCalendarModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   dropdownWrapper: { backgroundColor: '#f9f9f9', borderRadius: 10, borderWidth: 1, borderColor: '#eee' },
//   picker: { color: '#000' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   datePickerInput: {
//     backgroundColor: '#f9f9f9',
//     padding: 12,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#eee',
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center'
//   },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   calendarCard: {
//     width: '85%',
//     backgroundColor: '#fff',
//     borderRadius: 16,
//     padding: 20,
//     alignItems: 'center',
//     elevation: 5,
//   },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     width: '100%',
//     marginVertical: 10,
//   },
//   dateNavBtn: {
//     backgroundColor: '#E53935',
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: -2 },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   quickDateRow: { flexDirection: 'row', marginTop: 15, marginBottom: 20 },
//   quickDateChip: {
//     backgroundColor: '#FFEBEE',
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     borderRadius: 20,
//     marginHorizontal: 5,
//     borderWidth: 1,
//     borderColor: '#FFCDD2',
//   },
//   quickDateChipText: { color: '#C62828', fontSize: 12, fontWeight: '600' },
//   confirmBtn: {
//     backgroundColor: '#E53935',
//     width: '100%',
//     paddingVertical: 12,
//     borderRadius: 10,
//     alignItems: 'center',
//   }
// });
// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   Modal,
//   FlatList,
//   ActivityIndicator
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

// const CATEGORIES = [
//   { label: '🛒 Grocery', value: 'Grocery', assignable: true },
//   { label: '👶 Add Child', value: 'AddChild', assignable: false, special: true },
//   { label: '💰 Zakat Asset (Open Screen)', value: 'ZakatExpense', assignable: false, special: true },
//   { label: '⚡ Electricity Bill', value: 'Electricity', assignable: true },
//   { label: '🔥 Gas Bill', value: 'Gas', assignable: true },
//   { label: '💧 Water Bill', value: 'Water', assignable: true },
//   { label: '🏠 Rent', value: 'Rent', assignable: true },
//   { label: '💊 Medical', value: 'Medical', assignable: true },
//   { label: '⚙️ Others', value: 'Others', assignable: true },
// ];

// export default function AddExpenseScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid;

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   // Custom Date States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Category dropdown + family member assignment states
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [showMembersModal, setShowMembersModal] = useState(false);
//   const [members, setMembers] = useState([]);
//   const [loadingMembers, setLoadingMembers] = useState(false);
//   const [assigningCategory, setAssigningCategory] = useState(null); // konsi category assign ho rahi ha
//   const [assignments, setAssignments] = useState({}); // { Grocery: {...member}, Rent: {...member} }

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Member object ke fields apne backend ke hisab se adjust karein
//   const memberName = (m) => m?.name || m?.Name || m?.childName || 'Member';
//   const memberId = (m) => m?.id || m?.Id || m?.childId;

//   const fetchMembers = async () => {
//     try {
//       setLoadingMembers(true);
//       // ⚠️ Apni API ka sahi endpoint lagayen jahan se user ke add kiye hue family members aate hain
//       const res = await fetch(`${API_BASE}/Child/user/${userId}`);
//       if (res.ok) {
//         const data = await res.json();
//         setMembers(Array.isArray(data) ? data : []);
//       } else {
//         setMembers([]);
//       }
//     } catch (e) {
//       console.log("Fetch members error:", e);
//       Alert.alert("Network Error", "Family members load nahi ho sakay ❌");
//     } finally {
//       setLoadingMembers(false);
//     }
//   };

//   const openAssign = (categoryValue) => {
//     setAssigningCategory(categoryValue);
//     setShowMembersModal(true);
//     fetchMembers();
//   };

//   const selectMember = (member) => {
//     setAssignments(prev => ({ ...prev, [assigningCategory]: member }));
//     setShowMembersModal(false);
//   };

//   const clearAssignment = (categoryValue) => {
//     setAssignments(prev => {
//       const copy = { ...prev };
//       delete copy[categoryValue];
//       return copy;
//     });
//   };

//   const handleCategoryChange = (itemValue) => {
//     setShowCategoryModal(false);
//     if (itemValue === 'AddChild') {
//       navigation.navigate('AddChildScreen', { user });
//       return;
//     } else if (itemValue === 'ZakatExpense') {
//       navigation.navigate('AddZakatAsset', { user });
//       return;
//     }
//     setCategory(itemValue);
//   };

//   const handleSaveExpense = async () => {
//     if (!amount.trim()) {
//       Alert.alert("Error", "Please fill Amount");
//       return;
//     }

//     const assigned = assignments[category];

//     // Matching exact properties of C# Expense model (UID, Category, Description, Amount, Date)
//     const expensePayload = {
//       UID: parseInt(userId) || 1,
//       Category: category,
//       Amount: parseFloat(amount) || 0,
//       Description: description || '',
//       Date: formatDate(selectedDate),
//       AssignedTo: assigned ? memberId(assigned) : null // backend model me ye field add karni hogi
//     };

//     try {
//       setSubmitting(true);
//       const response = await fetch(`${API_BASE}/Expense`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(expensePayload),
//       });

//       if (response.ok) {
//         Alert.alert("Success", "Expense Saved to Database! ✅", [
//           { text: "OK", onPress: () => navigation.goBack() }
//         ]);
//       } else {
//         const errText = await response.text();
//         Alert.alert("Error", `Failed to save expense: ${errText}`);
//       }
//     } catch (error) {
//       console.log("Save Expense Error:", error);
//       Alert.alert("Network Error", "Could not connect to the server ❌");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const changeDateDays = (days) => {
//     const newDate = new Date(selectedDate);
//     newDate.setDate(newDate.getDate() + days);
//     setSelectedDate(newDate);
//   };

//   return (
//     <>
//     <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//       <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.back}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.title}>Add Expense</Text>
//         <Text style={{ color: '#fff', opacity: 0.8 }}>Logging as: {user?.name || 'User'}</Text>
//       </LinearGradient>

//       {/* Category */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Expense Category</Text>
//         <TouchableOpacity
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowCategoryModal(true)}
//         >
//           <Text style={styles.dateText}>
//             {CATEGORIES.find(c => c.value === category)?.label}
//           </Text>
//           <Text>▼</Text>
//         </TouchableOpacity>
//         {assignments[category] && (
//           <Text style={{ marginTop: 8, color: '#E53935' }}>
//             Assigned to: {memberName(assignments[category])}
//           </Text>
//         )}
//       </View>

//       {/* Amount */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Amount (Rs)</Text>
//         <TextInput
//           placeholder="e.g. 1500"
//           placeholderTextColor="#888"
//           value={amount}
//           onChangeText={setAmount}
//           keyboardType="numeric"
//           style={styles.input}
//         />
//       </View>

//       {/* Description */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Description</Text>
//         <TextInput
//           placeholder="Add notes..."
//           placeholderTextColor="#888"
//           value={description}
//           onChangeText={setDescription}
//           style={styles.input}
//         />
//       </View>

//       {/* Date */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Date</Text>
//         <TouchableOpacity
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowCalendarModal(true)}
//         >
//           <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//           <Text style={{ fontSize: 18 }}>📅</Text>
//         </TouchableOpacity>
//       </View>

//       <TouchableOpacity
//         style={[styles.button, submitting && { opacity: 0.7 }]}
//         onPress={handleSaveExpense}
//         disabled={submitting}
//       >
//         <Text style={styles.btnText}>
//           {submitting ? "Saving..." : "Save Expense"}
//         </Text>
//       </TouchableOpacity>
//     </ScrollView>

//       {/* Calendar Modal */}
//       <Modal
//         visible={showCalendarModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowCalendarModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Date</Text>

//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>

//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//                 <Text style={{ color: '#777', fontSize: 12 }}>
//                   {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
//                 </Text>
//               </View>

//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.quickDateRow}>
//               <TouchableOpacity
//                 style={styles.quickDateChip}
//                 onPress={() => setSelectedDate(new Date())}
//               >
//                 <Text style={styles.quickDateChipText}>Today</Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={styles.quickDateChip}
//                 onPress={() => {
//                   const yesterday = new Date();
//                   yesterday.setDate(yesterday.getDate() - 1);
//                   setSelectedDate(yesterday);
//                 }}
//               >
//                 <Text style={styles.quickDateChipText}>Yesterday</Text>
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity
//               style={styles.confirmBtn}
//               onPress={() => setShowCalendarModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Category dropdown modal */}
//       <Modal
//         visible={showCategoryModal}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setShowCategoryModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { alignItems: 'stretch', maxHeight: '80%' }]}>
//             <Text style={styles.modalTitle}>Select Category</Text>
//             <FlatList
//               data={CATEGORIES}
//               keyExtractor={(item) => item.value}
//               renderItem={({ item }) => {
//                 const assigned = assignments[item.value];
//                 return (
//                   <View style={styles.catRow}>
//                     <TouchableOpacity
//                       style={{ flex: 1 }}
//                       onPress={() => handleCategoryChange(item.value)}
//                     >
//                       <Text style={[styles.catLabel, item.special && { color: '#E53935' }]}>
//                         {item.label}
//                       </Text>
//                       {assigned && (
//                         <Text style={styles.assignedText}>👤 {memberName(assigned)}</Text>
//                       )}
//                     </TouchableOpacity>

//                     {item.assignable && (
//                       <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                         {assigned && (
//                           <TouchableOpacity onPress={() => clearAssignment(item.value)}>
//                             <Text style={{ color: '#999', marginRight: 8, fontSize: 16 }}>✕</Text>
//                           </TouchableOpacity>
//                         )}
//                         <TouchableOpacity
//                           style={styles.assignBtn}
//                           onPress={() => openAssign(item.value)}
//                         >
//                           <Text style={styles.assignBtnText}>{assigned ? 'Change' : 'Assign'}</Text>
//                         </TouchableOpacity>
//                       </View>
//                     )}
//                   </View>
//                 );
//               }}
//             />
//             <TouchableOpacity
//               style={[styles.confirmBtn, { marginTop: 15 }]}
//               onPress={() => setShowCategoryModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Family members modal */}
//       <Modal
//         visible={showMembersModal}
//         transparent
//         animationType="slide"
//         onRequestClose={() => setShowMembersModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { alignItems: 'stretch', maxHeight: '70%' }]}>
//             <Text style={styles.modalTitle}>Assign to Family Member</Text>

//             {loadingMembers ? (
//               <ActivityIndicator size="large" color="#E53935" />
//             ) : members.length === 0 ? (
//               <View style={{ alignItems: 'center', paddingVertical: 20 }}>
//                 <Text style={{ color: '#777', marginBottom: 12 }}>Koi family member add nahi hai</Text>
//                 <TouchableOpacity
//                   style={styles.assignBtn}
//                   onPress={() => {
//                     setShowMembersModal(false);
//                     setShowCategoryModal(false);
//                     navigation.navigate('AddChildScreen', { user });
//                   }}
//                 >
//                   <Text style={styles.assignBtnText}>+ Add Member</Text>
//                 </TouchableOpacity>
//               </View>
//             ) : (
//               <FlatList
//                 data={members}
//                 keyExtractor={(item, index) => String(memberId(item) ?? index)}
//                 renderItem={({ item }) => (
//                   <TouchableOpacity style={styles.memberRow} onPress={() => selectMember(item)}>
//                     <Text style={styles.memberName}>👤 {memberName(item)}</Text>
//                   </TouchableOpacity>
//                 )}
//               />
//             )}

//             <TouchableOpacity
//               style={[styles.confirmBtn, { marginTop: 15 }]}
//               onPress={() => setShowMembersModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Cancel</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   datePickerInput: {
//     backgroundColor: '#f9f9f9',
//     padding: 12,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#eee',
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center'
//   },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   calendarCard: {
//     width: '85%',
//     backgroundColor: '#fff',
//     borderRadius: 16,
//     padding: 20,
//     alignItems: 'center',
//     elevation: 5,
//   },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     width: '100%',
//     marginVertical: 10,
//   },
//   dateNavBtn: {
//     backgroundColor: '#E53935',
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: -2 },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   quickDateRow: { flexDirection: 'row', marginTop: 15, marginBottom: 20 },
//   quickDateChip: {
//     backgroundColor: '#FFEBEE',
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     borderRadius: 20,
//     marginHorizontal: 5,
//     borderWidth: 1,
//     borderColor: '#FFCDD2',
//   },
//   quickDateChipText: { color: '#C62828', fontSize: 12, fontWeight: '600' },
//   confirmBtn: {
//     backgroundColor: '#E53935',
//     width: '100%',
//     paddingVertical: 12,
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   catRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   catLabel: { fontSize: 16, color: '#000' },
//   assignedText: { fontSize: 12, color: '#E53935', marginTop: 2 },
//   assignBtn: {
//     backgroundColor: '#E53935',
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     borderRadius: 16,
//   },
//   assignBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
//   memberRow: {
//     paddingVertical: 14,
//     paddingHorizontal: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   memberName: { fontSize: 16, color: '#222' },
// });
// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   Modal,
//   FlatList,
//   ActivityIndicator
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

// const CATEGORIES = [
//   { label: '🛒 Grocery', value: 'Grocery', assignable: true },
//   { label: '👶 Add Child', value: 'AddChild', assignable: false, special: true },
//   { label: '💰 Zakat Asset (Open Screen)', value: 'ZakatExpense', assignable: false, special: true },
//   { label: '⚡ Electricity Bill', value: 'Electricity', assignable: true },
//   { label: '🔥 Gas Bill', value: 'Gas', assignable: true },
//   { label: '💧 Water Bill', value: 'Water', assignable: true },
//   { label: '🏠 Rent', value: 'Rent', assignable: true },
//   { label: '💊 Medical', value: 'Medical', assignable: true },
//   { label: '⚙️ Others', value: 'Others', assignable: true },
// ];

// export default function AddExpenseScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid;

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   // Custom Date States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Category dropdown + family member assignment states
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [showMembersModal, setShowMembersModal] = useState(false);
//   const [members, setMembers] = useState([]);
//   const [loadingMembers, setLoadingMembers] = useState(false);
//   const [assigningCategory, setAssigningCategory] = useState(null); // konsi category assign ho rahi ha
//   const [assignments, setAssignments] = useState({}); // { Grocery: {...member}, Rent: {...member} }

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Member object ke fields apne backend ke hisab se adjust karein
//   const memberName = (m) => m?.name || m?.Name || m?.childName || 'Member';
//   const memberId = (m) => m?.MemberID || m?.memberID || m?.id || m?.Id;

//   const fetchMembers = async () => {
//     try {
//       setLoadingMembers(true);
//       // ⚠️ Apni API ka sahi endpoint lagayen jahan se user ke add kiye hue family members aate hain
//       const res = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
//       if (res.ok) {
//         const data = await res.json();
//         setMembers(Array.isArray(data) ? data : []);
//       } else {
//         setMembers([]);
//       }
//     } catch (e) {
//       console.log("Fetch members error:", e);
//       Alert.alert("Network Error", "Family members load nahi ho sakay ❌");
//     } finally {
//       setLoadingMembers(false);
//     }
//   };

//   const openAssign = (categoryValue) => {
//     setAssigningCategory(categoryValue);
//     setShowMembersModal(true);
//     fetchMembers();
//   };

//   const selectMember = (member) => {
//     setAssignments(prev => ({ ...prev, [assigningCategory]: member }));
//     setShowMembersModal(false);
//   };

//   const clearAssignment = (categoryValue) => {
//     setAssignments(prev => {
//       const copy = { ...prev };
//       delete copy[categoryValue];
//       return copy;
//     });
//   };

//   const handleCategoryChange = (itemValue) => {
//     setShowCategoryModal(false);
//     if (itemValue === 'AddChild') {
//       navigation.navigate('AddChildScreen', { user });
//       return;
//     } else if (itemValue === 'ZakatExpense') {
//       navigation.navigate('AddZakatAsset', { user });
//       return;
//     }
//     setCategory(itemValue);
//   };

//   const handleSaveExpense = async () => {
//     if (!amount.trim()) {
//       Alert.alert("Error", "Please fill Amount");
//       return;
//     }

//     const assigned = assignments[category];

//     // Matching exact properties of C# Expense model (UID, Category, Description, Amount, Date)
//     const expensePayload = {
//       UID: parseInt(userId) || 1,
//       Category: category,
//       Amount: parseFloat(amount) || 0,
//       Description: description || '',
//       Date: formatDate(selectedDate),
//       AssignedTo: assigned ? memberId(assigned) : null // backend model me ye field add karni hogi
//     };

//     try {
//       setSubmitting(true);
//       const response = await fetch(`${API_BASE}/Expense`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(expensePayload),
//       });

//       if (response.ok) {
//         Alert.alert("Success", "Expense Saved to Database! ✅", [
//           { text: "OK", onPress: () => navigation.goBack() }
//         ]);
//       } else {
//         const errText = await response.text();
//         Alert.alert("Error", `Failed to save expense: ${errText}`);
//       }
//     } catch (error) {
//       console.log("Save Expense Error:", error);
//       Alert.alert("Network Error", "Could not connect to the server ❌");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const changeDateDays = (days) => {
//     const newDate = new Date(selectedDate);
//     newDate.setDate(newDate.getDate() + days);
//     setSelectedDate(newDate);
//   };

//   return (
//     <>
//     <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//       <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.back}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.title}>Add Expense</Text>
//         <Text style={{ color: '#fff', opacity: 0.8 }}>Logging as: {user?.name || 'User'}</Text>
//       </LinearGradient>

//       {/* Category */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Expense Category</Text>
//         <TouchableOpacity
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowCategoryModal(true)}
//         >
//           <Text style={styles.dateText}>
//             {CATEGORIES.find(c => c.value === category)?.label}
//           </Text>
//           <Text>▼</Text>
//         </TouchableOpacity>
//         {assignments[category] && (
//           <Text style={{ marginTop: 8, color: '#E53935' }}>
//             Assigned to: {memberName(assignments[category])}
//           </Text>
//         )}
//       </View>

//       {/* Amount */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Amount (Rs)</Text>
//         <TextInput
//           placeholder="e.g. 1500"
//           placeholderTextColor="#888"
//           value={amount}
//           onChangeText={setAmount}
//           keyboardType="numeric"
//           style={styles.input}
//         />
//       </View>

//       {/* Description */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Description</Text>
//         <TextInput
//           placeholder="Add notes..."
//           placeholderTextColor="#888"
//           value={description}
//           onChangeText={setDescription}
//           style={styles.input}
//         />
//       </View>

//       {/* Date */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Date</Text>
//         <TouchableOpacity
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowCalendarModal(true)}
//         >
//           <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//           <Text style={{ fontSize: 18 }}>📅</Text>
//         </TouchableOpacity>
//       </View>

//       <TouchableOpacity
//         style={[styles.button, submitting && { opacity: 0.7 }]}
//         onPress={handleSaveExpense}
//         disabled={submitting}
//       >
//         <Text style={styles.btnText}>
//           {submitting ? "Saving..." : "Save Expense"}
//         </Text>
//       </TouchableOpacity>
//     </ScrollView>

//       {/* Calendar Modal */}
//       <Modal
//         visible={showCalendarModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowCalendarModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Date</Text>

//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>

//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//                 <Text style={{ color: '#777', fontSize: 12 }}>
//                   {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
//                 </Text>
//               </View>

//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.quickDateRow}>
//               <TouchableOpacity
//                 style={styles.quickDateChip}
//                 onPress={() => setSelectedDate(new Date())}
//               >
//                 <Text style={styles.quickDateChipText}>Today</Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={styles.quickDateChip}
//                 onPress={() => {
//                   const yesterday = new Date();
//                   yesterday.setDate(yesterday.getDate() - 1);
//                   setSelectedDate(yesterday);
//                 }}
//               >
//                 <Text style={styles.quickDateChipText}>Yesterday</Text>
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity
//               style={styles.confirmBtn}
//               onPress={() => setShowCalendarModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Category dropdown modal */}
//       <Modal
//         visible={showCategoryModal}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setShowCategoryModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { alignItems: 'stretch', maxHeight: '80%' }]}>
//             <Text style={styles.modalTitle}>Select Category</Text>
//             <FlatList
//               data={CATEGORIES}
//               keyExtractor={(item) => item.value}
//               renderItem={({ item }) => {
//                 const assigned = assignments[item.value];
//                 return (
//                   <View style={styles.catRow}>
//                     <TouchableOpacity
//                       style={{ flex: 1 }}
//                       onPress={() => handleCategoryChange(item.value)}
//                     >
//                       <Text style={[styles.catLabel, item.special && { color: '#E53935' }]}>
//                         {item.label}
//                       </Text>
//                       {assigned && (
//                         <Text style={styles.assignedText}>👤 {memberName(assigned)}</Text>
//                       )}
//                     </TouchableOpacity>

//                     {item.assignable && (
//                       <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                         {assigned && (
//                           <TouchableOpacity onPress={() => clearAssignment(item.value)}>
//                             <Text style={{ color: '#999', marginRight: 8, fontSize: 16 }}>✕</Text>
//                           </TouchableOpacity>
//                         )}
//                         <TouchableOpacity
//                           style={styles.assignBtn}
//                           onPress={() => openAssign(item.value)}
//                         >
//                           <Text style={styles.assignBtnText}>{assigned ? 'Change' : 'Assign'}</Text>
//                         </TouchableOpacity>
//                       </View>
//                     )}
//                   </View>
//                 );
//               }}
//             />
//             <TouchableOpacity
//               style={[styles.confirmBtn, { marginTop: 15 }]}
//               onPress={() => setShowCategoryModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Family members modal */}
//       <Modal
//         visible={showMembersModal}
//         transparent
//         animationType="slide"
//         onRequestClose={() => setShowMembersModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { alignItems: 'stretch', maxHeight: '70%' }]}>
//             <Text style={styles.modalTitle}>Assign to Family Member</Text>

//             {loadingMembers ? (
//               <ActivityIndicator size="large" color="#E53935" />
//             ) : members.length === 0 ? (
//               <View style={{ alignItems: 'center', paddingVertical: 20 }}>
//                 <Text style={{ color: '#777', marginBottom: 12 }}>Koi family member add nahi hai</Text>
//                 <TouchableOpacity
//                   style={styles.assignBtn}
//                   onPress={() => {
//                     setShowMembersModal(false);
//                     setShowCategoryModal(false);
//                     navigation.navigate('AddChildScreen', { user });
//                   }}
//                 >
//                   <Text style={styles.assignBtnText}>+ Add Member</Text>
//                 </TouchableOpacity>
//               </View>
//             ) : (
//               <FlatList
//                 data={members}
//                 keyExtractor={(item, index) => String(memberId(item) ?? index)}
//                 renderItem={({ item }) => (
//                   <TouchableOpacity style={styles.memberRow} onPress={() => selectMember(item)}>
//                     <Text style={styles.memberName}>👤 {memberName(item)}</Text>
//                   </TouchableOpacity>
//                 )}
//               />
//             )}

//             <TouchableOpacity
//               style={[styles.confirmBtn, { marginTop: 15 }]}
//               onPress={() => setShowMembersModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Cancel</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   datePickerInput: {
//     backgroundColor: '#f9f9f9',
//     padding: 12,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#eee',
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center'
//   },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   calendarCard: {
//     width: '85%',
//     backgroundColor: '#fff',
//     borderRadius: 16,
//     padding: 20,
//     alignItems: 'center',
//     elevation: 5,
//   },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     width: '100%',
//     marginVertical: 10,
//   },
//   dateNavBtn: {
//     backgroundColor: '#E53935',
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: -2 },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   quickDateRow: { flexDirection: 'row', marginTop: 15, marginBottom: 20 },
//   quickDateChip: {
//     backgroundColor: '#FFEBEE',
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     borderRadius: 20,
//     marginHorizontal: 5,
//     borderWidth: 1,
//     borderColor: '#FFCDD2',
//   },
//   quickDateChipText: { color: '#C62828', fontSize: 12, fontWeight: '600' },
//   confirmBtn: {
//     backgroundColor: '#E53935',
//     width: '100%',
//     paddingVertical: 12,
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   catRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   catLabel: { fontSize: 16, color: '#000' },
//   assignedText: { fontSize: 12, color: '#E53935', marginTop: 2 },
//   assignBtn: {
//     backgroundColor: '#E53935',
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     borderRadius: 16,
//   },
//   assignBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
//   memberRow: {
//     paddingVertical: 14,
//     paddingHorizontal: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   memberName: { fontSize: 16, color: '#222' },
// });
// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   Modal,
//   FlatList,
//   ActivityIndicator
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

// const CATEGORIES = [
//   { label: '🛒 Grocery', value: 'Grocery', assignable: true },
//   { label: '👶 Add Child', value: 'AddChild', assignable: false, special: true },
//   { label: '💰 Zakat Asset (Open Screen)', value: 'ZakatExpense', assignable: false, special: true },
//   { label: '⚡ Electricity Bill', value: 'Electricity', assignable: true },
//   { label: '🔥 Gas Bill', value: 'Gas', assignable: true },
//   { label: '💧 Water Bill', value: 'Water', assignable: true },
//   { label: '🏠 Rent', value: 'Rent', assignable: true },
//   { label: '💊 Medical', value: 'Medical', assignable: true },
//   { label: '⚙️ Others', value: 'Others', assignable: true },
// ];

// export default function AddExpenseScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || user?.id || user?.UserId || route.params?.uid;

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   // Custom Date States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Category dropdown + family member assignment states
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [modalView, setModalView] = useState('categories'); // 'categories' ya 'members'
//   const [members, setMembers] = useState([]);
//   const [loadingMembers, setLoadingMembers] = useState(false);
//   const [assigningCategory, setAssigningCategory] = useState(null); // konsi category assign ho rahi ha
//   const [assignments, setAssignments] = useState({}); // { Grocery: {...member}, Rent: {...member} }

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Member object ke fields apne backend ke hisab se adjust karein
//   const memberName = (m) => m?.name || m?.Name || m?.childName || 'Member';
//   const memberId = (m) => m?.MemberID || m?.memberID || m?.id || m?.Id;

//   const fetchMembers = async () => {
//     try {
//       setLoadingMembers(true);
//       const res = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
//       if (res.ok) {
//         const data = await res.json();
//         setMembers(Array.isArray(data) ? data : []);
//       } else {
//         console.log("Fetch members failed:", res.status);
//         setMembers([]);
//         Alert.alert("Error", `Family members load nahi hue (code ${res.status})`);
//       }
//     } catch (e) {
//       console.log("Fetch members error:", e);
//       Alert.alert("Network Error", "Family members load nahi ho sakay ❌");
//     } finally {
//       setLoadingMembers(false);
//     }
//   };

//   const openAssign = (categoryValue) => {
//     setAssigningCategory(categoryValue);
//     setModalView('members');   // usi modal me family members ki list dikhao
//     fetchMembers();
//   };

//   const selectMember = (member) => {
//     setAssignments(prev => ({ ...prev, [assigningCategory]: member }));
//     setModalView('categories'); // wapas category list par
//   };

//   const clearAssignment = (categoryValue) => {
//     setAssignments(prev => {
//       const copy = { ...prev };
//       delete copy[categoryValue];
//       return copy;
//     });
//   };

//   const handleCategoryChange = (itemValue) => {
//     setShowCategoryModal(false);
//     if (itemValue === 'AddChild') {
//       navigation.navigate('AddChildScreen', { user });
//       return;
//     } else if (itemValue === 'ZakatExpense') {
//       navigation.navigate('AddZakatAsset', { user });
//       return;
//     }
//     setCategory(itemValue);
//   };

//   const handleSaveExpense = async () => {
//     if (!amount.trim()) {
//       Alert.alert("Error", "Please fill Amount");
//       return;
//     }

//     const assigned = assignments[category];

//     // Matching exact properties of C# Expense model (UID, Category, Description, Amount, Date)
//     const expensePayload = {
//       UID: parseInt(userId) || 1,
//       Category: category,
//       Amount: parseFloat(amount) || 0,
//       Description: description || '',
//       Date: formatDate(selectedDate),
//       AssignedTo: assigned ? memberId(assigned) : null // backend model me ye field add karni hogi
//     };

//     try {
//       setSubmitting(true);
//       const response = await fetch(`${API_BASE}/Expense`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(expensePayload),
//       });

//       if (response.ok) {
//         Alert.alert("Success", "Expense Saved to Database! ✅", [
//           { text: "OK", onPress: () => navigation.goBack() }
//         ]);
//       } else {
//         const errText = await response.text();
//         Alert.alert("Error", `Failed to save expense: ${errText}`);
//       }
//     } catch (error) {
//       console.log("Save Expense Error:", error);
//       Alert.alert("Network Error", "Could not connect to the server ❌");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const changeDateDays = (days) => {
//     const newDate = new Date(selectedDate);
//     newDate.setDate(newDate.getDate() + days);
//     setSelectedDate(newDate);
//   };

//   return (
//     <>
//     <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//       <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.back}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.title}>Add Expense</Text>
//         <Text style={{ color: '#fff', opacity: 0.8 }}>Logging as: {user?.name || 'User'}</Text>
//       </LinearGradient>

//       {/* Category */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Expense Category</Text>
//         <TouchableOpacity
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => { setModalView('categories'); setShowCategoryModal(true); }}
//         >
//           <Text style={styles.dateText}>
//             {CATEGORIES.find(c => c.value === category)?.label}
//           </Text>
//           <Text>▼</Text>
//         </TouchableOpacity>
//         {assignments[category] && (
//           <Text style={{ marginTop: 8, color: '#E53935' }}>
//             Assigned to: {memberName(assignments[category])}
//           </Text>
//         )}
//       </View>

//       {/* Amount */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Amount (Rs)</Text>
//         <TextInput
//           placeholder="e.g. 1500"
//           placeholderTextColor="#888"
//           value={amount}
//           onChangeText={setAmount}
//           keyboardType="numeric"
//           style={styles.input}
//         />
//       </View>

//       {/* Description */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Description</Text>
//         <TextInput
//           placeholder="Add notes..."
//           placeholderTextColor="#888"
//           value={description}
//           onChangeText={setDescription}
//           style={styles.input}
//         />
//       </View>

//       {/* Date */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Date</Text>
//         <TouchableOpacity
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowCalendarModal(true)}
//         >
//           <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//           <Text style={{ fontSize: 18 }}>📅</Text>
//         </TouchableOpacity>
//       </View>

//       <TouchableOpacity
//         style={[styles.button, submitting && { opacity: 0.7 }]}
//         onPress={handleSaveExpense}
//         disabled={submitting}
//       >
//         <Text style={styles.btnText}>
//           {submitting ? "Saving..." : "Save Expense"}
//         </Text>
//       </TouchableOpacity>
//     </ScrollView>

//       {/* Calendar Modal */}
//       <Modal
//         visible={showCalendarModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowCalendarModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Date</Text>

//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>

//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//                 <Text style={{ color: '#777', fontSize: 12 }}>
//                   {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
//                 </Text>
//               </View>

//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.quickDateRow}>
//               <TouchableOpacity
//                 style={styles.quickDateChip}
//                 onPress={() => setSelectedDate(new Date())}
//               >
//                 <Text style={styles.quickDateChipText}>Today</Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={styles.quickDateChip}
//                 onPress={() => {
//                   const yesterday = new Date();
//                   yesterday.setDate(yesterday.getDate() - 1);
//                   setSelectedDate(yesterday);
//                 }}
//               >
//                 <Text style={styles.quickDateChipText}>Yesterday</Text>
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity
//               style={styles.confirmBtn}
//               onPress={() => setShowCalendarModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Category + Family member modal (ek hi modal, andar view badalta hai) */}
//       <Modal
//         visible={showCategoryModal}
//         transparent
//         animationType="fade"
//         onRequestClose={() => {
//           if (modalView === 'members') setModalView('categories');
//           else setShowCategoryModal(false);
//         }}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { alignItems: 'stretch', maxHeight: '80%' }]}>

//             {modalView === 'categories' ? (
//               <>
//                 <Text style={styles.modalTitle}>Select Category</Text>
//                 <FlatList
//                   data={CATEGORIES}
//                   keyExtractor={(item) => item.value}
//                   renderItem={({ item }) => {
//                     const assigned = assignments[item.value];
//                     return (
//                       <View style={styles.catRow}>
//                         <TouchableOpacity
//                           style={{ flex: 1 }}
//                           onPress={() => handleCategoryChange(item.value)}
//                         >
//                           <Text style={[styles.catLabel, item.special && { color: '#E53935' }]}>
//                             {item.label}
//                           </Text>
//                           {assigned && (
//                             <Text style={styles.assignedText}>👤 {memberName(assigned)}</Text>
//                           )}
//                         </TouchableOpacity>

//                         {item.assignable && (
//                           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                             {assigned && (
//                               <TouchableOpacity onPress={() => clearAssignment(item.value)}>
//                                 <Text style={{ color: '#999', marginRight: 8, fontSize: 16 }}>✕</Text>
//                               </TouchableOpacity>
//                             )}
//                             <TouchableOpacity
//                               style={styles.assignBtn}
//                               onPress={() => openAssign(item.value)}
//                             >
//                               <Text style={styles.assignBtnText}>{assigned ? 'Change' : 'Assign'}</Text>
//                             </TouchableOpacity>
//                           </View>
//                         )}
//                       </View>
//                     );
//                   }}
//                 />
//                 <TouchableOpacity
//                   style={[styles.confirmBtn, { marginTop: 15 }]}
//                   onPress={() => setShowCategoryModal(false)}
//                 >
//                   <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Close</Text>
//                 </TouchableOpacity>
//               </>
//             ) : (
//               <>
//                 <Text style={[styles.modalTitle, { marginBottom: 4 }]}>Assign to Family Member</Text>
//                 <Text style={{ color: '#777', fontSize: 12, marginBottom: 12 }}>
//                   {CATEGORIES.find(c => c.value === assigningCategory)?.label}
//                 </Text>

//                 {loadingMembers ? (
//                   <ActivityIndicator size="large" color="#E53935" style={{ marginVertical: 20 }} />
//                 ) : members.length === 0 ? (
//                   <View style={{ alignItems: 'center', paddingVertical: 20 }}>
//                     <Text style={{ color: '#777', marginBottom: 12 }}>Koi family member add nahi hai</Text>
//                     <TouchableOpacity
//                       style={styles.assignBtn}
//                       onPress={() => {
//                         setShowCategoryModal(false);
//                         setModalView('categories');
//                         navigation.navigate('AddChildScreen', { user });
//                       }}
//                     >
//                       <Text style={styles.assignBtnText}>+ Add Member</Text>
//                     </TouchableOpacity>
//                   </View>
//                 ) : (
//                   <FlatList
//                     data={members}
//                     keyExtractor={(item, index) => String(memberId(item) ?? index)}
//                     renderItem={({ item }) => {
//                       const isSelected =
//                         assignments[assigningCategory] &&
//                         memberId(assignments[assigningCategory]) === memberId(item);
//                       return (
//                         <TouchableOpacity style={styles.memberRow} onPress={() => selectMember(item)}>
//                           <Text style={styles.memberName}>
//                             👤 {memberName(item)} {isSelected ? '✓' : ''}
//                           </Text>
//                         </TouchableOpacity>
//                       );
//                     }}
//                   />
//                 )}

//                 <TouchableOpacity
//                   style={[styles.confirmBtn, { marginTop: 15 }]}
//                   onPress={() => setModalView('categories')}
//                 >
//                   <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>← Back</Text>
//                 </TouchableOpacity>
//               </>
//             )}

//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   datePickerInput: {
//     backgroundColor: '#f9f9f9',
//     padding: 12,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#eee',
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center'
//   },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   calendarCard: {
//     width: '85%',
//     backgroundColor: '#fff',
//     borderRadius: 16,
//     padding: 20,
//     alignItems: 'center',
//     elevation: 5,
//   },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     width: '100%',
//     marginVertical: 10,
//   },
//   dateNavBtn: {
//     backgroundColor: '#E53935',
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: -2 },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   quickDateRow: { flexDirection: 'row', marginTop: 15, marginBottom: 20 },
//   quickDateChip: {
//     backgroundColor: '#FFEBEE',
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     borderRadius: 20,
//     marginHorizontal: 5,
//     borderWidth: 1,
//     borderColor: '#FFCDD2',
//   },
//   quickDateChipText: { color: '#C62828', fontSize: 12, fontWeight: '600' },
//   confirmBtn: {
//     backgroundColor: '#E53935',
//     width: '100%',
//     paddingVertical: 12,
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   catRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   catLabel: { fontSize: 16, color: '#000' },
//   assignedText: { fontSize: 12, color: '#E53935', marginTop: 2 },
//   assignBtn: {
//     backgroundColor: '#E53935',
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     borderRadius: 16,
//   },
//   assignBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
//   memberRow: {
//     paddingVertical: 14,
//     paddingHorizontal: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   memberName: { fontSize: 16, color: '#222' },
// });
// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   Modal,
//   FlatList,
//   ActivityIndicator
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

// const CATEGORIES = [
//   { label: '🛒 Grocery', value: 'Grocery', assignable: true },
//   { label: '👶 Add Child', value: 'AddChild', assignable: false, special: true },
//   { label: '💰 Zakat Asset', value: 'ZakatExpense', assignable: false, special: true },
//   { label: '⚡ Electricity Bill', value: 'Electricity', assignable: true },
//   { label: '🔥 Gas Bill', value: 'Gas', assignable: true },
//   { label: '💧 Water Bill', value: 'Water', assignable: true },
//   { label: '🏠 Rent', value: 'Rent', assignable: true },
//   { label: '💊 Medical', value: 'Medical', assignable: true },
//   { label: '⚙️ Others', value: 'Others', assignable: true },
// ];

// export default function AddExpenseScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || user?.id || user?.UserId || route.params?.uid;

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   // Custom Date States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Category dropdown + family member assignment states
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [modalView, setModalView] = useState('categories'); // 'categories' or 'members'
//   const [members, setMembers] = useState([]);
//   const [loadingMembers, setLoadingMembers] = useState(false);
//   const [assigningCategory, setAssigningCategory] = useState(null);
//   const [assignments, setAssignments] = useState({}); // { Grocery: memberObj }

//   const API_BASE = "http://192.168.43.126:5007/api";

//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const memberName = (m) => m?.name || m?.Name || m?.childName || 'Member';
//   const memberId = (m) => m?.MemberID || m?.memberID || m?.id || m?.Id || m?.CID || m?.cid;

//   const fetchMembers = async () => {
//     try {
//       setLoadingMembers(true);
//       const res = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
//       if (res.ok) {
//         const data = await res.json();
//         setMembers(Array.isArray(data) ? data : []);
//       } else {
//         setMembers([]);
//         Alert.alert("Error", `Family members load nahi hue (code ${res.status})`);
//       }
//     } catch (e) {
//       console.log("Fetch members error:", e);
//       Alert.alert("Network Error", "Family members load nahi ho sakay ❌");
//     } finally {
//       setLoadingMembers(false);
//     }
//   };

//   const openAssign = (categoryValue) => {
//     setAssigningCategory(categoryValue);
//     setModalView('members');
//     fetchMembers();
//   };

//   const selectMember = (member) => {
//     setAssignments(prev => ({ ...prev, [assigningCategory]: member }));
//     setModalView('categories');
//   };

//   const clearAssignment = (categoryValue) => {
//     setAssignments(prev => {
//       const copy = { ...prev };
//       delete copy[categoryValue];
//       return copy;
//     });
//   };

//   const handleCategoryChange = (itemValue) => {
//     setShowCategoryModal(false);
//     if (itemValue === 'AddChild') {
//       navigation.navigate('AddChildScreen', { user });
//       return;
//     } else if (itemValue === 'ZakatExpense') {
//       navigation.navigate('AddZakatAsset', { user });
//       return;
//     }
//     setCategory(itemValue);
//   };

//   const handleSaveExpense = async () => {
//     if (!amount.trim()) {
//       Alert.alert("Error", "Please fill Amount");
//       return;
//     }

//     const assigned = assignments[category];

//     const expensePayload = {
//       UID: parseInt(userId) || 1,
//       Category: category,
//       Amount: parseFloat(amount) || 0,
//       Description: description || '',
//       Date: formatDate(selectedDate),
//       AssignedTo: assigned ? memberId(assigned) : null 
//     };

//     try {
//       setSubmitting(true);
//       const response = await fetch(`${API_BASE}/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload),
//       });

//       if (response.ok) {
//         Alert.alert("Success", "Expense Saved & Assigned Successfully! ✅", [
//           { text: "OK", onPress: () => navigation.goBack() }
//         ]);
//       } else {
//         const errText = await response.text();
//         Alert.alert("Error", `Failed to save expense: ${errText}`);
//       }
//     } catch (error) {
//       console.log("Save Expense Error:", error);
//       Alert.alert("Network Error", "Could not connect to the server ❌");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const changeDateDays = (days) => {
//     const newDate = new Date(selectedDate);
//     newDate.setDate(newDate.getDate() + days);
//     setSelectedDate(newDate);
//   };

//   return (
//     <>
//       <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//         <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Add Expense</Text>
//           <Text style={{ color: '#fff', opacity: 0.8 }}>Logging as: {user?.name || 'User'}</Text>
//         </LinearGradient>

//         {/* Category */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Expense Category</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => { setModalView('categories'); setShowCategoryModal(true); }}
//           >
//             <Text style={styles.dateText}>
//               {CATEGORIES.find(c => c.value === category)?.label}
//             </Text>
//             <Text>▼</Text>
//           </TouchableOpacity>
//           {assignments[category] && (
//             <Text style={{ marginTop: 8, color: '#E53935', fontWeight: '600' }}>
//               Assigned to: {memberName(assignments[category])}
//             </Text>
//           )}
//         </View>

//         {/* Amount */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Amount (Rs)</Text>
//           <TextInput
//             placeholder="e.g. 1500"
//             placeholderTextColor="#888"
//             value={amount}
//             onChangeText={setAmount}
//             keyboardType="numeric"
//             style={styles.input}
//           />
//         </View>

//         {/* Description */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Description</Text>
//           <TextInput
//             placeholder="Add notes..."
//             placeholderTextColor="#888"
//             value={description}
//             onChangeText={setDescription}
//             style={styles.input}
//           />
//         </View>

//         {/* Date */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Date</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => setShowCalendarModal(true)}
//           >
//             <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//             <Text style={{ fontSize: 18 }}>📅</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity
//           style={[styles.button, submitting && { opacity: 0.7 }]}
//           onPress={handleSaveExpense}
//           disabled={submitting}
//         >
//           <Text style={styles.btnText}>
//             {submitting ? "Saving..." : "Save Expense"}
//           </Text>
//         </TouchableOpacity>
//       </ScrollView>

//       {/* Calendar Modal */}
//       <Modal visible={showCalendarModal} transparent={true} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//               </View>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowCalendarModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Category & Member Assignment Modal */}
//       <Modal
//         visible={showCategoryModal}
//         transparent
//         animationType="fade"
//         onRequestClose={() => {
//           if (modalView === 'members') setModalView('categories');
//           else setShowCategoryModal(false);
//         }}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { alignItems: 'stretch', maxHeight: '80%' }]}>
//             {modalView === 'categories' ? (
//               <>
//                 <Text style={styles.modalTitle}>Select Category</Text>
//                 <FlatList
//                   data={CATEGORIES}
//                   keyExtractor={(item) => item.value}
//                   renderItem={({ item }) => {
//                     const assigned = assignments[item.value];
//                     return (
//                       <View style={styles.catRow}>
//                         <TouchableOpacity style={{ flex: 1 }} onPress={() => handleCategoryChange(item.value)}>
//                           <Text style={[styles.catLabel, item.special && { color: '#E53935' }]}>
//                             {item.label}
//                           </Text>
//                           {assigned && <Text style={styles.assignedText}>👤 {memberName(assigned)}</Text>}
//                         </TouchableOpacity>
//                         {item.assignable && (
//                           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                             {assigned && (
//                               <TouchableOpacity onPress={() => clearAssignment(item.value)}>
//                                 <Text style={{ color: '#999', marginRight: 8, fontSize: 16 }}>✕</Text>
//                               </TouchableOpacity>
//                             )}
//                             <TouchableOpacity style={styles.assignBtn} onPress={() => openAssign(item.value)}>
//                               <Text style={styles.assignBtnText}>{assigned ? 'Change' : 'Assign'}</Text>
//                             </TouchableOpacity>
//                           </View>
//                         )}
//                       </View>
//                     );
//                   }}
//                 />
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setShowCategoryModal(false)}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
//                 </TouchableOpacity>
//               </>
//             ) : (
//               <>
//                 <Text style={[styles.modalTitle, { marginBottom: 4 }]}>Assign to Family Member</Text>
//                 {loadingMembers ? (
//                   <ActivityIndicator size="large" color="#E53935" style={{ marginVertical: 20 }} />
//                 ) : members.length === 0 ? (
//                   <Text style={{ textAlign: 'center', color: '#777', marginVertical: 20 }}>Koi family member add nahi hai</Text>
//                 ) : (
//                   <FlatList
//                     data={members}
//                     keyExtractor={(item, index) => String(memberId(item) ?? index)}
//                     renderItem={({ item }) => (
//                       <TouchableOpacity style={styles.memberRow} onPress={() => selectMember(item)}>
//                         <Text style={styles.memberName}>👤 {memberName(item)}</Text>
//                       </TouchableOpacity>
//                     )}
//                   />
//                 )}
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setModalView('categories')}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>← Back</Text>
//                 </TouchableOpacity>
//               </>
//             )}
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   datePickerInput: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
//   calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
//   dateNavBtn: { backgroundColor: '#E53935', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   confirmBtn: { backgroundColor: '#E53935', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
//   catRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
//   catLabel: { fontSize: 16, color: '#000' },
//   assignedText: { fontSize: 12, color: '#E53935', marginTop: 2 },
//   assignBtn: { backgroundColor: '#E53935', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16 },
//   assignBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
//   memberRow: { paddingVertical: 14, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
//   memberName: { fontSize: 16, color: '#222' },
// });
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   Modal,
//   FlatList,
//   ActivityIndicator
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

// const CATEGORIES = [
//   { label: '🛒 Grocery', value: 'Grocery', assignable: true },
//   { label: '👶 Add Child', value: 'AddChild', assignable: false, special: true },
//   { label: '💰 Zakat Asset', value: 'ZakatExpense', assignable: false, special: true },
//   { label: '⚡ Electricity Bill', value: 'Electricity', assignable: true },
//   { label: '🔥 Gas Bill', value: 'Gas', assignable: true },
//   { label: '💧 Water Bill', value: 'Water', assignable: true },
//   { label: '🏠 Rent', value: 'Rent', assignable: true },
//   { label: '💊 Medical', value: 'Medical', assignable: true },
//   { label: '⚙️ Others', value: 'Others', assignable: true },
// ];

// export default function AddExpenseScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || user?.id || user?.UserId || route.params?.uid;

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   // Custom Date States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Category dropdown + family member assignment states
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [modalView, setModalView] = useState('categories'); // 'categories' or 'members'
//   const [members, setMembers] = useState([]);
//   const [loadingMembers, setLoadingMembers] = useState(false);
//   const [assigningCategory, setAssigningCategory] = useState(null);
  
//   // Har category ke liye assigned member store karne ke liye state (Persists until user changes/removes it)
//   const [categoryAssignments, setCategoryAssignments] = useState({}); // { 'Grocery': memberObj }

//   const API_BASE = "http://192.168.43.126:5007/api";

//   useEffect(() => {
//     fetchMembers();
//   }, []);

//   const fetchMembers = async () => {
//     try {
//       setLoadingMembers(true);
//       const res = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
//       if (res.ok) {
//         const data = await res.json();
//         setMembers(Array.isArray(data) ? data : []);
//       }
//     } catch (e) {
//       console.log("Fetch members error:", e);
//     } finally {
//       setLoadingMembers(false);
//     }
//   };

//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const memberName = (m) => m?.name || m?.Name || m?.childName || 'Member';
//   const memberId = (m) => m?.MemberID || m?.memberID || m?.id || m?.Id || m?.CID || m?.cid || m?.UID;

//   const openAssignModal = (catValue) => {
//     setAssigningCategory(catValue);
//     setModalView('members');
//   };

//   const selectMemberForCategory = (member) => {
//     setCategoryAssignments(prev => ({
//       ...prev,
//       [assigningCategory]: member
//     }));
//     setCategory(assigningCategory);
//     setModalView('categories');
//     setShowCategoryModal(false);
//   };

//   const clearAssignment = (catValue, event) => {
//     // Stop propagation agar touch event pass ho raha ho
//     if (event) event.stopPropagation?.();
    
//     setCategoryAssignments(prev => {
//       const updated = { ...prev };
//       delete updated[catValue];
//       return updated;
//     });
//   };

//   const handleCategorySelect = (itemValue) => {
//     if (itemValue === 'AddChild') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddChildScreen', { user });
//       return;
//     } else if (itemValue === 'ZakatExpense') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddZakatAsset', { user });
//       return;
//     }
//     setCategory(itemValue);
//     setShowCategoryModal(false);
//   };

//   const handleSaveExpense = async () => {
//     if (!amount.trim()) {
//       Alert.alert("Error", "Please fill Amount");
//       return;
//     }

//     // Current selected category ki assignment check karein
//     const assignedMember = categoryAssignments[category];
//     const assignedToId = assignedMember ? memberId(assignedMember) : null;
//     const assignedToName = assignedMember ? memberName(assignedMember) : null;

//     const expensePayload = {
//       UID: parseInt(userId) || 1,
//       Category: category,
//       Amount: parseFloat(amount) || 0,
//       Description: description || '',
//       Date: formatDate(selectedDate),
//       AssignedTo: assignedToName ? String(assignedToName) : null,      
//       AssignedToUID: assignedToId ? parseInt(assignedToId) : null      
//     };

//     console.log("Sending Expense Payload:", expensePayload);

//     try {
//       setSubmitting(true);
//       const response = await fetch(`${API_BASE}/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload),
//       });

//       if (response.ok) {
//         Alert.alert("Success", "Expense Saved & Assigned Successfully! ✅", [
//           { text: "OK", onPress: () => navigation.goBack() }
//         ]);
//       } else {
//         const errText = await response.text();
//         console.log("Server error response:", errText);
//         Alert.alert("Error", `Failed to save expense: ${errText}`);
//       }
//     } catch (error) {
//       console.log("Save Expense Error:", error);
//       Alert.alert("Network Error", "Could not connect to the server ❌");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const changeDateDays = (days) => {
//     const newDate = new Date(selectedDate);
//     newDate.setDate(newDate.getDate() + days);
//     setSelectedDate(newDate);
//   };

//   const currentAssignedMember = categoryAssignments[category];

//   return (
//     <>
//       <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//         <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Add Expense</Text>
//           <Text style={{ color: '#fff', opacity: 0.8 }}>Logging as: {user?.name || user?.Name || 'User'}</Text>
//         </LinearGradient>

//         {/* Category Selection */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Expense Category</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => { setModalView('categories'); setShowCategoryModal(true); }}
//           >
//             <View>
//               <Text style={styles.dateText}>
//                 {CATEGORIES.find(c => c.value === category)?.label || category}
//               </Text>
//               {currentAssignedMember && (
//                 <Text style={{ fontSize: 12, color: '#E53935', marginTop: 3, fontWeight: '600' }}>
//                   👤 Assigned to: {memberName(currentAssignedMember)}
//                 </Text>
//               )}
//             </View>
//             <Text>▼</Text>
//           </TouchableOpacity>

//           {/* Assigned Member Persistent Control Badge */}
//           {currentAssignedMember && (
//             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, backgroundColor: '#FFF5F5', padding: 8, borderRadius: 8, borderWidth: 1, borderColor: '#ffcdcd' }}>
//               <Text style={{ color: '#E53935', fontWeight: '600', fontSize: 13 }}>
//                 🔒 Locked to: {memberName(currentAssignedMember)}
//               </Text>
//               <TouchableOpacity onPress={(e) => clearAssignment(category, e)}>
//                 <Text style={{ color: '#E53935', fontSize: 12, fontWeight: 'bold' }}>Change ✕</Text>
//               </TouchableOpacity>
//             </View>
//           )}
//         </View>

//         {/* Amount */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Amount (Rs)</Text>
//           <TextInput
//             placeholder="e.g. 1500"
//             placeholderTextColor="#888"
//             value={amount}
//             onChangeText={setAmount}
//             keyboardType="numeric"
//             style={styles.input}
//           />
//         </View>

//         {/* Description */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Description</Text>
//           <TextInput
//             placeholder="Add notes..."
//             placeholderTextColor="#888"
//             value={description}
//             onChangeText={setDescription}
//             style={styles.input}
//           />
//         </View>

//         {/* Date */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Date</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => setShowCalendarModal(true)}
//           >
//             <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//             <Text style={{ fontSize: 18 }}>📅</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity
//           style={[styles.button, submitting && { opacity: 0.7 }]}
//           onPress={handleSaveExpense}
//           disabled={submitting}
//         >
//           <Text style={styles.btnText}>
//             {submitting ? "Saving..." : "Save Expense"}
//           </Text>
//         </TouchableOpacity>
//       </ScrollView>

//       {/* Calendar Modal */}
//       <Modal visible={showCalendarModal} transparent={true} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//               </View>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowCalendarModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Category & Member Assignment Modal */}
//       <Modal 
//         visible={showCategoryModal} 
//         transparent 
//         animationType="fade"
//         onRequestClose={() => {
//           if (modalView === 'members') setModalView('categories');
//           else setShowCategoryModal(false);
//         }}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '80%' }]}>
//             {modalView === 'categories' ? (
//               <>
//                 <Text style={styles.modalTitle}>Select Category</Text>
//                 <FlatList
//                   data={CATEGORIES}
//                   keyExtractor={(item) => item.value}
//                   renderItem={({ item }) => {
//                     const assignedMember = categoryAssignments[item.value];
//                     return (
//                       <View style={styles.catRow}>
//                         <TouchableOpacity style={{ flex: 1 }} onPress={() => handleCategorySelect(item.value)}>
//                           <Text style={[styles.catLabel, item.special && { color: '#E53935', fontWeight: 'bold' }]}>
//                             {item.label}
//                           </Text>
//                           {assignedMember && (
//                             <Text style={{ fontSize: 12, color: '#E53935', marginTop: 2, fontWeight: '600' }}>
//                               ✓ Already Assigned: {memberName(assignedMember)}
//                             </Text>
//                           )}
//                         </TouchableOpacity>

//                         {/* Assign Button / Status */}
//                         {item.assignable && (
//                           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                             <TouchableOpacity 
//                               style={[styles.assignBtn, assignedMember && { backgroundColor: '#4CAF50' }]} 
//                               onPress={() => openAssignModal(item.value)}
//                             >
//                               <Text style={styles.assignBtnText}>
//                                 {assignedMember ? 'Assigned' : 'Assign'}
//                               </Text>
//                             </TouchableOpacity>
//                           </View>
//                         )}
//                       </View>
//                     );
//                   }}
//                 />
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setShowCategoryModal(false)}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
//                 </TouchableOpacity>
//               </>
//             ) : (
//               <>
//                 <Text style={[styles.modalTitle, { marginBottom: 10 }]}>Assign "{assigningCategory}" to:</Text>
//                 {loadingMembers ? (
//                   <ActivityIndicator size="large" color="#E53935" style={{ marginVertical: 20 }} />
//                 ) : members.length === 0 ? (
//                   <Text style={{ textAlign: 'center', color: '#777', marginVertical: 20 }}>Koi family member add nahi hai</Text>
//                 ) : (
//                   <FlatList
//                     data={members}
//                     keyExtractor={(item, index) => String(memberId(item) ?? index)}
//                     renderItem={({ item }) => {
//                       const isSelected = categoryAssignments[assigningCategory] && memberId(categoryAssignments[assigningCategory]) === memberId(item);
//                       return (
//                         <TouchableOpacity 
//                           style={[styles.memberRow, isSelected && { backgroundColor: '#FFF5F5' }]} 
//                           onPress={() => selectMemberForCategory(item)}
//                         >
//                           <Text style={[styles.memberName, isSelected && { color: '#E53935', fontWeight: 'bold' }]}>
//                             👤 {memberName(item)} {isSelected ? '(Current)' : ''}
//                           </Text>
//                         </TouchableOpacity>
//                       );
//                     }}
//                   />
//                 )}
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setModalView('categories')}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>← Back</Text>
//                 </TouchableOpacity>
//               </>
//             )}
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   datePickerInput: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
//   calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-width', width: '100%', marginVertical: 10 },
//   dateNavBtn: { backgroundColor: '#E53935', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   confirmBtn: { backgroundColor: '#E53935', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
//   catRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   catLabel: { fontSize: 16, color: '#000' },
//   assignBtn: { backgroundColor: '#E53935', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
//   assignBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
//   memberRow: { paddingVertical: 14, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   memberName: { fontSize: 16, color: '#222' },
// });
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   Modal,
//   FlatList,
//   ActivityIndicator
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

// const CATEGORIES = [
//   { label: '🛒 Grocery', value: 'Grocery', assignable: true },
//   { label: '👶 Add Child', value: 'AddChild', assignable: false, special: true },
//   { label: '💰 Zakat Asset', value: 'ZakatExpense', assignable: false, special: true },
//   { label: '⚡ Electricity Bill', value: 'Electricity', assignable: true },
//   { label: '🔥 Gas Bill', value: 'Gas', assignable: true },
//   { label: '💧 Water Bill', value: 'Water', assignable: true },
//   { label: '🏠 Rent', value: 'Rent', assignable: true },
//   { label: '💊 Medical', value: 'Medical', assignable: true },
//   { label: '⚙️ Others', value: 'Others', assignable: true },
// ];

// export default function AddExpenseScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || user?.id || user?.UserId || route.params?.uid;

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   // Custom Date States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Category dropdown + family member assignment states
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [modalView, setModalView] = useState('categories'); // 'categories' or 'members'
//   const [members, setMembers] = useState([]);
//   const [loadingMembers, setLoadingMembers] = useState(false);
//   const [assigningCategory, setAssigningCategory] = useState(null);
  
//   // Har category ke liye assigned member store karne ke liye state
//   const [categoryAssignments, setCategoryAssignments] = useState({}); // { 'Grocery': memberObj }

//   const API_BASE = "http://192.168.43.126:5007/api";

//   useEffect(() => {
//     fetchMembers();
//   }, []);

//   const fetchMembers = async () => {
//     try {
//       setLoadingMembers(true);
//       const res = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
//       if (res.ok) {
//         const data = await res.json();
//         console.log("Fetched Family Members:", data);
//         setMembers(Array.isArray(data) ? data : []);
//       }
//     } catch (e) {
//       console.log("Fetch members error:", e);
//     } finally {
//       setLoadingMembers(false);
//     }
//   };

//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const memberName = (m) => m?.name || m?.Name || m?.childName || 'Member';
  
//   // Updated memberId function to prioritize MemberUID so AssignedToUID gets the actual User ID
//   const memberId = (m) => {
//     if (!m) return null;
//     const id = m.MemberUID || m.memberUID || m.UID || m.uid || m.MemberID || m.MemberId || m.memberID || m.memberId || m.ID || m.Id || m.id;
//     console.log("Extracted User ID (MemberUID) for:", memberName(m), "-> ID:", id);
//     return id;
//   };

//   const openAssignModal = (catValue) => {
//     setAssigningCategory(catValue);
//     setModalView('members');
//   };

//   const selectMemberForCategory = (member) => {
//     const selectedId = memberId(member);
//     console.log("Selected Member Object:", member, "Resolved ID:", selectedId);

//     setCategoryAssignments(prev => ({
//       ...prev,
//       [assigningCategory]: member
//     }));
//     setCategory(assigningCategory);
//     setModalView('categories');
//     setShowCategoryModal(false);
//   };

//   const clearAssignment = (catValue, event) => {
//     if (event) event.stopPropagation?.();
    
//     setCategoryAssignments(prev => {
//       const updated = { ...prev };
//       delete updated[catValue];
//       return updated;
//     });
//   };

//   const handleCategorySelect = (itemValue) => {
//     if (itemValue === 'AddChild') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddChildScreen', { user });
//       return;
//     } else if (itemValue === 'ZakatExpense') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddZakatAsset', { user });
//       return;
//     }
//     setCategory(itemValue);
//     setShowCategoryModal(false);
//   };

//   const handleSaveExpense = async () => {
//     if (!amount.trim()) {
//       Alert.alert("Error", "Please fill Amount");
//       return;
//     }

//     const assignedMember = categoryAssignments[category];
//     const assignedToId = assignedMember ? memberId(assignedMember) : null;
//     const assignedToName = assignedMember ? memberName(assignedMember) : null;

//     const expensePayload = {
//       UID: parseInt(userId) || 1,
//       Category: category,
//       Amount: parseFloat(amount) || 0,
//       Description: description || '',
//       Date: formatDate(selectedDate),
//       AssignedTo: assignedToName ? String(assignedToName) : null,      
//       AssignedToUID: assignedToId ? parseInt(assignedToId) : null      
//     };

//     console.log("Sending Expense Payload:", expensePayload);

//     try {
//       setSubmitting(true);
//       const response = await fetch(`${API_BASE}/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload),
//       });

//       if (response.ok) {
//         Alert.alert("Success", "Expense Saved & Assigned Successfully! ✅", [
//           { text: "OK", onPress: () => navigation.goBack() }
//         ]);
//       } else {
//         const errText = await response.text();
//         console.log("Server error response:", errText);
//         Alert.alert("Error", `Failed to save expense: ${errText}`);
//       }
//     } catch (error) {
//       console.log("Save Expense Error:", error);
//       Alert.alert("Network Error", "Could not connect to the server ❌");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const changeDateDays = (days) => {
//     const newDate = new Date(selectedDate);
//     newDate.setDate(newDate.getDate() + days);
//     setSelectedDate(newDate);
//   };

//   const currentAssignedMember = categoryAssignments[category];

//   return (
//     <>
//       <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//         <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Add Expense</Text>
//           <Text style={{ color: '#fff', opacity: 0.8 }}>Logging as: {user?.name || user?.Name || 'User'}</Text>
//         </LinearGradient>

//         {/* Category Selection */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Expense Category</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => { setModalView('categories'); setShowCategoryModal(true); }}
//           >
//             <View>
//               <Text style={styles.dateText}>
//                 {CATEGORIES.find(c => c.value === category)?.label || category}
//               </Text>
//               {currentAssignedMember && (
//                 <Text style={{ fontSize: 12, color: '#E53935', marginTop: 3, fontWeight: '600' }}>
//                   👤 Assigned to: {memberName(currentAssignedMember)}
//                 </Text>
//               )}
//             </View>
//             <Text>▼</Text>
//           </TouchableOpacity>

//           {/* Assigned Member Persistent Control Badge */}
//           {currentAssignedMember && (
//             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, backgroundColor: '#FFF5F5', padding: 8, borderRadius: 8, borderWidth: 1, borderColor: '#ffcdcd' }}>
//               <Text style={{ color: '#E53935', fontWeight: '600', fontSize: 13 }}>
//                 🔒 Locked to: {memberName(currentAssignedMember)}
//               </Text>
//               <TouchableOpacity onPress={(e) => clearAssignment(category, e)}>
//                 <Text style={{ color: '#E53935', fontSize: 12, fontWeight: 'bold' }}>Change ✕</Text>
//               </TouchableOpacity>
//             </View>
//           )}
//         </View>

//         {/* Amount */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Amount (Rs)</Text>
//           <TextInput
//             placeholder="e.g. 1500"
//             placeholderTextColor="#888"
//             value={amount}
//             onChangeText={setAmount}
//             keyboardType="numeric"
//             style={styles.input}
//           />
//         </View>

//         {/* Description */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Description</Text>
//           <TextInput
//             placeholder="Add notes..."
//             placeholderTextColor="#888"
//             value={description}
//             onChangeText={setDescription}
//             style={styles.input}
//           />
//         </View>

//         {/* Date */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Date</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => setShowCalendarModal(true)}
//           >
//             <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//             <Text style={{ fontSize: 18 }}>📅</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity
//           style={[styles.button, submitting && { opacity: 0.7 }]}
//           onPress={handleSaveExpense}
//           disabled={submitting}
//         >
//           <Text style={styles.btnText}>
//             {submitting ? "Saving..." : "Save Expense"}
//           </Text>
//         </TouchableOpacity>
//       </ScrollView>

//       {/* Calendar Modal */}
//       <Modal visible={showCalendarModal} transparent={true} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//               </View>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowCalendarModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Category & Member Assignment Modal */}
//       <Modal 
//         visible={showCategoryModal} 
//         transparent 
//         animationType="fade"
//         onRequestClose={() => {
//           if (modalView === 'members') setModalView('categories');
//           else setShowCategoryModal(false);
//         }}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '80%' }]}>
//             {modalView === 'categories' ? (
//               <>
//                 <Text style={styles.modalTitle}>Select Category</Text>
//                 <FlatList
//                   data={CATEGORIES}
//                   keyExtractor={(item) => item.value}
//                   renderItem={({ item }) => {
//                     const assignedMember = categoryAssignments[item.value];
//                     return (
//                       <View style={styles.catRow}>
//                         <TouchableOpacity style={{ flex: 1 }} onPress={() => handleCategorySelect(item.value)}>
//                           <Text style={[styles.catLabel, item.special && { color: '#E53935', fontWeight: 'bold' }]}>
//                             {item.label}
//                           </Text>
//                           {assignedMember && (
//                             <Text style={{ fontSize: 12, color: '#E53935', marginTop: 2, fontWeight: '600' }}>
//                               ✓ Already Assigned: {memberName(assignedMember)}
//                             </Text>
//                           )}
//                         </TouchableOpacity>

//                         {/* Assign Button / Status */}
//                         {item.assignable && (
//                           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                             <TouchableOpacity 
//                               style={[styles.assignBtn, assignedMember && { backgroundColor: '#4CAF50' }]} 
//                               onPress={() => openAssignModal(item.value)}
//                             >
//                               <Text style={styles.assignBtnText}>
//                                 {assignedMember ? 'Assigned' : 'Assign'}
//                               </Text>
//                             </TouchableOpacity>
//                           </View>
//                         )}
//                       </View>
//                     );
//                   }}
//                 />
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setShowCategoryModal(false)}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
//                 </TouchableOpacity>
//               </>
//             ) : (
//               <>
//                 <Text style={[styles.modalTitle, { marginBottom: 10 }]}>Assign "{assigningCategory}" to:</Text>
//                 {loadingMembers ? (
//                   <ActivityIndicator size="large" color="#E53935" style={{ marginVertical: 20 }} />
//                 ) : members.length === 0 ? (
//                   <Text style={{ textAlign: 'center', color: '#777', marginVertical: 20 }}>Koi family member add nahi hai</Text>
//                 ) : (
//                   <FlatList
//                     data={members}
//                     keyExtractor={(item, index) => String(memberId(item) ?? index)}
//                     renderItem={({ item }) => {
//                       const isSelected = categoryAssignments[assigningCategory] && memberId(categoryAssignments[assigningCategory]) === memberId(item);
//                       return (
//                         <TouchableOpacity 
//                           style={[styles.memberRow, isSelected && { backgroundColor: '#FFF5F5' }]} 
//                           onPress={() => selectMemberForCategory(item)}
//                         >
//                           <Text style={[styles.memberName, isSelected && { color: '#E53935', fontWeight: 'bold' }]}>
//                             👤 {memberName(item)} {isSelected ? '(Current)' : ''}
//                           </Text>
//                         </TouchableOpacity>
//                       );
//                     }}
//                   />
//                 )}
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setModalView('categories')}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>← Back</Text>
//                 </TouchableOpacity>
//               </>
//             )}
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   datePickerInput: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
//   calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
//   dateNavBtn: { backgroundColor: '#E53935', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   confirmBtn: { backgroundColor: '#E53935', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
//   catRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   catLabel: { fontSize: 16, color: '#000' },
//   assignBtn: { backgroundColor: '#E53935', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
//   assignBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
//   memberRow: { paddingVertical: 14, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   memberName: { fontSize: 16, color: '#222' },
// });



// import React, { useState, useEffect, useCallback } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   Modal,
//   FlatList,
//   ActivityIndicator
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useFocusEffect } from '@react-navigation/native';

// const CATEGORIES = [
//   { label: '🛒 Grocery', value: 'Grocery', assignable: true },
//   { label: '👶 Add Child', value: 'AddChild', assignable: false, special: true },
//   { label: '💰 Zakat Asset', value: 'ZakatExpense', assignable: false, special: true },
//   { label: '⚡ Electricity Bill', value: 'Electricity', assignable: true },
//   { label: '🔥 Gas Bill', value: 'Gas', assignable: true },
//   { label: '💧 Water Bill', value: 'Water', assignable: true },
//   { label: '🏠 Rent', value: 'Rent', assignable: true },
//   { label: '💊 Medical', value: 'Medical', assignable: true },
//   { label: '⚙️ Others', value: 'Others', assignable: true },
// ];

// export default function AddExpenseScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || user?.id || user?.UserId || route.params?.uid;

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   // Custom Date States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Category dropdown + family member assignment states
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [modalView, setModalView] = useState('categories'); // 'categories' or 'members'
//   const [members, setMembers] = useState([]);
//   const [loadingMembers, setLoadingMembers] = useState(false);
//   const [assigningCategory, setAssigningCategory] = useState(null);
  
//   // Har category ke liye assigned member store karne ke liye state
//   const [categoryAssignments, setCategoryAssignments] = useState({}); // { 'Grocery': memberObj }

//   // Assigned Expenses check state (Sirf tab enable hoga jab assigned expenses hon ge)
//   const [hasAssignedExpenses, setHasAssignedExpenses] = useState(false);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   useEffect(() => {
//     fetchMembers();
//   }, []);

//   // Check karein ke kya is user ko koi expenses assign hain ya nahi
//   const checkAssignedExpenses = async () => {
//     try {
//       const response = await fetch(`${API_BASE}/Expense/assignedTo/${userId}`);
//       if (response.ok) {
//         const data = await response.json();
//         if (Array.isArray(data) && data.length > 0) {
//           setHasAssignedExpenses(true);
//         } else {
//           setHasAssignedExpenses(false);
//         }
//       }
//     } catch (e) {
//       console.log("Check assigned error:", e);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       checkAssignedExpenses();
//     }, [userId])
//   );

//   const fetchMembers = async () => {
//     try {
//       setLoadingMembers(true);
//       const res = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
//       if (res.ok) {
//         const data = await res.json();
//         setMembers(Array.isArray(data) ? data : []);
//       }
//     } catch (e) {
//       console.log("Fetch members error:", e);
//     } finally {
//       setLoadingMembers(false);
//     }
//   };

//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const memberName = (m) => m?.name || m?.Name || m?.childName || 'Member';
  
//   const memberId = (m) => {
//     if (!m) return null;
//     return m.MemberUID || m.memberUID || m.UID || m.uid || m.MemberID || m.MemberId || m.memberID || m.memberId || m.ID || m.Id || m.id;
//   };

//   const openAssignModal = (catValue) => {
//     setAssigningCategory(catValue);
//     setModalView('members');
//   };

//   const selectMemberForCategory = (member) => {
//     setCategoryAssignments(prev => ({
//       ...prev,
//       [assigningCategory]: member
//     }));
//     setCategory(assigningCategory);
//     setModalView('categories');
//     setShowCategoryModal(false);
//   };

//   const clearAssignment = (catValue, event) => {
//     if (event) event.stopPropagation?.();
//     setCategoryAssignments(prev => {
//       const updated = { ...prev };
//       delete updated[catValue];
//       return updated;
//     });
//   };

//   const handleCategorySelect = (itemValue) => {
//     if (itemValue === 'AddChild') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddChildScreen', { user });
//       return;
//     } else if (itemValue === 'ZakatExpense') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddZakatAsset', { user });
//       return;
//     }
//     setCategory(itemValue);
//     setShowCategoryModal(false);
//   };

//   const handleSaveExpense = async () => {
//     if (!amount.trim()) {
//       Alert.alert("Error", "Please fill Amount");
//       return;
//     }

//     const assignedMember = categoryAssignments[category];
//     const assignedToId = assignedMember ? memberId(assignedMember) : null;
//     const assignedToName = assignedMember ? memberName(assignedMember) : null;

//     const expensePayload = {
//       UID: parseInt(userId) || 1,
//       Category: category,
//       Amount: parseFloat(amount) || 0,
//       Description: description || '',
//       Date: formatDate(selectedDate),
//       AssignedTo: assignedToName ? String(assignedToName) : null,      
//       AssignedToUID: assignedToId ? parseInt(assignedToId) : null      
//     };

//     try {
//       setSubmitting(true);
//       const response = await fetch(`${API_BASE}/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload),
//       });

//       if (response.ok) {
//         Alert.alert("Success", "Expense Saved & Assigned Successfully! ✅", [
//           { text: "OK", onPress: () => navigation.goBack() }
//         ]);
//       } else {
//         const errText = await response.text();
//         Alert.alert("Error", `Failed to save expense: ${errText}`);
//       }
//     } catch (error) {
//       Alert.alert("Network Error", "Could not connect to the server ❌");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const changeDateDays = (days) => {
//     const newDate = new Date(selectedDate);
//     newDate.setDate(newDate.getDate() + days);
//     setSelectedDate(newDate);
//   };

//   const currentAssignedMember = categoryAssignments[category];

//   return (
//     <>
//       <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//         <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Add Expense</Text>
//           <Text style={{ color: '#fff', opacity: 0.8 }}>Logging as: {user?.name || user?.Name || 'User'}</Text>
//         </LinearGradient>

//         {/* --- EXTRA ACTION BUTTONS (Recurring & Assigned Expenses) --- */}
//         <View style={styles.actionButtonsRow}>
//           <TouchableOpacity 
//             style={styles.actionBtnSecondary} 
//             onPress={() => Alert.alert("Recurring Expenses", "Feature coming soon!")}
//           >
//             <Text style={styles.actionBtnText}>🔄 Recurring Expenses</Text>
//           </TouchableOpacity>

//           <TouchableOpacity 
//             style={[
//               styles.actionBtnPrimary, 
//               !hasAssignedExpenses && styles.disabledBtn
//             ]} 
//             disabled={!hasAssignedExpenses}
//             onPress={() => navigation.navigate('AssignedExpensesList', { user })}
//           >
//             <Text style={[styles.actionBtnText, !hasAssignedExpenses && styles.disabledBtnText]}>
//               📋 Assigned Expenses {hasAssignedExpenses ? "🔔" : ""}
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Category Selection */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Expense Category</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => { setModalView('categories'); setShowCategoryModal(true); }}
//           >
//             <View>
//               <Text style={styles.dateText}>
//                 {CATEGORIES.find(c => c.value === category)?.label || category}
//               </Text>
//               {currentAssignedMember && (
//                 <Text style={{ fontSize: 12, color: '#E53935', marginTop: 3, fontWeight: '600' }}>
//                   👤 Assigned to: {memberName(currentAssignedMember)}
//                 </Text>
//               )}
//             </View>
//             <Text>▼</Text>
//           </TouchableOpacity>

//           {currentAssignedMember && (
//             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, backgroundColor: '#FFF5F5', padding: 8, borderRadius: 8, borderWidth: 1, borderColor: '#ffcdcd' }}>
//               <Text style={{ color: '#E53935', fontWeight: '600', fontSize: 13 }}>
//                 🔒 Locked to: {memberName(currentAssignedMember)}
//               </Text>
//               <TouchableOpacity onPress={(e) => clearAssignment(category, e)}>
//                 <Text style={{ color: '#E53935', fontSize: 12, fontWeight: 'bold' }}>Change ✕</Text>
//               </TouchableOpacity>
//             </View>
//           )}
//         </View>

//         {/* Amount */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Amount (Rs)</Text>
//           <TextInput
//             placeholder="e.g. 1500"
//             placeholderTextColor="#888"
//             value={amount}
//             onChangeText={setAmount}
//             keyboardType="numeric"
//             style={styles.input}
//           />
//         </View>

//         {/* Description */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Description</Text>
//           <TextInput
//             placeholder="Add notes..."
//             placeholderTextColor="#888"
//             value={description}
//             onChangeText={setDescription}
//             style={styles.input}
//           />
//         </View>

//         {/* Date */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Date</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => setShowCalendarModal(true)}
//           >
//             <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//             <Text style={{ fontSize: 18 }}>📅</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity
//           style={[styles.button, submitting && { opacity: 0.7 }]}
//           onPress={handleSaveExpense}
//           disabled={submitting}
//         >
//           <Text style={styles.btnText}>
//             {submitting ? "Saving..." : "Save Expense"}
//           </Text>
//         </TouchableOpacity>
//       </ScrollView>

//       {/* Calendar Modal */}
//       <Modal visible={showCalendarModal} transparent={true} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//               </View>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowCalendarModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Category & Member Assignment Modal */}
//       <Modal 
//         visible={showCategoryModal} 
//         transparent 
//         animationType="fade"
//         onRequestClose={() => {
//           if (modalView === 'members') setModalView('categories');
//           else setShowCategoryModal(false);
//         }}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '80%' }]}>
//             {modalView === 'categories' ? (
//               <>
//                 <Text style={styles.modalTitle}>Select Category</Text>
//                 <FlatList
//                   data={CATEGORIES}
//                   keyExtractor={(item) => item.value}
//                   renderItem={({ item }) => {
//                     const assignedMember = categoryAssignments[item.value];
//                     return (
//                       <View style={styles.catRow}>
//                         <TouchableOpacity style={{ flex: 1 }} onPress={() => handleCategorySelect(item.value)}>
//                           <Text style={[styles.catLabel, item.special && { color: '#E53935', fontWeight: 'bold' }]}>
//                             {item.label}
//                           </Text>
//                           {assignedMember && (
//                             <Text style={{ fontSize: 12, color: '#E53935', marginTop: 2, fontWeight: '600' }}>
//                               ✓ Already Assigned: {memberName(assignedMember)}
//                             </Text>
//                           )}
//                         </TouchableOpacity>

//                         {item.assignable && (
//                           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                             <TouchableOpacity 
//                               style={[styles.assignBtn, assignedMember && { backgroundColor: '#4CAF50' }]} 
//                               onPress={() => openAssignModal(item.value)}
//                             >
//                               <Text style={styles.assignBtnText}>
//                                 {assignedMember ? 'Assigned' : 'Assign'}
//                               </Text>
//                             </TouchableOpacity>
//                           </View>
//                         )}
//                       </View>
//                     );
//                   }}
//                 />
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setShowCategoryModal(false)}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
//                 </TouchableOpacity>
//               </>
//             ) : (
//               <>
//                 <Text style={[styles.modalTitle, { marginBottom: 10 }]}>Assign "{assigningCategory}" to:</Text>
//                 {loadingMembers ? (
//                   <ActivityIndicator size="large" color="#E53935" style={{ marginVertical: 20 }} />
//                 ) : members.length === 0 ? (
//                   <Text style={{ textAlign: 'center', color: '#777', marginVertical: 20 }}>Koi family member add nahi hai</Text>
//                 ) : (
//                   <FlatList
//                     data={members}
//                     keyExtractor={(item, index) => String(memberId(item) ?? index)}
//                     renderItem={({ item }) => {
//                       const isSelected = categoryAssignments[assigningCategory] && memberId(categoryAssignments[assigningCategory]) === memberId(item);
//                       return (
//                         <TouchableOpacity 
//                           style={[styles.memberRow, isSelected && { backgroundColor: '#FFF5F5' }]} 
//                           onPress={() => selectMemberForCategory(item)}
//                         >
//                           <Text style={[styles.memberName, isSelected && { color: '#E53935', fontWeight: 'bold' }]}>
//                             👤 {memberName(item)} {isSelected ? '(Current)' : ''}
//                           </Text>
//                         </TouchableOpacity>
//                       );
//                     }}
//                   />
//                 )}
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setModalView('categories')}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>← Back</Text>
//                 </TouchableOpacity>
//               </>
//             )}
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
  
//   // Action Buttons Row Style
//   actionButtonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 15 },
//   actionBtnSecondary: { flex: 1, backgroundColor: '#607D8B', padding: 12, borderRadius: 12, alignItems: 'center', marginRight: 5, elevation: 2 },
//   actionBtnPrimary: { flex: 1, backgroundColor: '#FF9800', padding: 12, borderRadius: 12, alignItems: 'center', marginLeft: 5, elevation: 2 },
//   disabledBtn: { backgroundColor: '#e0e0e0', elevation: 0 },
//   actionBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
//   disabledBtnText: { color: '#9e9e9e' },

//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   datePickerInput: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
//   calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
//   dateNavBtn: { backgroundColor: '#E53935', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   confirmBtn: { backgroundColor: '#E53935', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
//   catRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   catLabel: { fontSize: 16, color: '#000' },
//   assignBtn: { backgroundColor: '#E53935', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
//   assignBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
//   memberRow: { paddingVertical: 14, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   memberName: { fontSize: 16, color: '#222' },
// });



// import React, { useState, useEffect, useCallback } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   Modal,
//   FlatList,
//   ActivityIndicator,
//   Switch
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useFocusEffect } from '@react-navigation/native';

// const CATEGORIES = [
//   { label: '🛒 Grocery', value: 'Grocery', assignable: true },
//   { label: '👶 Add Child', value: 'AddChild', assignable: false, special: true },
//   { label: '💰 Zakat Asset', value: 'ZakatExpense', assignable: false, special: true },
//   { label: '⚡ Electricity Bill', value: 'Electricity', assignable: true },
//   { label: '🔥 Gas Bill', value: 'Gas', assignable: true },
//   { label: '💧 Water Bill', value: 'Water', assignable: true },
//   { label: '🏠 Rent', value: 'Rent', assignable: true },
//   { label: '💊 Medical', value: 'Medical', assignable: true },
//   { label: '⚙️ Others', value: 'Others', assignable: true },
// ];

// export default function AddExpenseScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || user?.id || user?.UserId || route.params?.uid;

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   // Recurring Expense State
//   const [isRecurring, setIsRecurring] = useState(false);

//   // Custom Date States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Category dropdown + family member assignment states
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [modalView, setModalView] = useState('categories'); 
//   const [members, setMembers] = useState([]);
//   const [loadingMembers, setLoadingMembers] = useState(false);
//   const [assigningCategory, setAssigningCategory] = useState(null);
  
//   const [categoryAssignments, setCategoryAssignments] = useState({});
//   const [hasAssignedExpenses, setHasAssignedExpenses] = useState(false);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   useEffect(() => {
//     fetchMembers();
//   }, []);

//   const checkAssignedExpenses = async () => {
//     try {
//       const response = await fetch(`${API_BASE}/Expense/assignedTo/${userId}`);
//       if (response.ok) {
//         const data = await response.json();
//         if (Array.isArray(data) && data.length > 0) {
//           setHasAssignedExpenses(true);
//         } else {
//           setHasAssignedExpenses(false);
//         }
//       }
//     } catch (e) {
//       console.log("Check assigned error:", e);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       checkAssignedExpenses();
//     }, [userId])
//   );

//   const fetchMembers = async () => {
//     try {
//       setLoadingMembers(true);
//       const res = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
//       if (res.ok) {
//         const data = await res.json();
//         setMembers(Array.isArray(data) ? data : []);
//       }
//     } catch (e) {
//       console.log("Fetch members error:", e);
//     } finally {
//       setLoadingMembers(false);
//     }
//   };

//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const memberName = (m) => m?.name || m?.Name || m?.childName || 'Member';
  
//   const memberId = (m) => {
//     if (!m) return null;
//     return m.MemberUID || m.memberUID || m.UID || m.uid || m.MemberID || m.MemberId || m.memberID || m.memberId || m.ID || m.Id || m.id;
//   };

//   const openAssignModal = (catValue) => {
//     setAssigningCategory(catValue);
//     setModalView('members');
//   };

//   const selectMemberForCategory = (member) => {
//     setCategoryAssignments(prev => ({
//       ...prev,
//       [assigningCategory]: member
//     }));
//     setCategory(assigningCategory);
//     setModalView('categories');
//     setShowCategoryModal(false);
//   };

//   const clearAssignment = (catValue, event) => {
//     if (event) event.stopPropagation?.();
//     setCategoryAssignments(prev => {
//       const updated = { ...prev };
//       delete updated[catValue];
//       return updated;
//     });
//   };

//   const handleCategorySelect = (itemValue) => {
//     if (itemValue === 'AddChild') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddChildScreen', { user });
//       return;
//     } else if (itemValue === 'ZakatExpense') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddZakatAsset', { user });
//       return;
//     }
//     setCategory(itemValue);
//     setShowCategoryModal(false);
//   };

//   const handleSaveExpense = async () => {
//     if (!amount.trim()) {
//       Alert.alert("Error", "Please fill Amount");
//       return;
//     }

//     const assignedMember = categoryAssignments[category];
//     const assignedToId = assignedMember ? memberId(assignedMember) : null;
//     const assignedToName = assignedMember ? memberName(assignedMember) : null;

//     // Endpoint decide hoga ke recurring hai ya normal expense
//     const endpoint = isRecurring ? `${API_BASE}/RecurringExpense` : `${API_BASE}/Expense`;

//     const expensePayload = {
//       UID: parseInt(userId) || 1,
//       Category: category,
//       Amount: parseFloat(amount) || 0,
//       Description: description || '',
//       Date: formatDate(selectedDate),
//       AssignedTo: assignedToName ? String(assignedToName) : null,      
//       AssignedToUID: assignedToId ? parseInt(assignedToId) : null      
//     };

//     try {
//       setSubmitting(true);
//       const response = await fetch(endpoint, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload),
//       });

//       if (response.ok) {
//         const successMsg = isRecurring 
//           ? "Recurring Expense Saved! Yeh is month aur har aglay month auto-pay ho ga 🔄✅" 
//           : "Expense Saved & Assigned Successfully! ✅";
          
//         Alert.alert("Success", successMsg, [
//           { text: "OK", onPress: () => navigation.goBack() }
//         ]);
//       } else {
//         const errText = await response.text();
//         Alert.alert("Error", `Failed to save expense: ${errText}`);
//       }
//     } catch (error) {
//       Alert.alert("Network Error", "Could not connect to the server ❌");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const changeDateDays = (days) => {
//     const newDate = new Date(selectedDate);
//     newDate.setDate(newDate.getDate() + days);
//     setSelectedDate(newDate);
//   };

//   const currentAssignedMember = categoryAssignments[category];

//   return (
//     <>
//       <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//         <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Add Expense</Text>
//           <Text style={{ color: '#fff', opacity: 0.8 }}>Logging as: {user?.name || user?.Name || 'User'}</Text>
//         </LinearGradient>

//         {/* --- ACTION BUTTONS (Recurring & Assigned Expenses) --- */}
//         <View style={styles.actionButtonsRow}>
//           <TouchableOpacity 
//             style={styles.actionBtnSecondary} 
//             onPress={() => navigation.navigate('RecurringExpensesList', { user })}
//           >
//             <Text style={styles.actionBtnText}>🔄 Recurring Expenses</Text>
//           </TouchableOpacity>

//           <TouchableOpacity 
//             style={[
//               styles.actionBtnPrimary, 
//               !hasAssignedExpenses && styles.disabledBtn
//             ]} 
//             disabled={!hasAssignedExpenses}
//             onPress={() => navigation.navigate('AssignedExpensesList', { user })}
//           >
//             <Text style={[styles.actionBtnText, !hasAssignedExpenses && styles.disabledBtnText]}>
//               📋 Assigned Expenses {hasAssignedExpenses ? "🔔" : ""}
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Category Selection */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Expense Category</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => { setModalView('categories'); setShowCategoryModal(true); }}
//           >
//             <View>
//               <Text style={styles.dateText}>
//                 {CATEGORIES.find(c => c.value === category)?.label || category}
//               </Text>
//               {currentAssignedMember && (
//                 <Text style={{ fontSize: 12, color: '#E53935', marginTop: 3, fontWeight: '600' }}>
//                   👤 Assigned to: {memberName(currentAssignedMember)}
//                 </Text>
//               )}
//             </View>
//             <Text>▼</Text>
//           </TouchableOpacity>

//           {currentAssignedMember && (
//             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, backgroundColor: '#FFF5F5', padding: 8, borderRadius: 8, borderWidth: 1, borderColor: '#ffcdcd' }}>
//               <Text style={{ color: '#E53935', fontWeight: '600', fontSize: 13 }}>
//                 🔒 Locked to: {memberName(currentAssignedMember)}
//               </Text>
//               <TouchableOpacity onPress={(e) => clearAssignment(category, e)}>
//                 <Text style={{ color: '#E53935', fontSize: 12, fontWeight: 'bold' }}>Change ✕</Text>
//               </TouchableOpacity>
//             </View>
//           )}
//         </View>

//         {/* Amount */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Amount (Rs)</Text>
//           <TextInput
//             placeholder="e.g. 1500"
//             placeholderTextColor="#888"
//             value={amount}
//             onChangeText={setAmount}
//             keyboardType="numeric"
//             style={styles.input}
//           />
//         </View>

//         {/* Recurring Expense Toggle Option */}
//         <View style={[styles.card, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
//           <View style={{ flex: 1, marginRight: 10 }}>
//             <Text style={[styles.label, { marginBottom: 2, fontWeight: 'bold', color: '#333' }]}>Keep as Recurring (Auto-Pay)</Text>
//             <Text style={{ fontSize: 11, color: '#777' }}>Yeh expense is month aur har aglay month automatically pay ho ga.</Text>
//           </View>
//           <Switch
//             trackColor={{ false: "#d7d7d7", true: "#FFCDD2" }}
//             thumbColor={isRecurring ? "#E53935" : "#f4f3f4"}
//             onValueChange={(val) => setIsRecurring(val)}
//             value={isRecurring}
//           />
//         </View>

//         {/* Description */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Description</Text>
//           <TextInput
//             placeholder="Add notes..."
//             placeholderTextColor="#888"
//             value={description}
//             onChangeText={setDescription}
//             style={styles.input}
//           />
//         </View>

//         {/* Date */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Date</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => setShowCalendarModal(true)}
//           >
//             <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//             <Text style={{ fontSize: 18 }}>📅</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity
//           style={[styles.button, submitting && { opacity: 0.7 }]}
//           onPress={handleSaveExpense}
//           disabled={submitting}
//         >
//           <Text style={styles.btnText}>
//             {submitting ? "Saving..." : (isRecurring ? "Save Recurring Expense 🔄" : "Save Expense")}
//           </Text>
//         </TouchableOpacity>
//       </ScrollView>

//       {/* Calendar Modal */}
//       <Modal visible={showCalendarModal} transparent={true} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//               </View>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowCalendarModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Category & Member Assignment Modal */}
//       <Modal 
//         visible={showCategoryModal} 
//         transparent 
//         animationType="fade"
//         onRequestClose={() => {
//           if (modalView === 'members') setModalView('categories');
//           else setShowCategoryModal(false);
//         }}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '80%' }]}>
//             {modalView === 'categories' ? (
//               <>
//                 <Text style={styles.modalTitle}>Select Category</Text>
//                 <FlatList
//                   data={CATEGORIES}
//                   keyExtractor={(item) => item.value}
//                   renderItem={({ item }) => {
//                     const assignedMember = categoryAssignments[item.value];
//                     return (
//                       <View style={styles.catRow}>
//                         <TouchableOpacity style={{ flex: 1 }} onPress={() => handleCategorySelect(item.value)}>
//                           <Text style={[styles.catLabel, item.special && { color: '#E53935', fontWeight: 'bold' }]}>
//                             {item.label}
//                           </Text>
//                           {assignedMember && (
//                             <Text style={{ fontSize: 12, color: '#E53935', marginTop: 2, fontWeight: '600' }}>
//                               ✓ Already Assigned: {memberName(assignedMember)}
//                             </Text>
//                           )}
//                         </TouchableOpacity>

//                         {item.assignable && (
//                           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                             <TouchableOpacity 
//                               style={[styles.assignBtn, assignedMember && { backgroundColor: '#4CAF50' }]} 
//                               onPress={() => openAssignModal(item.value)}
//                             >
//                               <Text style={styles.assignBtnText}>
//                                 {assignedMember ? 'Assigned' : 'Assign'}
//                               </Text>
//                             </TouchableOpacity>
//                           </View>
//                         )}
//                       </View>
//                     );
//                   }}
//                 />
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setShowCategoryModal(false)}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
//                 </TouchableOpacity>
//               </>
//             ) : (
//               <>
//                 <Text style={[styles.modalTitle, { marginBottom: 10 }]}>Assign "{assigningCategory}" to:</Text>
//                 {loadingMembers ? (
//                   <ActivityIndicator size="large" color="#E53935" style={{ marginVertical: 20 }} />
//                 ) : members.length === 0 ? (
//                   <Text style={{ textAlign: 'center', color: '#777', marginVertical: 20 }}>Koi family member add nahi hai</Text>
//                 ) : (
//                   <FlatList
//                     data={members}
//                     keyExtractor={(item, index) => String(memberId(item) ?? index)}
//                     renderItem={({ item }) => {
//                       const isSelected = categoryAssignments[assigningCategory] && memberId(categoryAssignments[assigningCategory]) === memberId(item);
//                       return (
//                         <TouchableOpacity 
//                           style={[styles.memberRow, isSelected && { backgroundColor: '#FFF5F5' }]} 
//                           onPress={() => selectMemberForCategory(item)}
//                         >
//                           <Text style={[styles.memberName, isSelected && { color: '#E53935', fontWeight: 'bold' }]}>
//                             👤 {memberName(item)} {isSelected ? '(Current)' : ''}
//                           </Text>
//                         </TouchableOpacity>
//                       );
//                     }}
//                   />
//                 )}
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setModalView('categories')}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>← Back</Text>
//                 </TouchableOpacity>
//               </>
//             )}
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
  
//   actionButtonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 15 },
//   actionBtnSecondary: { flex: 1, backgroundColor: '#607D8B', padding: 12, borderRadius: 12, alignItems: 'center', marginRight: 5, elevation: 2 },
//   actionBtnPrimary: { flex: 1, backgroundColor: '#FF9800', padding: 12, borderRadius: 12, alignItems: 'center', marginLeft: 5, elevation: 2 },
//   disabledBtn: { backgroundColor: '#e0e0e0', elevation: 0 },
//   actionBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
//   disabledBtnText: { color: '#9e9e9e' },

//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   datePickerInput: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
//   calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
//   dateNavBtn: { backgroundColor: '#E53935', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   confirmBtn: { backgroundColor: '#E53935', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
//   catRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   catLabel: { fontSize: 16, color: '#000' },
//   assignBtn: { backgroundColor: '#E53935', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
//   assignBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
//   memberRow: { paddingVertical: 14, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   memberName: { fontSize: 16, color: '#222' },
// });










// import React, { useState, useEffect, useCallback } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   Modal,
//   FlatList,
//   ActivityIndicator,
//   Switch
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useFocusEffect } from '@react-navigation/native';

// const CATEGORIES = [
//   { label: '🛒 Grocery', value: 'Grocery', assignable: true },
//   { label: '👶 Add Child', value: 'AddChild', assignable: false, special: true },
//   { label: '💰 Zakat Asset', value: 'ZakatExpense', assignable: false, special: true },
//   { label: '⚡ Electricity Bill', value: 'Electricity', assignable: true },
//   { label: '🔥 Gas Bill', value: 'Gas', assignable: true },
//   { label: '💧 Water Bill', value: 'Water', assignable: true },
//   { label: '🏠 Rent', value: 'Rent', assignable: true },
//   { label: '💊 Medical', value: 'Medical', assignable: true },
//   { label: '⚙️ Others', value: 'Others', assignable: true },
// ];

// export default function AddExpenseScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || user?.id || user?.UserId || route.params?.uid;

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   // Recurring Expense State
//   const [isRecurring, setIsRecurring] = useState(false);

//   // Custom Date States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Category dropdown + family member assignment states
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [modalView, setModalView] = useState('categories'); 
//   const [members, setMembers] = useState([]);
//   const [loadingMembers, setLoadingMembers] = useState(false);
//   const [assigningCategory, setAssigningCategory] = useState(null);
  
//   const [categoryAssignments, setCategoryAssignments] = useState({});
//   const [hasAssignedExpenses, setHasAssignedExpenses] = useState(false);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   useEffect(() => {
//     fetchMembers();
//   }, []);

//   const checkAssignedExpenses = async () => {
//     try {
//       const response = await fetch(`${API_BASE}/Expense/assignedTo/${userId}`);
//       if (response.ok) {
//         const data = await response.json();
//         if (Array.isArray(data) && data.length > 0) {
//           setHasAssignedExpenses(true);
//         } else {
//           setHasAssignedExpenses(false);
//         }
//       }
//     } catch (e) {
//       console.log("Check assigned error:", e);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       checkAssignedExpenses();
//     }, [userId])
//   );

//   const fetchMembers = async () => {
//     try {
//       setLoadingMembers(true);
//       const res = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
//       if (res.ok) {
//         const data = await res.json();
//         setMembers(Array.isArray(data) ? data : []);
//       }
//     } catch (e) {
//       console.log("Fetch members error:", e);
//     } finally {
//       setLoadingMembers(false);
//     }
//   };

//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const memberName = (m) => m?.name || m?.Name || m?.childName || 'Member';
  
//   const memberId = (m) => {
//     if (!m) return null;
//     return m.MemberUID || m.memberUID || m.UID || m.uid || m.MemberID || m.MemberId || m.memberID || m.memberId || m.ID || m.Id || m.id;
//   };

//   const openAssignModal = (catValue) => {
//     setAssigningCategory(catValue);
//     setModalView('members');
//   };

//   const selectMemberForCategory = (member) => {
//     setCategoryAssignments(prev => ({
//       ...prev,
//       [assigningCategory]: member
//     }));
//     setCategory(assigningCategory);
//     setModalView('categories');
//     setShowCategoryModal(false);
//   };

//   const clearAssignment = (catValue, event) => {
//     if (event) event.stopPropagation?.();
//     setCategoryAssignments(prev => {
//       const updated = { ...prev };
//       delete updated[catValue];
//       return updated;
//     });
//   };

//   const handleCategorySelect = (itemValue) => {
//     if (itemValue === 'AddChild') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddChildScreen', { user });
//       return;
//     } else if (itemValue === 'ZakatExpense') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddZakatAsset', { user });
//       return;
//     }
//     setCategory(itemValue);
//     setShowCategoryModal(false);
//   };

//   const handleSaveExpense = async () => {
//     if (!amount.trim()) {
//       Alert.alert("Error", "Please fill Amount");
//       return;
//     }

//     const assignedMember = categoryAssignments[category];
//     const assignedToId = assignedMember ? memberId(assignedMember) : null;
//     const assignedToName = assignedMember ? memberName(assignedMember) : null;

//     // Description mein Auto-Pay stamp attach karein agar isRecurring true ho
//     let finalDescription = description ? description.trim() : '';
//     if (isRecurring) {
//       finalDescription = finalDescription 
//         ? `${finalDescription} [Recurring - Auto Pay]` 
//         : `[Recurring - Auto Pay]`;
//     }

//     const expensePayload = {
//       UID: parseInt(userId) || 1,
//       Category: category,
//       Amount: parseFloat(amount) || 0,
//       Description: finalDescription,
//       Date: formatDate(selectedDate),
//       AssignedTo: assignedToName ? String(assignedToName) : null,      
//       AssignedToUID: assignedToId ? parseInt(assignedToId) : null      
//     };

//     try {
//       setSubmitting(true);
//       // Hamesha /api/Expense par request bhejen taake 404 error na aaye
//       const response = await fetch(`${API_BASE}/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload),
//       });

//       if (response.ok) {
//         const successMsg = isRecurring 
//           ? "Recurring Expense Saved! Yeh is month aur har aglay month auto-pay ho ga 🔄✅" 
//           : "Expense Saved & Assigned Successfully! ✅";
          
//         Alert.alert("Success", successMsg, [
//           { text: "OK", onPress: () => navigation.goBack() }
//         ]);
//       } else {
//         const errText = await response.text();
//         Alert.alert("Error", `Failed to save expense: ${errText}`);
//       }
//     } catch (error) {
//       Alert.alert("Network Error", "Could not connect to the server ❌");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const changeDateDays = (days) => {
//     const newDate = new Date(selectedDate);
//     newDate.setDate(newDate.getDate() + days);
//     setSelectedDate(newDate);
//   };

//   const currentAssignedMember = categoryAssignments[category];

//   return (
//     <>
//       <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//         <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Add Expense</Text>
//           <Text style={{ color: '#fff', opacity: 0.8 }}>Logging as: {user?.name || user?.Name || 'User'}</Text>
//         </LinearGradient>

//         {/* --- ACTION BUTTONS (Recurring & Assigned Expenses) --- */}
//         <View style={styles.actionButtonsRow}>
//           <TouchableOpacity 
//             style={styles.actionBtnSecondary} 
//             onPress={() => navigation.navigate('RecurringExpensesList', { user })}
//           >
//             <Text style={styles.actionBtnText}>🔄 Recurring Expenses</Text>
//           </TouchableOpacity>

//           <TouchableOpacity 
//             style={[
//               styles.actionBtnPrimary, 
//               !hasAssignedExpenses && styles.disabledBtn
//             ]} 
//             disabled={!hasAssignedExpenses}
//             onPress={() => navigation.navigate('AssignedExpensesList', { user })}
//           >
//             <Text style={[styles.actionBtnText, !hasAssignedExpenses && styles.disabledBtnText]}>
//               📋 Assigned Expenses {hasAssignedExpenses ? "🔔" : ""}
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Category Selection */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Expense Category</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => { setModalView('categories'); setShowCategoryModal(true); }}
//           >
//             <View>
//               <Text style={styles.dateText}>
//                 {CATEGORIES.find(c => c.value === category)?.label || category}
//               </Text>
//               {currentAssignedMember && (
//                 <Text style={{ fontSize: 12, color: '#E53935', marginTop: 3, fontWeight: '600' }}>
//                   👤 Assigned to: {memberName(currentAssignedMember)}
//                 </Text>
//               )}
//             </View>
//             <Text>▼</Text>
//           </TouchableOpacity>

//           {currentAssignedMember && (
//             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, backgroundColor: '#FFF5F5', padding: 8, borderRadius: 8, borderWidth: 1, borderColor: '#ffcdcd' }}>
//               <Text style={{ color: '#E53935', fontWeight: '600', fontSize: 13 }}>
//                 🔒 Locked to: {memberName(currentAssignedMember)}
//               </Text>
//               <TouchableOpacity onPress={(e) => clearAssignment(category, e)}>
//                 <Text style={{ color: '#E53935', fontSize: 12, fontWeight: 'bold' }}>Change ✕</Text>
//               </TouchableOpacity>
//             </View>
//           )}
//         </View>

//         {/* Amount */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Amount (Rs)</Text>
//           <TextInput
//             placeholder="e.g. 1500"
//             placeholderTextColor="#888"
//             value={amount}
//             onChangeText={setAmount}
//             keyboardType="numeric"
//             style={styles.input}
//           />
//         </View>

//         {/* Recurring Expense Toggle Option */}
//         <View style={[styles.card, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
//           <View style={{ flex: 1, marginRight: 10 }}>
//             <Text style={[styles.label, { marginBottom: 2, fontWeight: 'bold', color: '#333' }]}>Keep as Recurring (Auto-Pay)</Text>
//             <Text style={{ fontSize: 11, color: '#777' }}>Yeh expense is month aur har aglay month automatically pay ho ga.</Text>
//           </View>
//           <Switch
//             trackColor={{ false: "#d7d7d7", true: "#FFCDD2" }}
//             thumbColor={isRecurring ? "#E53935" : "#f4f3f4"}
//             onValueChange={(val) => setIsRecurring(val)}
//             value={isRecurring}
//           />
//         </View>

//         {/* Description */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Description</Text>
//           <TextInput
//             placeholder="Add notes..."
//             placeholderTextColor="#888"
//             value={description}
//             onChangeText={setDescription}
//             style={styles.input}
//           />
//         </View>

//         {/* Date */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Date</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => setShowCalendarModal(true)}
//           >
//             <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//             <Text style={{ fontSize: 18 }}>📅</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity
//           style={[styles.button, submitting && { opacity: 0.7 }]}
//           onPress={handleSaveExpense}
//           disabled={submitting}
//         >
//           <Text style={styles.btnText}>
//             {submitting ? "Saving..." : (isRecurring ? "Save Recurring Expense 🔄" : "Save Expense")}
//           </Text>
//         </TouchableOpacity>
//       </ScrollView>

//       {/* Calendar Modal */}
//       <Modal visible={showCalendarModal} transparent={true} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//               </View>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowCalendarModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Category & Member Assignment Modal */}
//       <Modal 
//         visible={showCategoryModal} 
//         transparent 
//         animationType="fade"
//         onRequestClose={() => {
//           if (modalView === 'members') setModalView('categories');
//           else setShowCategoryModal(false);
//         }}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '80%' }]}>
//             {modalView === 'categories' ? (
//               <>
//                 <Text style={styles.modalTitle}>Select Category</Text>
//                 <FlatList
//                   data={CATEGORIES}
//                   keyExtractor={(item) => item.value}
//                   renderItem={({ item }) => {
//                     const assignedMember = categoryAssignments[item.value];
//                     return (
//                       <View style={styles.catRow}>
//                         <TouchableOpacity style={{ flex: 1 }} onPress={() => handleCategorySelect(item.value)}>
//                           <Text style={[styles.catLabel, item.special && { color: '#E53935', fontWeight: 'bold' }]}>
//                             {item.label}
//                           </Text>
//                           {assignedMember && (
//                             <Text style={{ fontSize: 12, color: '#E53935', marginTop: 2, fontWeight: '600' }}>
//                               ✓ Already Assigned: {memberName(assignedMember)}
//                             </Text>
//                           )}
//                         </TouchableOpacity>

//                         {item.assignable && (
//                           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                             <TouchableOpacity 
//                               style={[styles.assignBtn, assignedMember && { backgroundColor: '#4CAF50' }]} 
//                               onPress={() => openAssignModal(item.value)}
//                             >
//                               <Text style={styles.assignBtnText}>
//                                 {assignedMember ? 'Assigned' : 'Assign'}
//                               </Text>
//                             </TouchableOpacity>
//                           </View>
//                         )}
//                       </View>
//                     );
//                   }}
//                 />
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setShowCategoryModal(false)}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
//                 </TouchableOpacity>
//               </>
//             ) : (
//               <>
//                 <Text style={[styles.modalTitle, { marginBottom: 10 }]}>Assign "{assigningCategory}" to:</Text>
//                 {loadingMembers ? (
//                   <ActivityIndicator size="large" color="#E53935" style={{ marginVertical: 20 }} />
//                 ) : members.length === 0 ? (
//                   <Text style={{ textAlign: 'center', color: '#777', marginVertical: 20 }}>Koi family member add nahi hai</Text>
//                 ) : (
//                   <FlatList
//                     data={members}
//                     keyExtractor={(item, index) => String(memberId(item) ?? index)}
//                     renderItem={({ item }) => {
//                       const isSelected = categoryAssignments[assigningCategory] && memberId(categoryAssignments[assigningCategory]) === memberId(item);
//                       return (
//                         <TouchableOpacity 
//                           style={[styles.memberRow, isSelected && { backgroundColor: '#FFF5F5' }]} 
//                           onPress={() => selectMemberForCategory(item)}
//                         >
//                           <Text style={[styles.memberName, isSelected && { color: '#E53935', fontWeight: 'bold' }]}>
//                             👤 {memberName(item)} {isSelected ? '(Current)' : ''}
//                           </Text>
//                         </TouchableOpacity>
//                       );
//                     }}
//                   />
//                 )}
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setModalView('categories')}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>← Back</Text>
//                 </TouchableOpacity>
//               </>
//             )}
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
  
//   actionButtonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 15 },
//   actionBtnSecondary: { flex: 1, backgroundColor: '#607D8B', padding: 12, borderRadius: 12, alignItems: 'center', marginRight: 5, elevation: 2 },
//   actionBtnPrimary: { flex: 1, backgroundColor: '#FF9800', padding: 12, borderRadius: 12, alignItems: 'center', marginLeft: 5, elevation: 2 },
//   disabledBtn: { backgroundColor: '#e0e0e0', elevation: 0 },
//   actionBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
//   disabledBtnText: { color: '#9e9e9e' },

//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   datePickerInput: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
//   calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
//   dateNavBtn: { backgroundColor: '#E53935', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   confirmBtn: { backgroundColor: '#E53935', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
//   catRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   catLabel: { fontSize: 16, color: '#000' },
//   assignBtn: { backgroundColor: '#E53935', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
//   assignBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
//   memberRow: { paddingVertical: 14, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   memberName: { fontSize: 16, color: '#222' },
// });













// import React, { useState, useEffect, useCallback } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   Modal,
//   FlatList,
//   ActivityIndicator,
//   Switch
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useFocusEffect } from '@react-navigation/native';

// const CATEGORIES = [
//   { label: '🛒 Grocery', value: 'Grocery', assignable: true },
//   { label: '👶 Add Child', value: 'AddChild', assignable: false, special: true },
//   { label: '💰 Zakat Asset', value: 'ZakatExpense', assignable: false, special: true },
//   { label: '⚡ Electricity Bill', value: 'Electricity', assignable: true },
//   { label: '🔥 Gas Bill', value: 'Gas', assignable: true },
//   { label: '💧 Water Bill', value: 'Water', assignable: true },
//   { label: '🏠 Rent', value: 'Rent', assignable: true },
//   { label: '💊 Medical', value: 'Medical', assignable: true },
//   { label: '⚙️ Others', value: 'Others', assignable: true },
// ];

// export default function AddExpenseScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || user?.id || user?.UserId || route.params?.uid;

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   // Recurring Expense State
//   const [isRecurring, setIsRecurring] = useState(false);

//   // Custom Date States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Due Date States (Specifically for Assigned Bills)
//   const [dueDate, setDueDate] = useState(new Date());
//   const [showDueCalendarModal, setShowDueCalendarModal] = useState(false);

//   // Category dropdown + family member assignment states
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [modalView, setModalView] = useState('categories'); 
//   const [members, setMembers] = useState([]);
//   const [loadingMembers, setLoadingMembers] = useState(false);
//   const [assigningCategory, setAssigningCategory] = useState(null);
  
//   const [categoryAssignments, setCategoryAssignments] = useState({});
//   const [hasAssignedExpenses, setHasAssignedExpenses] = useState(false);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   useEffect(() => {
//     fetchMembers();
//   }, []);

//   const checkAssignedExpenses = async () => {
//     try {
//       const response = await fetch(`${API_BASE}/Expense/assignedTo/${userId}`);
//       if (response.ok) {
//         const data = await response.json();
//         if (Array.isArray(data) && data.length > 0) {
//           setHasAssignedExpenses(true);
//         } else {
//           setHasAssignedExpenses(false);
//         }
//       }
//     } catch (e) {
//       console.log("Check assigned error:", e);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       checkAssignedExpenses();
//     }, [userId])
//   );

//   const fetchMembers = async () => {
//     try {
//       setLoadingMembers(true);
//       const res = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
//       if (res.ok) {
//         const data = await res.json();
//         setMembers(Array.isArray(data) ? data : []);
//       }
//     } catch (e) {
//       console.log("Fetch members error:", e);
//     } finally {
//       setLoadingMembers(false);
//     }
//   };

//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const memberName = (m) => m?.name || m?.Name || m?.childName || 'Member';
  
//   const memberId = (m) => {
//     if (!m) return null;
//     return m.MemberUID || m.memberUID || m.UID || m.uid || m.MemberID || m.MemberId || m.memberID || m.memberId || m.ID || m.Id || m.id;
//   };

//   const openAssignModal = (catValue) => {
//     setAssigningCategory(catValue);
//     setModalView('members');
//   };

//   const selectMemberForCategory = (member) => {
//     setCategoryAssignments(prev => ({
//       ...prev,
//       [assigningCategory]: member
//     }));
//     setCategory(assigningCategory);
//     setModalView('categories');
//     setShowCategoryModal(false);
//   };

//   const clearAssignment = (catValue, event) => {
//     if (event) event.stopPropagation?.();
//     setCategoryAssignments(prev => {
//       const updated = { ...prev };
//       delete updated[catValue];
//       return updated;
//     });
//   };

//   const handleCategorySelect = (itemValue) => {
//     if (itemValue === 'AddChild') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddChildScreen', { user });
//       return;
//     } else if (itemValue === 'ZakatExpense') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddZakatAsset', { user });
//       return;
//     }
//     setCategory(itemValue);
//     setShowCategoryModal(false);
//   };

//   const handleSaveExpense = async () => {
//     if (!amount.trim()) {
//       Alert.alert("Error", "Please fill Amount");
//       return;
//     }

//     const assignedMember = categoryAssignments[category];
//     const assignedToId = assignedMember ? memberId(assignedMember) : null;
//     const assignedToName = assignedMember ? memberName(assignedMember) : null;

//     // Description mein tags assemble karein (Recurring & Due Date)
//     let finalDescription = description ? description.trim() : '';
    
//     if (assignedToId && dueDate) {
//       finalDescription = finalDescription 
//         ? `${finalDescription} [Due Date: ${formatDate(dueDate)}]` 
//         : `[Due Date: ${formatDate(dueDate)}]`;
//     }

//     if (isRecurring) {
//       finalDescription = finalDescription 
//         ? `${finalDescription} [Recurring - Auto Pay]` 
//         : `[Recurring - Auto Pay]`;
//     }

//     const expensePayload = {
//       UID: parseInt(userId) || 1,
//       Category: category,
//       Amount: parseFloat(amount) || 0,
//       Description: finalDescription,
//       Date: formatDate(selectedDate),
//       AssignedTo: assignedToName ? String(assignedToName) : null,      
//       AssignedToUID: assignedToId ? parseInt(assignedToId) : null      
//     };

//     try {
//       setSubmitting(true);
//       const response = await fetch(`${API_BASE}/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload),
//       });

//       if (response.ok) {
//         Alert.alert("Success", "Expense Saved & Assigned Successfully! ✅", [
//           { text: "OK", onPress: () => navigation.goBack() }
//         ]);
//       } else {
//         const errText = await response.text();
//         Alert.alert("Error", `Failed to save expense: ${errText}`);
//       }
//     } catch (error) {
//       Alert.alert("Network Error", "Could not connect to the server ❌");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const changeDateDays = (dateState, setDateFunc, days) => {
//     const newDate = new Date(dateState);
//     newDate.setDate(newDate.getDate() + days);
//     setDateFunc(newDate);
//   };

//   const currentAssignedMember = categoryAssignments[category];

//   return (
//     <>
//       <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//         <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Add Expense</Text>
//           <Text style={{ color: '#fff', opacity: 0.8 }}>Logging as: {user?.name || user?.Name || 'User'}</Text>
//         </LinearGradient>

//         {/* --- ACTION BUTTONS (Recurring & Assigned Expenses) --- */}
//         <View style={styles.actionButtonsRow}>
//           <TouchableOpacity 
//             style={styles.actionBtnSecondary} 
//             onPress={() => navigation.navigate('RecurringExpensesList', { user })}
//           >
//             <Text style={styles.actionBtnText}>🔄 Recurring Expenses</Text>
//           </TouchableOpacity>

//           <TouchableOpacity 
//             style={[
//               styles.actionBtnPrimary, 
//               !hasAssignedExpenses && styles.disabledBtn
//             ]} 
//             disabled={!hasAssignedExpenses}
//             onPress={() => navigation.navigate('AssignedExpensesList', { user })}
//           >
//             <Text style={[styles.actionBtnText, !hasAssignedExpenses && styles.disabledBtnText]}>
//               📋 Assigned Expenses {hasAssignedExpenses ? "🔔" : ""}
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Category Selection */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Expense Category</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => { setModalView('categories'); setShowCategoryModal(true); }}
//           >
//             <View>
//               <Text style={styles.dateText}>
//                 {CATEGORIES.find(c => c.value === category)?.label || category}
//               </Text>
//               {currentAssignedMember && (
//                 <Text style={{ fontSize: 12, color: '#E53935', marginTop: 3, fontWeight: '600' }}>
//                   👤 Assigned to: {memberName(currentAssignedMember)}
//                 </Text>
//               )}
//             </View>
//             <Text>▼</Text>
//           </TouchableOpacity>

//           {currentAssignedMember && (
//             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, backgroundColor: '#FFF5F5', padding: 8, borderRadius: 8, borderWidth: 1, borderColor: '#ffcdcd' }}>
//               <Text style={{ color: '#E53935', fontWeight: '600', fontSize: 13 }}>
//                 🔒 Locked to: {memberName(currentAssignedMember)}
//               </Text>
//               <TouchableOpacity onPress={(e) => clearAssignment(category, e)}>
//                 <Text style={{ color: '#E53935', fontSize: 12, fontWeight: 'bold' }}>Change ✕</Text>
//               </TouchableOpacity>
//             </View>
//           )}
//         </View>

//         {/* --- DUE DATE FIELD (Visible only when an expense is assigned to a member) --- */}
//         {currentAssignedMember && (
//           <View style={[styles.card, { backgroundColor: '#FFFDE7', borderColor: '#FFEE58', borderWidth: 1 }]}>
//             <Text style={[styles.label, { color: '#F57F17', fontWeight: 'bold' }]}>⏰ Bill / Expense Due Date</Text>
//             <TouchableOpacity
//               style={styles.datePickerInput}
//               activeOpacity={0.7}
//               onPress={() => setShowDueCalendarModal(true)}
//             >
//               <Text style={styles.dateText}>{formatDate(dueDate)}</Text>
//               <Text style={{ fontSize: 18 }}>📅</Text>
//             </TouchableOpacity>
//           </View>
//         )}

//         {/* Amount */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Amount (Rs)</Text>
//           <TextInput
//             placeholder="e.g. 1500"
//             placeholderTextColor="#888"
//             value={amount}
//             onChangeText={setAmount}
//             keyboardType="numeric"
//             style={styles.input}
//           />
//         </View>

//         {/* Recurring Expense Toggle Option */}
//         <View style={[styles.card, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
//           <View style={{ flex: 1, marginRight: 10 }}>
//             <Text style={[styles.label, { marginBottom: 2, fontWeight: 'bold', color: '#333' }]}>Keep as Recurring (Auto-Pay)</Text>
//             <Text style={{ fontSize: 11, color: '#777' }}>Yeh expense is month aur har aglay month automatically pay ho ga.</Text>
//           </View>
//           <Switch
//             trackColor={{ false: "#d7d7d7", true: "#FFCDD2" }}
//             thumbColor={isRecurring ? "#E53935" : "#f4f3f4"}
//             onValueChange={(val) => setIsRecurring(val)}
//             value={isRecurring}
//           />
//         </View>

//         {/* Description */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Description</Text>
//           <TextInput
//             placeholder="Add notes..."
//             placeholderTextColor="#888"
//             value={description}
//             onChangeText={setDescription}
//             style={styles.input}
//           />
//         </View>

//         {/* Date */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Date</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => setShowCalendarModal(true)}
//           >
//             <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//             <Text style={{ fontSize: 18 }}>📅</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity
//           style={[styles.button, submitting && { opacity: 0.7 }]}
//           onPress={handleSaveExpense}
//           disabled={submitting}
//         >
//           <Text style={styles.btnText}>
//             {submitting ? "Saving..." : (isRecurring ? "Save Recurring Expense 🔄" : "Save Expense")}
//           </Text>
//         </TouchableOpacity>
//       </ScrollView>

//       {/* Calendar Modal for Expense Date */}
//       <Modal visible={showCalendarModal} transparent={true} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(selectedDate, setSelectedDate, -1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//               </View>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(selectedDate, setSelectedDate, 1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowCalendarModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Calendar Modal for Due Date */}
//       <Modal visible={showDueCalendarModal} transparent={true} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Due Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(dueDate, setDueDate, -1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(dueDate)}</Text>
//               </View>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(dueDate, setDueDate, 1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={[styles.confirmBtn, { backgroundColor: '#F57F17' }]} onPress={() => setShowDueCalendarModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Category & Member Assignment Modal */}
//       <Modal 
//         visible={showCategoryModal} 
//         transparent 
//         animationType="fade"
//         onRequestClose={() => {
//           if (modalView === 'members') setModalView('categories');
//           else setShowCategoryModal(false);
//         }}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '80%' }]}>
//             {modalView === 'categories' ? (
//               <>
//                 <Text style={styles.modalTitle}>Select Category</Text>
//                 <FlatList
//                   data={CATEGORIES}
//                   keyExtractor={(item) => item.value}
//                   renderItem={({ item }) => {
//                     const assignedMember = categoryAssignments[item.value];
//                     return (
//                       <View style={styles.catRow}>
//                         <TouchableOpacity style={{ flex: 1 }} onPress={() => handleCategorySelect(item.value)}>
//                           <Text style={[styles.catLabel, item.special && { color: '#E53935', fontWeight: 'bold' }]}>
//                             {item.label}
//                           </Text>
//                           {assignedMember && (
//                             <Text style={{ fontSize: 12, color: '#E53935', marginTop: 2, fontWeight: '600' }}>
//                               ✓ Already Assigned: {memberName(assignedMember)}
//                             </Text>
//                           )}
//                         </TouchableOpacity>

//                         {item.assignable && (
//                           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                             <TouchableOpacity 
//                               style={[styles.assignBtn, assignedMember && { backgroundColor: '#4CAF50' }]} 
//                               onPress={() => openAssignModal(item.value)}
//                             >
//                               <Text style={styles.assignBtnText}>
//                                 {assignedMember ? 'Assigned' : 'Assign'}
//                               </Text>
//                             </TouchableOpacity>
//                           </View>
//                         )}
//                       </View>
//                     );
//                   }}
//                 />
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setShowCategoryModal(false)}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
//                 </TouchableOpacity>
//               </>
//             ) : (
//               <>
//                 <Text style={[styles.modalTitle, { marginBottom: 10 }]}>Assign "{assigningCategory}" to:</Text>
//                 {loadingMembers ? (
//                   <ActivityIndicator size="large" color="#E53935" style={{ marginVertical: 20 }} />
//                 ) : members.length === 0 ? (
//                   <Text style={{ textAlign: 'center', color: '#777', marginVertical: 20 }}>Koi family member add nahi hai</Text>
//                 ) : (
//                   <FlatList
//                     data={members}
//                     keyExtractor={(item, index) => String(memberId(item) ?? index)}
//                     renderItem={({ item }) => {
//                       const isSelected = categoryAssignments[assigningCategory] && memberId(categoryAssignments[assigningCategory]) === memberId(item);
//                       return (
//                         <TouchableOpacity 
//                           style={[styles.memberRow, isSelected && { backgroundColor: '#FFF5F5' }]} 
//                           onPress={() => selectMemberForCategory(item)}
//                         >
//                           <Text style={[styles.memberName, isSelected && { color: '#E53935', fontWeight: 'bold' }]}>
//                             👤 {memberName(item)} {isSelected ? '(Current)' : ''}
//                           </Text>
//                         </TouchableOpacity>
//                       );
//                     }}
//                   />
//                 )}
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setModalView('categories')}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>← Back</Text>
//                 </TouchableOpacity>
//               </>
//             )}
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
  
//   actionButtonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 15 },
//   actionBtnSecondary: { flex: 1, backgroundColor: '#607D8B', padding: 12, borderRadius: 12, alignItems: 'center', marginRight: 5, elevation: 2 },
//   actionBtnPrimary: { flex: 1, backgroundColor: '#FF9800', padding: 12, borderRadius: 12, alignItems: 'center', marginLeft: 5, elevation: 2 },
//   disabledBtn: { backgroundColor: '#e0e0e0', elevation: 0 },
//   actionBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
//   disabledBtnText: { color: '#9e9e9e' },

//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   datePickerInput: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
//   calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
//   dateNavBtn: { backgroundColor: '#E53935', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   confirmBtn: { backgroundColor: '#E53935', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
//   catRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   catLabel: { fontSize: 16, color: '#000' },
//   assignBtn: { backgroundColor: '#E53935', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
//   assignBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
//   memberRow: { paddingVertical: 14, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   memberName: { fontSize: 16, color: '#222' },
// });










// import React, { useState, useEffect, useCallback } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   Modal,
//   FlatList,
//   ActivityIndicator,
//   Switch
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useFocusEffect } from '@react-navigation/native';

// const CATEGORIES = [
//   { label: '🛒 Grocery', value: 'Grocery', assignable: true },
//   { label: '👶 Add Child', value: 'AddChild', assignable: false, special: true },
//   { label: '💰 Zakat Asset', value: 'ZakatExpense', assignable: false, special: true },
//   { label: '⚡ Electricity Bill', value: 'Electricity', assignable: true },
//   { label: '🔥 Gas Bill', value: 'Gas', assignable: true },
//   { label: '💧 Water Bill', value: 'Water', assignable: true },
//   { label: '🏠 Rent', value: 'Rent', assignable: true },
//   { label: '💊 Medical', value: 'Medical', assignable: true },
//   { label: '⚙️ Others', value: 'Others', assignable: true },
// ];

// export default function AddExpenseScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || user?.id || user?.UserId || route.params?.uid;

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   // Recurring Expense State
//   const [isRecurring, setIsRecurring] = useState(false);

//   // Custom Date States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Due Date States (Optional Calendar + Text Input)
//   const [dueDate, setDueDate] = useState(new Date());
//   const [dueDateText, setDueDateText] = useState('');
//   const [showDueCalendarModal, setShowDueCalendarModal] = useState(false);

//   // Category dropdown + family member assignment states
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [modalView, setModalView] = useState('categories'); 
//   const [members, setMembers] = useState([]);
//   const [loadingMembers, setLoadingMembers] = useState(false);
//   const [assigningCategory, setAssigningCategory] = useState(null);
  
//   const [categoryAssignments, setCategoryAssignments] = useState({});
//   const [hasAssignedExpenses, setHasAssignedExpenses] = useState(false);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   useEffect(() => {
//     fetchMembers();
//   }, []);

//   const checkAssignedExpenses = async () => {
//     try {
//       const response = await fetch(`${API_BASE}/Expense/assignedTo/${userId}`);
//       if (response.ok) {
//         const data = await response.json();
//         if (Array.isArray(data) && data.length > 0) {
//           setHasAssignedExpenses(true);
//         } else {
//           setHasAssignedExpenses(false);
//         }
//       }
//     } catch (e) {
//       console.log("Check assigned error:", e);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       checkAssignedExpenses();
//     }, [userId])
//   );

//   const fetchMembers = async () => {
//     try {
//       setLoadingMembers(true);
//       const res = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
//       if (res.ok) {
//         const data = await res.json();
//         setMembers(Array.isArray(data) ? data : []);
//       }
//     } catch (e) {
//       console.log("Fetch members error:", e);
//     } finally {
//       setLoadingMembers(false);
//     }
//   };

//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const memberName = (m) => m?.name || m?.Name || m?.childName || 'Member';
  
//   const memberId = (m) => {
//     if (!m) return null;
//     return m.MemberUID || m.memberUID || m.UID || m.uid || m.MemberID || m.MemberId || m.memberID || m.memberId || m.ID || m.Id || m.id;
//   };

//   const openAssignModal = (catValue) => {
//     setAssigningCategory(catValue);
//     setModalView('members');
//   };

//   const selectMemberForCategory = (member) => {
//     setCategoryAssignments(prev => ({
//       ...prev,
//       [assigningCategory]: member
//     }));
//     setCategory(assigningCategory);
//     setModalView('categories');
//     setShowCategoryModal(false);
//   };

//   const clearAssignment = (catValue, event) => {
//     if (event) event.stopPropagation?.();
//     setCategoryAssignments(prev => {
//       const updated = { ...prev };
//       delete updated[catValue];
//       return updated;
//     });
//   };

//   const handleCategorySelect = (itemValue) => {
//     if (itemValue === 'AddChild') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddChildScreen', { user });
//       return;
//     } else if (itemValue === 'ZakatExpense') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddZakatAsset', { user });
//       return;
//     }
//     setCategory(itemValue);
//     setShowCategoryModal(false);
//   };

//   const handleSaveExpense = async () => {
//     if (!amount.trim()) {
//       Alert.alert("Error", "Please fill Amount");
//       return;
//     }

//     const assignedMember = categoryAssignments[category];
//     const assignedToId = assignedMember ? memberId(assignedMember) : null;
//     const assignedToName = assignedMember ? memberName(assignedMember) : null;

//     let finalDescription = description ? description.trim() : '';
    
//     // Agar member assign kiya hai toh Due Date (text box ya calendar wali) attach karein
//     if (assignedToId) {
//       const finalDueDate = dueDateText.trim() ? dueDateText.trim() : formatDate(dueDate);
//       finalDescription = finalDescription 
//         ? `${finalDescription} [Due Date: ${finalDueDate}]` 
//         : `[Due Date: ${finalDueDate}]`;
//     }

//     if (isRecurring) {
//       finalDescription = finalDescription 
//         ? `${finalDescription} [Recurring - Auto Pay]` 
//         : `[Recurring - Auto Pay]`;
//     }

//     const expensePayload = {
//       UID: parseInt(userId) || 1,
//       Category: category,
//       Amount: parseFloat(amount) || 0,
//       Description: finalDescription,
//       Date: formatDate(selectedDate),
//       AssignedTo: assignedToName ? String(assignedToName) : null,      
//       AssignedToUID: assignedToId ? parseInt(assignedToId) : null,
//       DueDate: assignedToId ? (dueDateText.trim() ? null : dueDate) : null
//     };

//     try {
//       setSubmitting(true);
//       const response = await fetch(`${API_BASE}/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload),
//       });

//       if (response.ok) {
//         Alert.alert("Success", "Expense Saved & Assigned Successfully! ✅", [
//           { text: "OK", onPress: () => navigation.goBack() }
//         ]);
//       } else {
//         const errText = await response.text();
//         Alert.alert("Error", `Failed to save expense: ${errText}`);
//       }
//     } catch (error) {
//       Alert.alert("Network Error", "Could not connect to the server ❌");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const changeDateDays = (dateState, setDateFunc, days) => {
//     const newDate = new Date(dateState);
//     newDate.setDate(newDate.getDate() + days);
//     setDateFunc(newDate);
//   };

//   const currentAssignedMember = categoryAssignments[category];

//   return (
//     <>
//       <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//         <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Add Expense</Text>
//           <Text style={{ color: '#fff', opacity: 0.8 }}>Logging as: {user?.name || user?.Name || 'User'}</Text>
//         </LinearGradient>

//         {/* --- ACTION BUTTONS --- */}
//         <View style={styles.actionButtonsRow}>
//           <TouchableOpacity 
//             style={styles.actionBtnSecondary} 
//             onPress={() => navigation.navigate('RecurringExpensesList', { user })}
//           >
//             <Text style={styles.actionBtnText}>🔄 Recurring Expenses</Text>
//           </TouchableOpacity>

//           <TouchableOpacity 
//             style={[
//               styles.actionBtnPrimary, 
//               !hasAssignedExpenses && styles.disabledBtn
//             ]} 
//             disabled={!hasAssignedExpenses}
//             onPress={() => navigation.navigate('AssignedExpensesList', { user })}
//           >
//             <Text style={[styles.actionBtnText, !hasAssignedExpenses && styles.disabledBtnText]}>
//               📋 Assigned Expenses {hasAssignedExpenses ? "🔔" : ""}
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Category Selection */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Expense Category</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => { setModalView('categories'); setShowCategoryModal(true); }}
//           >
//             <View>
//               <Text style={styles.dateText}>
//                 {CATEGORIES.find(c => c.value === category)?.label || category}
//               </Text>
//               {currentAssignedMember && (
//                 <Text style={{ fontSize: 12, color: '#E53935', marginTop: 3, fontWeight: '600' }}>
//                   👤 Assigned to: {memberName(currentAssignedMember)}
//                 </Text>
//               )}
//             </View>
//             <Text>▼</Text>
//           </TouchableOpacity>

//           {currentAssignedMember && (
//             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, backgroundColor: '#FFF5F5', padding: 8, borderRadius: 8, borderWidth: 1, borderColor: '#ffcdcd' }}>
//               <Text style={{ color: '#E53935', fontWeight: '600', fontSize: 13 }}>
//                 🔒 Locked to: {memberName(currentAssignedMember)}
//               </Text>
//               <TouchableOpacity onPress={(e) => clearAssignment(category, e)}>
//                 <Text style={{ color: '#E53935', fontSize: 12, fontWeight: 'bold' }}>Change ✕</Text>
//               </TouchableOpacity>
//             </View>
//           )}
//         </View>

//         {/* --- DUE DATE FIELD (Calendar + Optional Manual Text Box) --- */}
//         {currentAssignedMember && (
//           <View style={[styles.card, { backgroundColor: '#FFFDE7', borderColor: '#FFEE58', borderWidth: 1 }]}>
//             <Text style={[styles.label, { color: '#F57F17', fontWeight: 'bold' }]}>⏰ Bill / Expense Due Date (Optional)</Text>
            
//             <TouchableOpacity
//               style={[styles.datePickerInput, { marginBottom: 10 }]}
//               activeOpacity={0.7}
//               onPress={() => setShowDueCalendarModal(true)}
//             >
//               <Text style={styles.dateText}>{formatDate(dueDate)}</Text>
//               <Text style={{ fontSize: 18 }}>📅</Text>
//             </TouchableOpacity>

//             <TextInput
//               placeholder="Or type due date (e.g. 25th Oct / Next Monday)"
//               placeholderTextColor="#999"
//               value={dueDateText}
//               onChangeText={setDueDateText}
//               style={[styles.input, { backgroundColor: '#fff', fontSize: 14 }]}
//             />
//           </View>
//         )}

//         {/* Amount */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Amount (Rs)</Text>
//           <TextInput
//             placeholder="e.g. 1500"
//             placeholderTextColor="#888"
//             value={amount}
//             onChangeText={setAmount}
//             keyboardType="numeric"
//             style={styles.input}
//           />
//         </View>

//         {/* Recurring Expense Toggle Option */}
//         <View style={[styles.card, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
//           <View style={{ flex: 1, marginRight: 10 }}>
//             <Text style={[styles.label, { marginBottom: 2, fontWeight: 'bold', color: '#333' }]}>Keep as Recurring (Auto-Pay)</Text>
//             <Text style={{ fontSize: 11, color: '#777' }}>Yeh expense is month aur har aglay month automatically pay ho ga.</Text>
//           </View>
//           <Switch
//             trackColor={{ false: "#d7d7d7", true: "#FFCDD2" }}
//             thumbColor={isRecurring ? "#E53935" : "#f4f3f4"}
//             onValueChange={(val) => setIsRecurring(val)}
//             value={isRecurring}
//           />
//         </View>

//         {/* Description */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Description</Text>
//           <TextInput
//             placeholder="Add notes..."
//             placeholderTextColor="#888"
//             value={description}
//             onChangeText={setDescription}
//             style={styles.input}
//           />
//         </View>

//         {/* Date */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Date</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => setShowCalendarModal(true)}
//           >
//             <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//             <Text style={{ fontSize: 18 }}>📅</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity
//           style={[styles.button, submitting && { opacity: 0.7 }]}
//           onPress={handleSaveExpense}
//           disabled={submitting}
//         >
//           <Text style={styles.btnText}>
//             {submitting ? "Saving..." : (isRecurring ? "Save Recurring Expense 🔄" : "Save Expense")}
//           </Text>
//         </TouchableOpacity>
//       </ScrollView>

//       {/* Calendar Modal for Expense Date */}
//       <Modal visible={showCalendarModal} transparent={true} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(selectedDate, setSelectedDate, -1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//               </View>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(selectedDate, setSelectedDate, 1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowCalendarModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Calendar Modal for Due Date */}
//       <Modal visible={showDueCalendarModal} transparent={true} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Due Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(dueDate, setDueDate, -1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(dueDate)}</Text>
//               </View>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(dueDate, setDueDate, 1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={[styles.confirmBtn, { backgroundColor: '#F57F17' }]} onPress={() => setShowDueCalendarModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Category & Member Assignment Modal */}
//       <Modal 
//         visible={showCategoryModal} 
//         transparent 
//         animationType="fade"
//         onRequestClose={() => {
//           if (modalView === 'members') setModalView('categories');
//           else setShowCategoryModal(false);
//         }}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '80%' }]}>
//             {modalView === 'categories' ? (
//               <>
//                 <Text style={styles.modalTitle}>Select Category</Text>
//                 <FlatList
//                   data={CATEGORIES}
//                   keyExtractor={(item) => item.value}
//                   renderItem={({ item }) => {
//                     const assignedMember = categoryAssignments[item.value];
//                     return (
//                       <View style={styles.catRow}>
//                         <TouchableOpacity style={{ flex: 1 }} onPress={() => handleCategorySelect(item.value)}>
//                           <Text style={[styles.catLabel, item.special && { color: '#E53935', fontWeight: 'bold' }]}>
//                             {item.label}
//                           </Text>
//                           {assignedMember && (
//                             <Text style={{ fontSize: 12, color: '#E53935', marginTop: 2, fontWeight: '600' }}>
//                               ✓ Already Assigned: {memberName(assignedMember)}
//                             </Text>
//                           )}
//                         </TouchableOpacity>

//                         {item.assignable && (
//                           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                             <TouchableOpacity 
//                               style={[styles.assignBtn, assignedMember && { backgroundColor: '#4CAF50' }]} 
//                               onPress={() => openAssignModal(item.value)}
//                             >
//                               <Text style={styles.assignBtnText}>
//                                 {assignedMember ? 'Assigned' : 'Assign'}
//                               </Text>
//                             </TouchableOpacity>
//                           </View>
//                         )}
//                       </View>
//                     );
//                   }}
//                 />
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setShowCategoryModal(false)}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
//                 </TouchableOpacity>
//               </>
//             ) : (
//               <>
//                 <Text style={[styles.modalTitle, { marginBottom: 10 }]}>Assign "{assigningCategory}" to:</Text>
//                 {loadingMembers ? (
//                   <ActivityIndicator size="large" color="#E53935" style={{ marginVertical: 20 }} />
//                 ) : members.length === 0 ? (
//                   <Text style={{ textAlign: 'center', color: '#777', marginVertical: 20 }}>Koi family member add nahi hai</Text>
//                 ) : (
//                   <FlatList
//                     data={members}
//                     keyExtractor={(item, index) => String(memberId(item) ?? index)}
//                     renderItem={({ item }) => {
//                       const isSelected = categoryAssignments[assigningCategory] && memberId(categoryAssignments[assigningCategory]) === memberId(item);
//                       return (
//                         <TouchableOpacity 
//                           style={[styles.memberRow, isSelected && { backgroundColor: '#FFF5F5' }]} 
//                           onPress={() => selectMemberForCategory(item)}
//                         >
//                           <Text style={[styles.memberName, isSelected && { color: '#E53935', fontWeight: 'bold' }]}>
//                             👤 {memberName(item)} {isSelected ? '(Current)' : ''}
//                           </Text>
//                         </TouchableOpacity>
//                       );
//                     }}
//                   />
//                 )}
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setModalView('categories')}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>← Back</Text>
//                 </TouchableOpacity>
//               </>
//             )}
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
  
//   actionButtonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 15 },
//   actionBtnSecondary: { flex: 1, backgroundColor: '#607D8B', padding: 12, borderRadius: 12, alignItems: 'center', marginRight: 5, elevation: 2 },
//   actionBtnPrimary: { flex: 1, backgroundColor: '#FF9800', padding: 12, borderRadius: 12, alignItems: 'center', marginLeft: 5, elevation: 2 },
//   disabledBtn: { backgroundColor: '#e0e0e0', elevation: 0 },
//   actionBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
//   disabledBtnText: { color: '#9e9e9e' },

//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   datePickerInput: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
//   calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
//   dateNavBtn: { backgroundColor: '#E53935', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   confirmBtn: { backgroundColor: '#E53935', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
//   catRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   catLabel: { fontSize: 16, color: '#000' },
//   assignBtn: { backgroundColor: '#E53935', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
//   assignBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
//   memberRow: { paddingVertical: 14, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   memberName: { fontSize: 16, color: '#222' },
// });








// import React, { useState, useEffect, useCallback } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   Modal,
//   FlatList,
//   ActivityIndicator,
//   Switch
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useFocusEffect } from '@react-navigation/native';

// const CATEGORIES = [
//   { label: '🛒 Grocery', value: 'Grocery', assignable: true },
//   { label: '⚡ Electricity Bill', value: 'Electricity', assignable: true },
//   { label: '🔥 Gas Bill', value: 'Gas', assignable: true },
//   { label: '💧 Water Bill', value: 'Water', assignable: true },
//   { label: '🏠 Rent', value: 'Rent', assignable: true },
//   { label: '💊 Medical', value: 'Medical', assignable: true },
//   { label: '⚙️ Others', value: 'Others', assignable: true },
//   { label: '👶 Add Child', value: 'AddChild', assignable: false, special: true },
//   { label: '💰 Zakat Asset', value: 'ZakatExpense', assignable: false, special: true },
// ];

// export default function AddExpenseScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || user?.id || user?.UserId || route.params?.uid;

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   // Recurring Expense State
//   const [isRecurring, setIsRecurring] = useState(false);

//   // Custom Date States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Due Date States (Optional Calendar + Text Input)
//   const [dueDate, setDueDate] = useState(new Date());
//   const [dueDateText, setDueDateText] = useState('');
//   const [showDueCalendarModal, setShowDueCalendarModal] = useState(false);

//   // Category dropdown + family member assignment states
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [modalView, setModalView] = useState('categories'); 
//   const [members, setMembers] = useState([]);
//   const [loadingMembers, setLoadingMembers] = useState(false);
//   const [assigningCategory, setAssigningCategory] = useState(null);
  
//   const [categoryAssignments, setCategoryAssignments] = useState({});
//   const [hasAssignedExpenses, setHasAssignedExpenses] = useState(false);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   useEffect(() => {
//     fetchMembers();
//   }, []);

//   const checkAssignedExpenses = async () => {
//     try {
//       const response = await fetch(`${API_BASE}/Expense/assignedTo/${userId}`);
//       if (response.ok) {
//         const data = await response.json();
//         if (Array.isArray(data) && data.length > 0) {
//           setHasAssignedExpenses(true);
//         } else {
//           setHasAssignedExpenses(false);
//         }
//       }
//     } catch (e) {
//       console.log("Check assigned error:", e);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       checkAssignedExpenses();
//     }, [userId])
//   );

//   const fetchMembers = async () => {
//     try {
//       setLoadingMembers(true);
//       const res = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
//       if (res.ok) {
//         const data = await res.json();
//         setMembers(Array.isArray(data) ? data : []);
//       }
//     } catch (e) {
//       console.log("Fetch members error:", e);
//     } finally {
//       setLoadingMembers(false);
//     }
//   };

//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const memberName = (m) => m?.name || m?.Name || m?.childName || 'Member';
  
//   const memberId = (m) => {
//     if (!m) return null;
//     return m.MemberUID || m.memberUID || m.UID || m.uid || m.MemberID || m.MemberId || m.memberID || m.memberId || m.ID || m.Id || m.id;
//   };

//   const openAssignModal = (catValue) => {
//     setAssigningCategory(catValue);
//     setModalView('members');
//   };

//   const selectMemberForCategory = (member) => {
//     setCategoryAssignments(prev => ({
//       ...prev,
//       [assigningCategory]: member
//     }));
//     setCategory(assigningCategory);
//     setModalView('categories');
//     setShowCategoryModal(false);
//   };

//   const clearAssignment = (catValue, event) => {
//     if (event) event.stopPropagation?.();
//     setCategoryAssignments(prev => {
//       const updated = { ...prev };
//       delete updated[catValue];
//       return updated;
//     });
//   };

//   const handleCategorySelect = (itemValue) => {
//     if (itemValue === 'AddChild') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddChildScreen', { user });
//       return;
//     } else if (itemValue === 'ZakatExpense') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddZakatAsset', { user });
//       return;
//     }
//     setCategory(itemValue);
//     setShowCategoryModal(false);
//   };

//   const handleSaveExpense = async () => {
//     if (!amount.trim()) {
//       Alert.alert("Error", "Please fill Amount");
//       return;
//     }

//     const assignedMember = categoryAssignments[category];
//     const assignedToId = assignedMember ? memberId(assignedMember) : null;
//     const assignedToName = assignedMember ? memberName(assignedMember) : null;

//     let finalDescription = description ? description.trim() : '';
    
//     const finalDueDate = dueDateText.trim() ? dueDateText.trim() : formatDate(dueDate);
//     if (finalDueDate) {
//       finalDescription = finalDescription 
//         ? `${finalDescription} [Due Date: ${finalDueDate}]` 
//         : `[Due Date: ${finalDueDate}]`;
//     }

//     if (isRecurring) {
//       finalDescription = finalDescription 
//         ? `${finalDescription} [Recurring - Auto Pay]` 
//         : `[Recurring - Auto Pay]`;
//     }

//     const expensePayload = {
//       UID: parseInt(userId) || 1,
//       Category: category,
//       Amount: parseFloat(amount) || 0,
//       Description: finalDescription,
//       Date: formatDate(selectedDate),
//       AssignedTo: assignedToName ? String(assignedToName) : null,      
//       AssignedToUID: assignedToId ? parseInt(assignedToId) : null,
//       DueDate: dueDateText.trim() ? null : dueDate
//     };

//     try {
//       setSubmitting(true);
//       const response = await fetch(`${API_BASE}/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload),
//       });

//       if (response.ok) {
//         Alert.alert("Success", "Expense Saved Successfully! ✅", [
//           { text: "OK", onPress: () => navigation.goBack() }
//         ]);
//       } else {
//         const errText = await response.text();
//         Alert.alert("Error", `Failed to save expense: ${errText}`);
//       }
//     } catch (error) {
//       Alert.alert("Network Error", "Could not connect to the server ❌");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const changeDateDays = (dateState, setDateFunc, days) => {
//     const newDate = new Date(dateState);
//     newDate.setDate(newDate.getDate() + days);
//     setDateFunc(newDate);
//   };

//   const currentAssignedMember = categoryAssignments[category];

//   return (
//     <>
//       <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//         <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Add Expense</Text>
//           <Text style={{ color: '#fff', opacity: 0.8 }}>Logging as: {user?.name || user?.Name || 'User'}</Text>
//         </LinearGradient>

//         {/* --- ACTION BUTTONS --- */}
//         <View style={styles.actionButtonsRow}>
//           <TouchableOpacity 
//             style={styles.actionBtnSecondary} 
//             onPress={() => navigation.navigate('RecurringExpensesList', { user })}
//           >
//             <Text style={styles.actionBtnText}>🔄 Recurring Expenses</Text>
//           </TouchableOpacity>

//           <TouchableOpacity 
//             style={[
//               styles.actionBtnPrimary, 
//               !hasAssignedExpenses && styles.disabledBtn
//             ]} 
//             disabled={!hasAssignedExpenses}
//             onPress={() => navigation.navigate('AssignedExpensesList', { user })}
//           >
//             <Text style={[styles.actionBtnText, !hasAssignedExpenses && styles.disabledBtnText]}>
//               📋 Assigned Expenses {hasAssignedExpenses ? "🔔" : ""}
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Category Selection */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Expense Category</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => { setModalView('categories'); setShowCategoryModal(true); }}
//           >
//             <View>
//               <Text style={styles.dateText}>
//                 {CATEGORIES.find(c => c.value === category)?.label || category}
//               </Text>
//               {currentAssignedMember && (
//                 <Text style={{ fontSize: 12, color: '#E53935', marginTop: 3, fontWeight: '600' }}>
//                   👤 Assigned to: {memberName(currentAssignedMember)}
//                 </Text>
//               )}
//             </View>
//             <Text>▼</Text>
//           </TouchableOpacity>

//           {currentAssignedMember && (
//             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, backgroundColor: '#FFF5F5', padding: 8, borderRadius: 8, borderWidth: 1, borderColor: '#ffcdcd' }}>
//               <Text style={{ color: '#E53935', fontWeight: '600', fontSize: 13 }}>
//                 🔒 Locked to: {memberName(currentAssignedMember)}
//               </Text>
//               <TouchableOpacity onPress={(e) => clearAssignment(category, e)}>
//                 <Text style={{ color: '#E53935', fontSize: 12, fontWeight: 'bold' }}>Change ✕</Text>
//               </TouchableOpacity>
//             </View>
//           )}
//         </View>

//         {/* --- DUE DATE FIELD --- */}
//         <View style={[styles.card, { backgroundColor: '#FFFDE7', borderColor: '#FFEE58', borderWidth: 1 }]}>
//           <Text style={[styles.label, { color: '#F57F17', fontWeight: 'bold' }]}>⏰ Bill / Due Date (Optional)</Text>
          
//           <TouchableOpacity
//             style={[styles.datePickerInput, { marginBottom: 10 }]}
//             activeOpacity={0.7}
//             onPress={() => setShowDueCalendarModal(true)}
//           >
//             <Text style={styles.dateText}>{formatDate(dueDate)}</Text>
//             <Text style={{ fontSize: 18 }}>📅</Text>
//           </TouchableOpacity>

//           <TextInput
//             placeholder="Or type due date (e.g. 25th Oct / Next Monday)"
//             placeholderTextColor="#999"
//             value={dueDateText}
//             onChangeText={setDueDateText}
//             style={[styles.input, { backgroundColor: '#fff', fontSize: 14 }]}
//           />
//         </View>

//         {/* Amount */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Amount (Rs)</Text>
//           <TextInput
//             placeholder="e.g. 1500"
//             placeholderTextColor="#888"
//             value={amount}
//             onChangeText={setAmount}
//             keyboardType="numeric"
//             style={styles.input}
//           />
//         </View>

//         {/* Recurring Expense Toggle Option */}
//         <View style={[styles.card, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
//           <View style={{ flex: 1, marginRight: 10 }}>
//             <Text style={[styles.label, { marginBottom: 2, fontWeight: 'bold', color: '#333' }]}>Keep as Recurring (Auto-Pay)</Text>
//             <Text style={{ fontSize: 11, color: '#777' }}>Yeh expense is month aur har aglay month automatically pay ho ga.</Text>
//           </View>
//           <Switch
//             trackColor={{ false: "#d7d7d7", true: "#FFCDD2" }}
//             thumbColor={isRecurring ? "#E53935" : "#f4f3f4"}
//             onValueChange={(val) => setIsRecurring(val)}
//             value={isRecurring}
//           />
//         </View>

//         {/* Description */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Description</Text>
//           <TextInput
//             placeholder="Add notes..."
//             placeholderTextColor="#888"
//             value={description}
//             onChangeText={setDescription}
//             style={styles.input}
//           />
//         </View>

//         {/* Date */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Date</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => setShowCalendarModal(true)}
//           >
//             <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//             <Text style={{ fontSize: 18 }}>📅</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity
//           style={[styles.button, submitting && { opacity: 0.7 }]}
//           onPress={handleSaveExpense}
//           disabled={submitting}
//         >
//           <Text style={styles.btnText}>
//             {submitting ? "Saving..." : (isRecurring ? "Save Recurring Expense 🔄" : "Save Expense")}
//           </Text>
//         </TouchableOpacity>
//       </ScrollView>

//       {/* Calendar Modal for Expense Date */}
//       <Modal visible={showCalendarModal} transparent={true} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(selectedDate, setSelectedDate, -1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//               </View>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(selectedDate, setSelectedDate, 1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowCalendarModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Calendar Modal for Due Date */}
//       <Modal visible={showDueCalendarModal} transparent={true} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Due Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(dueDate, setDueDate, -1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(dueDate)}</Text>
//               </View>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(dueDate, setDueDate, 1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={[styles.confirmBtn, { backgroundColor: '#F57F17' }]} onPress={() => setShowDueCalendarModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Category & Member Assignment Modal */}
//       <Modal 
//         visible={showCategoryModal} 
//         transparent 
//         animationType="fade"
//         onRequestClose={() => {
//           if (modalView === 'members') setModalView('categories');
//           else setShowCategoryModal(false);
//         }}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '80%' }]}>
//             {modalView === 'categories' ? (
//               <>
//                 <Text style={styles.modalTitle}>Select Category</Text>
//                 <FlatList
//                   data={CATEGORIES}
//                   keyExtractor={(item) => item.value}
//                   renderItem={({ item }) => {
//                     const assignedMember = categoryAssignments[item.value];
//                     return (
//                       <View style={styles.catRow}>
//                         <TouchableOpacity style={{ flex: 1 }} onPress={() => handleCategorySelect(item.value)}>
//                           <Text style={[styles.catLabel, item.special && { color: '#E53935', fontWeight: 'bold' }]}>
//                             {item.label}
//                           </Text>
//                           {assignedMember && (
//                             <Text style={{ fontSize: 12, color: '#E53935', marginTop: 2, fontWeight: '600' }}>
//                               ✓ Already Assigned: {memberName(assignedMember)}
//                             </Text>
//                           )}
//                         </TouchableOpacity>

//                         {item.assignable && (
//                           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                             <TouchableOpacity 
//                               style={[styles.assignBtn, assignedMember && { backgroundColor: '#4CAF50' }]} 
//                               onPress={() => openAssignModal(item.value)}
//                             >
//                               <Text style={styles.assignBtnText}>
//                                 {assignedMember ? 'Assigned' : 'Assign'}
//                               </Text>
//                             </TouchableOpacity>
//                           </View>
//                         )}
//                       </View>
//                     );
//                   }}
//                 />
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setShowCategoryModal(false)}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
//                 </TouchableOpacity>
//               </>
//             ) : (
//               <>
//                 <Text style={[styles.modalTitle, { marginBottom: 10 }]}>Assign "{assigningCategory}" to:</Text>
//                 {loadingMembers ? (
//                   <ActivityIndicator size="large" color="#E53935" style={{ marginVertical: 20 }} />
//                 ) : members.length === 0 ? (
//                   <Text style={{ textAlign: 'center', color: '#777', marginVertical: 20 }}>Koi family member add nahi hai</Text>
//                 ) : (
//                   <FlatList
//                     data={members}
//                     keyExtractor={(item, index) => String(memberId(item) ?? index)}
//                     renderItem={({ item }) => {
//                       const isSelected = categoryAssignments[assigningCategory] && memberId(categoryAssignments[assigningCategory]) === memberId(item);
//                       return (
//                         <TouchableOpacity 
//                           style={[styles.memberRow, isSelected && { backgroundColor: '#FFF5F5' }]} 
//                           onPress={() => selectMemberForCategory(item)}
//                         >
//                           <Text style={[styles.memberName, isSelected && { color: '#E53935', fontWeight: 'bold' }]}>
//                             👤 {memberName(item)} {isSelected ? '(Current)' : ''}
//                           </Text>
//                         </TouchableOpacity>
//                       );
//                     }}
//                   />
//                 )}
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setModalView('categories')}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>← Back</Text>
//                 </TouchableOpacity>
//               </>
//             )}
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
  
//   actionButtonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 15 },
//   actionBtnSecondary: { flex: 1, backgroundColor: '#607D8B', padding: 12, borderRadius: 12, alignItems: 'center', marginRight: 5, elevation: 2 },
//   actionBtnPrimary: { flex: 1, backgroundColor: '#FF9800', padding: 12, borderRadius: 12, alignItems: 'center', marginLeft: 5, elevation: 2 },
//   disabledBtn: { backgroundColor: '#e0e0e0', elevation: 0 },
//   actionBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
//   disabledBtnText: { color: '#9e9e9e' },

//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   datePickerInput: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
//   calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
//   dateNavBtn: { backgroundColor: '#E53935', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   confirmBtn: { backgroundColor: '#E53935', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
//   catRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   catLabel: { fontSize: 16, color: '#000' },
//   assignBtn: { backgroundColor: '#E53935', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
//   assignBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
//   memberRow: { paddingVertical: 14, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   memberName: { fontSize: 16, color: '#222' },
// });





// import React, { useState, useEffect, useCallback } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   Modal,
//   FlatList,
//   ActivityIndicator,
//   Switch
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useFocusEffect } from '@react-navigation/native';

// const CATEGORIES = [
//   { label: '🛒 Grocery', value: 'Grocery', assignable: true },
//   { label: '👶 Add Child', value: 'AddChild', assignable: false, special: true },
//   { label: '💰 Zakat Asset', value: 'ZakatExpense', assignable: false, special: true },
//   { label: '⚡ Electricity Bill', value: 'Electricity', assignable: true },
//   { label: '🔥 Gas Bill', value: 'Gas', assignable: true },
//   { label: '💧 Water Bill', value: 'Water', assignable: true },
//   { label: '🏠 Rent', value: 'Rent', assignable: true },
//   { label: '💊 Medical', value: 'Medical', assignable: true },
//   { label: '⚙️ Others', value: 'Others', assignable: true },
// ];

// export default function AddExpenseScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || user?.id || user?.UserId || route.params?.uid;

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   // Recurring Expense State
//   const [isRecurring, setIsRecurring] = useState(false);

//   // Custom Date States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Due Date States (Optional Calendar + Text Input)
//   const [dueDate, setDueDate] = useState(new Date());
//   const [dueDateText, setDueDateText] = useState('');
//   const [showDueCalendarModal, setShowDueCalendarModal] = useState(false);

//   // Category dropdown + family member assignment states
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [modalView, setModalView] = useState('categories'); 
//   const [members, setMembers] = useState([]);
//   const [loadingMembers, setLoadingMembers] = useState(false);
//   const [assigningCategory, setAssigningCategory] = useState(null);
  
//   const [categoryAssignments, setCategoryAssignments] = useState({});
//   const [hasAssignedExpenses, setHasAssignedExpenses] = useState(false);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   useEffect(() => {
//     fetchMembers();
//   }, []);

//   const checkAssignedExpenses = async () => {
//     try {
//       const response = await fetch(`${API_BASE}/Expense/assignedTo/${userId}`);
//       if (response.ok) {
//         const data = await response.json();
//         if (Array.isArray(data) && data.length > 0) {
//           setHasAssignedExpenses(true);
//         } else {
//           setHasAssignedExpenses(false);
//         }
//       }
//     } catch (e) {
//       console.log("Check assigned error:", e);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       checkAssignedExpenses();
//     }, [userId])
//   );

//   const fetchMembers = async () => {
//     try {
//       setLoadingMembers(true);
//       const res = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
//       if (res.ok) {
//         const data = await res.json();
//         setMembers(Array.isArray(data) ? data : []);
//       }
//     } catch (e) {
//       console.log("Fetch members error:", e);
//     } finally {
//       setLoadingMembers(false);
//     }
//   };

//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const memberName = (m) => m?.name || m?.Name || m?.childName || 'Member';
  
//   const memberId = (m) => {
//     if (!m) return null;
//     return m.MemberUID || m.memberUID || m.UID || m.uid || m.MemberID || m.MemberId || m.memberID || m.memberId || m.ID || m.Id || m.id;
//   };

//   const openAssignModal = (catValue) => {
//     setAssigningCategory(catValue);
//     setModalView('members');
//   };

//   const selectMemberForCategory = (member) => {
//     setCategoryAssignments(prev => ({
//       ...prev,
//       [assigningCategory]: member
//     }));
//     setCategory(assigningCategory);
//     setModalView('categories');
//     setShowCategoryModal(false);
//   };

//   const clearAssignment = (catValue, event) => {
//     if (event) event.stopPropagation?.();
//     setCategoryAssignments(prev => {
//       const updated = { ...prev };
//       delete updated[catValue];
//       return updated;
//     });
//   };

//   const handleCategorySelect = (itemValue) => {
//     if (itemValue === 'AddChild') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddChildScreen', { user });
//       return;
//     } else if (itemValue === 'ZakatExpense') {
//       setShowCategoryModal(false);
//       navigation.navigate('AddZakatAsset', { user });
//       return;
//     }
//     setCategory(itemValue);
//     setShowCategoryModal(false);
//   };

//   const handleSaveExpense = async () => {
//     if (!amount.trim()) {
//       Alert.alert("Error", "Please fill Amount");
//       return;
//     }

//     const assignedMember = categoryAssignments[category];
//     const assignedToId = assignedMember ? memberId(assignedMember) : null;
//     const assignedToName = assignedMember ? memberName(assignedMember) : null;

//     let finalDescription = description ? description.trim() : '';
    
//     // Agar member assign kiya hai toh Due Date (text box ya calendar wali) attach karein
//     if (assignedToId) {
//       const finalDueDate = dueDateText.trim() ? dueDateText.trim() : formatDate(dueDate);
//       finalDescription = finalDescription 
//         ? `${finalDescription} [Due Date: ${finalDueDate}]` 
//         : `[Due Date: ${finalDueDate}]`;
//     }

//     if (isRecurring) {
//       finalDescription = finalDescription 
//         ? `${finalDescription} [Recurring - Auto Pay]` 
//         : `[Recurring - Auto Pay]`;
//     }

//     const expensePayload = {
//       UID: parseInt(userId) || 1,
//       Category: category,
//       Amount: parseFloat(amount) || 0,
//       Description: finalDescription,
//       Date: formatDate(selectedDate),
//       AssignedTo: assignedToName ? String(assignedToName) : null,      
//       AssignedToUID: assignedToId ? parseInt(assignedToId) : null,
//       DueDate: assignedToId ? (dueDateText.trim() ? null : dueDate) : null
//     };

//     try {
//       setSubmitting(true);
//       const response = await fetch(`${API_BASE}/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload),
//       });

//       if (response.ok) {
//         Alert.alert("Success", "Expense Saved & Assigned Successfully! ✅", [
//           { text: "OK", onPress: () => navigation.goBack() }
//         ]);
//       } else {
//         const errText = await response.text();
//         Alert.alert("Error", `Failed to save expense: ${errText}`);
//       }
//     } catch (error) {
//       Alert.alert("Network Error", "Could not connect to the server ❌");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const changeDateDays = (dateState, setDateFunc, days) => {
//     const newDate = new Date(dateState);
//     newDate.setDate(newDate.getDate() + days);
//     setDateFunc(newDate);
//   };

//   const currentAssignedMember = categoryAssignments[category];

//   return (
//     <>
//       <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//         <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Add Expense</Text>
//           <Text style={{ color: '#fff', opacity: 0.8 }}>Logging as: {user?.name || user?.Name || 'User'}</Text>
//         </LinearGradient>

//         {/* --- ACTION BUTTONS --- */}
//         <View style={styles.actionButtonsRow}>
//           <TouchableOpacity 
//             style={styles.actionBtnSecondary} 
//             onPress={() => navigation.navigate('RecurringExpensesList', { user })}
//           >
//             <Text style={styles.actionBtnText}>🔄 Recurring Expenses</Text>
//           </TouchableOpacity>

//           <TouchableOpacity 
//             style={[
//               styles.actionBtnPrimary, 
//               !hasAssignedExpenses && styles.disabledBtn
//             ]} 
//             disabled={!hasAssignedExpenses}
//             onPress={() => navigation.navigate('AssignedExpensesList', { user })}
//           >
//             <Text style={[styles.actionBtnText, !hasAssignedExpenses && styles.disabledBtnText]}>
//               📋 Assigned Expenses {hasAssignedExpenses ? "🔔" : ""}
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Category Selection */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Expense Category</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => { setModalView('categories'); setShowCategoryModal(true); }}
//           >
//             <View>
//               <Text style={styles.dateText}>
//                 {CATEGORIES.find(c => c.value === category)?.label || category}
//               </Text>
//               {currentAssignedMember && (
//                 <Text style={{ fontSize: 12, color: '#E53935', marginTop: 3, fontWeight: '600' }}>
//                   👤 Assigned to: {memberName(currentAssignedMember)}
//                 </Text>
//               )}
//             </View>
//             <Text>▼</Text>
//           </TouchableOpacity>

//           {currentAssignedMember && (
//             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, backgroundColor: '#FFF5F5', padding: 8, borderRadius: 8, borderWidth: 1, borderColor: '#ffcdcd' }}>
//               <Text style={{ color: '#E53935', fontWeight: '600', fontSize: 13 }}>
//                 🔒 Locked to: {memberName(currentAssignedMember)}
//               </Text>
//               <TouchableOpacity onPress={(e) => clearAssignment(category, e)}>
//                 <Text style={{ color: '#E53935', fontSize: 12, fontWeight: 'bold' }}>Change ✕</Text>
//               </TouchableOpacity>
//             </View>
//           )}
//         </View>

//         {/* --- DUE DATE FIELD (Calendar + Optional Manual Text Box) --- */}
//         {currentAssignedMember && (
//           <View style={[styles.card, { backgroundColor: '#FFFDE7', borderColor: '#FFEE58', borderWidth: 1 }]}>
//             <Text style={[styles.label, { color: '#F57F17', fontWeight: 'bold' }]}>⏰ Bill / Expense Due Date (Optional)</Text>
            
//             <TouchableOpacity
//               style={[styles.datePickerInput, { marginBottom: 10 }]}
//               activeOpacity={0.7}
//               onPress={() => setShowDueCalendarModal(true)}
//             >
//               <Text style={styles.dateText}>{formatDate(dueDate)}</Text>
//               <Text style={{ fontSize: 18 }}>📅</Text>
//             </TouchableOpacity>

//             <TextInput
//               placeholder="Or type due date (e.g. 25th Oct / Next Monday)"
//               placeholderTextColor="#999"
//               value={dueDateText}
//               onChangeText={setDueDateText}
//               style={[styles.input, { backgroundColor: '#fff', fontSize: 14 }]}
//             />
//           </View>
//         )}

//         {/* Amount */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Amount (Rs)</Text>
//           <TextInput
//             placeholder="e.g. 1500"
//             placeholderTextColor="#888"
//             value={amount}
//             onChangeText={setAmount}
//             keyboardType="numeric"
//             style={styles.input}
//           />
//         </View>

//         {/* Recurring Expense Toggle Option */}
//         <View style={[styles.card, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
//           <View style={{ flex: 1, marginRight: 10 }}>
//             <Text style={[styles.label, { marginBottom: 2, fontWeight: 'bold', color: '#333' }]}>Keep as Recurring (Auto-Pay)</Text>
//             <Text style={{ fontSize: 11, color: '#777' }}>Yeh expense is month aur har aglay month automatically pay ho ga.</Text>
//           </View>
//           <Switch
//             trackColor={{ false: "#d7d7d7", true: "#FFCDD2" }}
//             thumbColor={isRecurring ? "#E53935" : "#f4f3f4"}
//             onValueChange={(val) => setIsRecurring(val)}
//             value={isRecurring}
//           />
//         </View>

//         {/* Description */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Description</Text>
//           <TextInput
//             placeholder="Add notes..."
//             placeholderTextColor="#888"
//             value={description}
//             onChangeText={setDescription}
//             style={styles.input}
//           />
//         </View>

//         {/* Date */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Date</Text>
//           <TouchableOpacity
//             style={styles.datePickerInput}
//             activeOpacity={0.7}
//             onPress={() => setShowCalendarModal(true)}
//           >
//             <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//             <Text style={{ fontSize: 18 }}>📅</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity
//           style={[styles.button, submitting && { opacity: 0.7 }]}
//           onPress={handleSaveExpense}
//           disabled={submitting}
//         >
//           <Text style={styles.btnText}>
//             {submitting ? "Saving..." : (isRecurring ? "Save Recurring Expense 🔄" : "Save Expense")}
//           </Text>
//         </TouchableOpacity>
//       </ScrollView>

//       {/* Calendar Modal for Expense Date */}
//       <Modal visible={showCalendarModal} transparent={true} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(selectedDate, setSelectedDate, -1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//               </View>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(selectedDate, setSelectedDate, 1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowCalendarModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Calendar Modal for Due Date */}
//       <Modal visible={showDueCalendarModal} transparent={true} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Due Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(dueDate, setDueDate, -1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(dueDate)}</Text>
//               </View>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(dueDate, setDueDate, 1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={[styles.confirmBtn, { backgroundColor: '#F57F17' }]} onPress={() => setShowDueCalendarModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Category & Member Assignment Modal */}
//       <Modal 
//         visible={showCategoryModal} 
//         transparent 
//         animationType="fade"
//         onRequestClose={() => {
//           if (modalView === 'members') setModalView('categories');
//           else setShowCategoryModal(false);
//         }}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '80%' }]}>
//             {modalView === 'categories' ? (
//               <>
//                 <Text style={styles.modalTitle}>Select Category</Text>
//                 <FlatList
//                   data={CATEGORIES}
//                   keyExtractor={(item) => item.value}
//                   renderItem={({ item }) => {
//                     const assignedMember = categoryAssignments[item.value];
//                     return (
//                       <View style={styles.catRow}>
//                         <TouchableOpacity style={{ flex: 1 }} onPress={() => handleCategorySelect(item.value)}>
//                           <Text style={[styles.catLabel, item.special && { color: '#E53935', fontWeight: 'bold' }]}>
//                             {item.label}
//                           </Text>
//                           {assignedMember && (
//                             <Text style={{ fontSize: 12, color: '#E53935', marginTop: 2, fontWeight: '600' }}>
//                               ✓ Already Assigned: {memberName(assignedMember)}
//                             </Text>
//                           )}
//                         </TouchableOpacity>

//                         {item.assignable && (
//                           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                             <TouchableOpacity 
//                               style={[styles.assignBtn, assignedMember && { backgroundColor: '#4CAF50' }]} 
//                               onPress={() => openAssignModal(item.value)}
//                             >
//                               <Text style={styles.assignBtnText}>
//                                 {assignedMember ? 'Assigned' : 'Assign'}
//                               </Text>
//                             </TouchableOpacity>
//                           </View>
//                         )}
//                       </View>
//                     );
//                   }}
//                 />
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setShowCategoryModal(false)}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
//                 </TouchableOpacity>
//               </>
//             ) : (
//               <>
//                 <Text style={[styles.modalTitle, { marginBottom: 10 }]}>Assign "{assigningCategory}" to:</Text>
//                 {loadingMembers ? (
//                   <ActivityIndicator size="large" color="#E53935" style={{ marginVertical: 20 }} />
//                 ) : members.length === 0 ? (
//                   <Text style={{ textAlign: 'center', color: '#777', marginVertical: 20 }}>Koi family member add nahi hai</Text>
//                 ) : (
//                   <FlatList
//                     data={members}
//                     keyExtractor={(item, index) => String(memberId(item) ?? index)}
//                     renderItem={({ item }) => {
//                       const isSelected = categoryAssignments[assigningCategory] && memberId(categoryAssignments[assigningCategory]) === memberId(item);
//                       return (
//                         <TouchableOpacity 
//                           style={[styles.memberRow, isSelected && { backgroundColor: '#FFF5F5' }]} 
//                           onPress={() => selectMemberForCategory(item)}
//                         >
//                           <Text style={[styles.memberName, isSelected && { color: '#E53935', fontWeight: 'bold' }]}>
//                             👤 {memberName(item)} {isSelected ? '(Current)' : ''}
//                           </Text>
//                         </TouchableOpacity>
//                       );
//                     }}
//                   />
//                 )}
//                 <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setModalView('categories')}>
//                   <Text style={{ color: '#fff', fontWeight: 'bold' }}>← Back</Text>
//                 </TouchableOpacity>
//               </>
//             )}
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
  
//   actionButtonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 15 },
//   actionBtnSecondary: { flex: 1, backgroundColor: '#607D8B', padding: 12, borderRadius: 12, alignItems: 'center', marginRight: 5, elevation: 2 },
//   actionBtnPrimary: { flex: 1, backgroundColor: '#FF9800', padding: 12, borderRadius: 12, alignItems: 'center', marginLeft: 5, elevation: 2 },
//   disabledBtn: { backgroundColor: '#e0e0e0', elevation: 0 },
//   actionBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
//   disabledBtnText: { color: '#9e9e9e' },

//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   datePickerInput: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
//   calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
//   dateNavBtn: { backgroundColor: '#E53935', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   confirmBtn: { backgroundColor: '#E53935', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
//   catRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   catLabel: { fontSize: 16, color: '#000' },
//   assignBtn: { backgroundColor: '#E53935', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
//   assignBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
//   memberRow: { paddingVertical: 14, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
//   memberName: { fontSize: 16, color: '#222' },
// });








import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Modal,
  FlatList,
  ActivityIndicator,
  Switch
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';

const CATEGORIES = [
  { label: '🛒 Grocery', value: 'Grocery', assignable: true },
  { label: '👶 Add Child', value: 'AddChild', assignable: false, special: true },
  { label: '💰 Zakat Asset', value: 'ZakatExpense', assignable: false, special: true },
  { label: '⚡ Electricity Bill', value: 'Electricity', assignable: true },
  { label: '🔥 Gas Bill', value: 'Gas', assignable: true },
  { label: '💧 Water Bill', value: 'Water', assignable: true },
  { label: '🏠 Rent', value: 'Rent', assignable: true },
  { label: '💊 Medical', value: 'Medical', assignable: true },
  { label: '⚙️ Others', value: 'Others', assignable: true },
];

export default function AddExpenseScreen({ navigation, route }) {
  const user = route.params?.user;
  const userId = user?.uid || user?.UID || user?.id || user?.UserId || route.params?.uid;

  const [category, setCategory] = useState('Grocery');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [isRecurring, setIsRecurring] = useState(false);

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCalendarModal, setShowCalendarModal] = useState(false);

  const [dueDate, setDueDate] = useState(new Date());
  const [dueDateText, setDueDateText] = useState('');
  const [showDueCalendarModal, setShowDueCalendarModal] = useState(false);

  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [modalView, setModalView] = useState('categories'); 
  const [members, setMembers] = useState([]);
  const [loadingMembers, setLoadingMembers] = useState(false);
  const [assigningCategory, setAssigningCategory] = useState(null);
  
  const [categoryAssignments, setCategoryAssignments] = useState({});
  const [hasAssignedExpenses, setHasAssignedExpenses] = useState(false);

  const API_BASE = "http://192.168.43.126:5007/api";

  useEffect(() => {
    fetchMembers();
  }, []);

  const checkAssignedExpenses = async () => {
    try {
      const response = await fetch(`${API_BASE}/Expense/assignedTo/${userId}`);
      if (response.ok) {
        const data = await response.json();
        setHasAssignedExpenses(Array.isArray(data) && data.length > 0);
      }
    } catch (e) {
      console.log("Check assigned error:", e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      checkAssignedExpenses();
    }, [userId])
  );

  const fetchMembers = async () => {
    try {
      setLoadingMembers(true);
      const res = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
      if (res.ok) {
        const data = await res.json();
        setMembers(Array.isArray(data) ? data : []);
      }
    } catch (e) {
      console.log("Fetch members error:", e);
    } finally {
      setLoadingMembers(false);
    }
  };

  const formatDate = (dateObj) => {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const memberName = (m) => m?.name || m?.Name || m?.childName || 'Member';
  
  const memberId = (m) => {
    if (!m) return null;
    return m.MemberUID || m.memberUID || m.UID || m.uid || m.MemberID || m.MemberId || m.memberID || m.memberId || m.ID || m.Id || m.id;
  };

  const openAssignModal = (catValue) => {
    setAssigningCategory(catValue);
    setModalView('members');
  };

  const selectMemberForCategory = (member) => {
    setCategoryAssignments(prev => ({
      ...prev,
      [assigningCategory]: member
    }));
    setCategory(assigningCategory);
    setModalView('categories');
    setShowCategoryModal(false);
  };

  const clearAssignment = (catValue, event) => {
    if (event) event.stopPropagation?.();
    setCategoryAssignments(prev => {
      const updated = { ...prev };
      delete updated[catValue];
      return updated;
    });
  };

  const handleCategorySelect = (itemValue) => {
    if (itemValue === 'AddChild') {
      setShowCategoryModal(false);
      navigation.navigate('AddChildScreen', { user });
      return;
    } else if (itemValue === 'ZakatExpense') {
      setShowCategoryModal(false);
      navigation.navigate('AddZakatAsset', { user });
      return;
    }
    setCategory(itemValue);
    setShowCategoryModal(false);
  };

  const handleSaveExpense = async () => {
    if (!amount.trim()) {
      Alert.alert("Error", "Please fill Amount");
      return;
    }

    const assignedMember = categoryAssignments[category];
    const assignedToId = assignedMember ? memberId(assignedMember) : null;
    const assignedToName = assignedMember ? memberName(assignedMember) : null;

    let finalDescription = description ? description.trim() : '';

    let actualDueDate = null;
    if (assignedToId) {
      actualDueDate = dueDateText.trim() ? dueDateText.trim() : formatDate(dueDate);
    }

    const expensePayload = {
      UID: parseInt(userId) || 1,
      Category: category,
      Amount: parseFloat(amount) || 0,
      Description: finalDescription,
      Date: formatDate(selectedDate),
      AssignedTo: assignedToName ? String(assignedToName) : null,      
      AssignedToUID: assignedToId ? parseInt(assignedToId) : null,
      DueDate: actualDueDate ? actualDueDate : null,
      IsRecurring: isRecurring ? 1 : 0
    };

    try {
      setSubmitting(true);
      const response = await fetch(`${API_BASE}/Expense`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expensePayload),
      });

      if (response.ok) {
        Alert.alert("Success", "Expense Saved & Assigned Successfully! ✅", [
          { text: "OK", onPress: () => navigation.goBack() }
        ]);
      } else {
        const errText = await response.text();
        Alert.alert("Error", `Failed to save expense: ${errText}`);
      }
    } catch (error) {
      Alert.alert("Network Error", "Could not connect to the server ❌");
    } finally {
      setSubmitting(false);
    }
  };

  const changeDateDays = (dateState, setDateFunc, days) => {
    const newDate = new Date(dateState);
    newDate.setDate(newDate.getDate() + days);
    setDateFunc(newDate);
  };

  const currentAssignedMember = categoryAssignments[category];

  return (
    <>
      <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
        <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.back}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Add Expense</Text>
          <Text style={{ color: '#fff', opacity: 0.8 }}>Logging as: {user?.name || user?.Name || 'User'}</Text>
        </LinearGradient>

        <View style={styles.actionButtonsRow}>
          <TouchableOpacity 
            style={styles.actionBtnSecondary} 
            onPress={() => navigation.navigate('RecurringExpensesList', { user })}
          >
            <Text style={styles.actionBtnText}>🔄 Recurring Expenses</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionBtnPrimary, !hasAssignedExpenses && styles.disabledBtn]} 
            disabled={!hasAssignedExpenses}
            onPress={() => navigation.navigate('AssignedExpensesList', { user })}
          >
            <Text style={[styles.actionBtnText, !hasAssignedExpenses && styles.disabledBtnText]}>
              📋 Assigned Expenses {hasAssignedExpenses ? "🔔" : ""}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Expense Category</Text>
          <TouchableOpacity
            style={styles.datePickerInput}
            activeOpacity={0.7}
            onPress={() => { setModalView('categories'); setShowCategoryModal(true); }}
          >
            <View>
              <Text style={styles.dateText}>
                {CATEGORIES.find(c => c.value === category)?.label || category}
              </Text>
              {currentAssignedMember && (
                <Text style={{ fontSize: 12, color: '#E53935', marginTop: 3, fontWeight: '600' }}>
                  👤 Assigned to: {memberName(currentAssignedMember)}
                </Text>
              )}
            </View>
            <Text>▼</Text>
          </TouchableOpacity>

          {currentAssignedMember && (
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, backgroundColor: '#FFF5F5', padding: 8, borderRadius: 8, borderWidth: 1, borderColor: '#ffcdcd' }}>
              <Text style={{ color: '#E53935', fontWeight: '600', fontSize: 13 }}>
                🔒 Locked to: {memberName(currentAssignedMember)}
              </Text>
              <TouchableOpacity onPress={(e) => clearAssignment(category, e)}>
                <Text style={{ color: '#E53935', fontSize: 12, fontWeight: 'bold' }}>Change ✕</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {currentAssignedMember && (
          <View style={[styles.card, { backgroundColor: '#FFFDE7', borderColor: '#FFEE58', borderWidth: 1 }]}>
            <Text style={[styles.label, { color: '#F57F17', fontWeight: 'bold' }]}>⏰ Bill / Expense Due Date (Optional)</Text>
            
            <TouchableOpacity
              style={[styles.datePickerInput, { marginBottom: 10 }]}
              activeOpacity={0.7}
              onPress={() => setShowDueCalendarModal(true)}
            >
              <Text style={styles.dateText}>{formatDate(dueDate)}</Text>
              <Text style={{ fontSize: 18 }}>📅</Text>
            </TouchableOpacity>

            <TextInput
              placeholder="Or type due date (e.g. 25th Oct / Next Monday)"
              placeholderTextColor="#999"
              value={dueDateText}
              onChangeText={setDueDateText}
              style={[styles.input, { backgroundColor: '#fff', fontSize: 14 }]}
            />
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.label}>Amount (Rs)</Text>
          <TextInput
            placeholder="e.g. 1500"
            placeholderTextColor="#888"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            style={styles.input}
          />
        </View>

        <View style={[styles.card, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={[styles.label, { marginBottom: 2, fontWeight: 'bold', color: '#333' }]}>Keep as Recurring (Auto-Pay)</Text>
            <Text style={{ fontSize: 11, color: '#777' }}>Yeh expense is month aur har aglay month automatically pay ho ga.</Text>
          </View>
          <Switch
            trackColor={{ false: "#d7d7d7", true: "#FFCDD2" }}
            thumbColor={isRecurring ? "#E53935" : "#f4f3f4"}
            onValueChange={(val) => setIsRecurring(val)}
            value={isRecurring}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            placeholder="Add notes..."
            placeholderTextColor="#888"
            value={description}
            onChangeText={setDescription}
            style={styles.input}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Date</Text>
          <TouchableOpacity
            style={styles.datePickerInput}
            activeOpacity={0.7}
            onPress={() => setShowCalendarModal(true)}
          >
            <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
            <Text style={{ fontSize: 18 }}>📅</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.button, submitting && { opacity: 0.7 }]}
          onPress={handleSaveExpense}
          disabled={submitting}
        >
          <Text style={styles.btnText}>
            {submitting ? "Saving..." : (isRecurring ? "Save Recurring Expense 🔄" : "Save Expense")}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={showCalendarModal} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.calendarCard}>
            <Text style={styles.modalTitle}>Select Date</Text>
            <View style={styles.dateSelectorRow}>
              <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(selectedDate, setSelectedDate, -1)}>
                <Text style={styles.navBtnText}>‹</Text>
              </TouchableOpacity>
              <View style={{ alignItems: 'center' }}>
                <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
              </View>
              <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(selectedDate, setSelectedDate, 1)}>
                <Text style={styles.navBtnText}>›</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowCalendarModal(false)}>
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={showDueCalendarModal} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.calendarCard}>
            <Text style={styles.modalTitle}>Select Due Date</Text>
            <View style={styles.dateSelectorRow}>
              <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(dueDate, setDueDate, -1)}>
                <Text style={styles.navBtnText}>‹</Text>
              </TouchableOpacity>
              <View style={{ alignItems: 'center' }}>
                <Text style={styles.selectedDateText}>{formatDate(dueDate)}</Text>
              </View>
              <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(dueDate, setDueDate, 1)}>
                <Text style={styles.navBtnText}>›</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={[styles.confirmBtn, { backgroundColor: '#F57F17' }]} onPress={() => setShowDueCalendarModal(false)}>
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal 
        visible={showCategoryModal} 
        transparent 
        animationType="fade"
        onRequestClose={() => {
          if (modalView === 'members') setModalView('categories');
          else setShowCategoryModal(false);
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.calendarCard, { maxHeight: '80%' }]}>
            {modalView === 'categories' ? (
              <>
                <Text style={styles.modalTitle}>Select Category</Text>
                <FlatList
                  data={CATEGORIES}
                  keyExtractor={(item) => item.value}
                  renderItem={({ item }) => {
                    const assignedMember = categoryAssignments[item.value];
                    return (
                      <View style={styles.catRow}>
                        <TouchableOpacity style={{ flex: 1 }} onPress={() => handleCategorySelect(item.value)}>
                          <Text style={[styles.catLabel, item.special && { color: '#E53935', fontWeight: 'bold' }]}>
                            {item.label}
                          </Text>
                          {assignedMember && (
                            <Text style={{ fontSize: 12, color: '#E53935', marginTop: 2, fontWeight: '600' }}>
                              ✓ Already Assigned: {memberName(assignedMember)}
                            </Text>
                          )}
                        </TouchableOpacity>

                        {item.assignable && (
                          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <TouchableOpacity 
                              style={[styles.assignBtn, assignedMember && { backgroundColor: '#4CAF50' }]} 
                              onPress={() => openAssignModal(item.value)}
                            >
                              <Text style={styles.assignBtnText}>
                                {assignedMember ? 'Assigned' : 'Assign'}
                              </Text>
                            </TouchableOpacity>
                          </View>
                        )}
                      </View>
                    );
                  }}
                />
                <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setShowCategoryModal(false)}>
                  <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text style={[styles.modalTitle, { marginBottom: 10 }]}>Assign "{assigningCategory}" to:</Text>
                {loadingMembers ? (
                  <ActivityIndicator size="large" color="#E53935" style={{ marginVertical: 20 }} />
                ) : members.length === 0 ? (
                  <Text style={{ textAlign: 'center', color: '#777', marginVertical: 20 }}>Koi family member add nahi hai</Text>
                ) : (
                  <FlatList
                    data={members}
                    keyExtractor={(item, index) => String(memberId(item) ?? index)}
                    renderItem={({ item }) => {
                      const isSelected = categoryAssignments[assigningCategory] && memberId(categoryAssignments[assigningCategory]) === memberId(item);
                      return (
                        <TouchableOpacity 
                          style={[styles.memberRow, isSelected && { backgroundColor: '#FFF5F5' }]} 
                          onPress={() => selectMemberForCategory(item)}
                        >
                          <Text style={[styles.memberName, isSelected && { color: '#E53935', fontWeight: 'bold' }]}>
                            👤 {memberName(item)} {isSelected ? '(Current)' : ''}
                          </Text>
                        </TouchableOpacity>
                      );
                    }}
                  />
                )}
                <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setModalView('categories')}>
                  <Text style={{ color: '#fff', fontWeight: 'bold' }}>← Back</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  back: { color: '#fff', fontSize: 16 },
  title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
  
  actionButtonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 15 },
  actionBtnSecondary: { flex: 1, backgroundColor: '#607D8B', padding: 12, borderRadius: 12, alignItems: 'center', marginRight: 5, elevation: 2 },
  actionBtnPrimary: { flex: 1, backgroundColor: '#FF9800', padding: 12, borderRadius: 12, alignItems: 'center', marginLeft: 5, elevation: 2 },
  disabledBtn: { backgroundColor: '#e0e0e0', elevation: 0 },
  actionBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  disabledBtnText: { color: '#9e9e9e' },

  card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
  label: { fontSize: 14, color: '#666', marginBottom: 8 },
  input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
  button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  datePickerInput: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
  dateNavBtn: { backgroundColor: '#E53935', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
  confirmBtn: { backgroundColor: '#E53935', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  catRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
  catLabel: { fontSize: 16, color: '#000' },
  assignBtn: { backgroundColor: '#E53935', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
  assignBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  memberRow: { paddingVertical: 14, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#eee', width: '100%' },
  memberName: { fontSize: 16, color: '#222' },
});