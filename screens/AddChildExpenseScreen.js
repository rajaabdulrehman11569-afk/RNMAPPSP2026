// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Switch,
//   Alert,
//   Modal
// } from 'react-native';

// export default function AddChildExpensesScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || 15;
//   const child = route.params?.child;
//   const childId = child?.cid || child?.CID || child?.id || 1;

//   const [schoolFee, setSchoolFee] = useState('');
//   const [vanFee, setVanFee] = useState('');
//   const [academyFee, setAcademyFee] = useState('');
//   const [stationaryFee, setStationaryFee] = useState('');
  
//   // Date States & Modals (Waisa hi custom modal calendar jaisa AddIncome mein hai)
//   const [startDateObj, setStartDateObj] = useState(new Date());
//   const [showStartModal, setShowStartModal] = useState(false);

//   const [repeatDateObj, setRepeatDateObj] = useState(new Date());
//   const [showRepeatModal, setShowRepeatModal] = useState(false);

//   const [isRecurring, setIsRecurring] = useState(true);
//   const [frequency, setFrequency] = useState('Monthly');

//   const API_BASE = "http://192.168.43.126:5007/api";

//   // Date Format Helper (YYYY-MM-DD taake AddIncome screen jaisa exact match ho)
//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const changeStartDateDays = (days) => {
//     const newDate = new Date(startDateObj);
//     newDate.setDate(newDate.getDate() + days);
//     setStartDateObj(newDate);
//   };

//   const changeRepeatDateDays = (days) => {
//     const newDate = new Date(repeatDateObj);
//     newDate.setDate(newDate.getDate() + days);
//     setRepeatDateObj(newDate);
//   };

//   const handleSaveExpense = async () => {
//     const sFee = parseFloat(schoolFee) || 0;
//     const vFee = parseFloat(vanFee) || 0;
//     const aFee = parseFloat(academyFee) || 0;
//     const stFee = parseFloat(stationaryFee) || 0;

//     if (sFee === 0 && vFee === 0 && aFee === 0 && stFee === 0) {
//       Alert.alert('Error', 'Please enter at least one fee amount');
//       return;
//     }

//     const totalAmount = sFee + vFee + aFee + stFee;

//     const expensePayload = {
//       CID: childId,
//       UID: userId,
//       SchoolFee: sFee,
//       VanFee: vFee,
//       AcademyFee: aFee,
//       StationaryFee: stFee,
//       TotalAmount: totalAmount,
//       StartDate: formatDate(startDateObj),
//       RepeatUntil: formatDate(repeatDateObj),
//       IsRecurring: isRecurring,
//       Frequency: frequency,
//       SavedAt: new Date().toLocaleDateString()
//     };

//     try {
//       const response = await fetch(`${API_BASE}/Child/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload)
//       });

//       if (response.ok) {
//         Alert.alert('Success', 'Child Expense Saved Successfully! ✅', [
//           {
//             text: 'OK',
//             onPress: () => {
//               navigation.navigate('ChildrenExpenseListScreen', { 
//                 user, 
//                 userId, 
//                 child 
//               });
//             }
//           }
//         ]);
//       } else {
//         Alert.alert('Error', 'Failed to save expense to server');
//       }
//     } catch (error) {
//       console.log("Save Expense Error:", error);
//       Alert.alert('Error', 'API not reachable ❌');
//     }
//   };

//   const handleViewAllList = () => {
//     navigation.navigate('ChildrenExpenseListScreen', { 
//       user, 
//       userId, 
//       child 
//     });
//   };

//   return (
//     <View style={styles.container}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.backText}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Add Child Expenses</Text>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {/* CHILD'S NAME DISPLAY */}
//         <Text style={styles.label}>Child's Name</Text>
//         <View style={styles.dropdownButton}>
//           <Text style={styles.dropdownText}>{child?.name || child?.Name || 'Child'}</Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </View>

//         <Text style={styles.sectionHeader}>Expense Details</Text>

//         <View style={styles.rowContainer}>
//           <View style={styles.halfInputContainer}>
//             <Text style={styles.inputSubLabel}>School Fee (Amount)</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="Enter amount"
//               placeholderTextColor="#888"
//               keyboardType="numeric"
//               value={schoolFee}
//               onChangeText={setSchoolFee}
//             />
//           </View>

//           <View style={styles.halfInputContainer}>
//             <Text style={styles.inputSubLabel}>Van Fee (Amount)</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="Enter amount"
//               placeholderTextColor="#888"
//               keyboardType="numeric"
//               value={vanFee}
//               onChangeText={setVanFee}
//             />
//           </View>
//         </View>

//         <View style={styles.rowContainer}>
//           <View style={styles.halfInputContainer}>
//             <Text style={styles.inputSubLabel}>Academy Fee (Amount)</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="Enter amount"
//               placeholderTextColor="#888"
//               keyboardType="numeric"
//               value={academyFee}
//               onChangeText={setAcademyFee}
//             />
//           </View>

//           <View style={styles.halfInputContainer}>
//             <Text style={styles.inputSubLabel}>Stationary & Books Fee</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="Enter amount"
//               placeholderTextColor="#888"
//               keyboardType="numeric"
//               value={stationaryFee}
//               onChangeText={setStationaryFee}
//             />
//           </View>
//         </View>

//         {/* START DATE (CLICKABLE CALENDAR MODAL FIELD) */}
//         <Text style={styles.inputSubLabel}>Start Date</Text>
//         <TouchableOpacity 
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowStartModal(true)}
//         >
//           <Text style={styles.dateText}>{formatDate(startDateObj)}</Text>
//           <Text style={{ fontSize: 18 }}>📅</Text>
//         </TouchableOpacity>

//         <Text style={styles.sectionHeader}>Recurring Settings</Text>

//         {/* RECURRING SWITCH */}
//         <View style={styles.switchRow}>
//           <Text style={styles.switchLabel}>Recurring Expense</Text>
//           <Switch
//             trackColor={{ false: "#767577", true: "#4A7C59" }}
//             thumbColor={isRecurring ? "#fff" : "#f4f3f4"}
//             onValueChange={setIsRecurring}
//             value={isRecurring}
//           />
//         </View>

//         {/* FREQUENCY */}
//         <Text style={styles.inputSubLabel}>Frequency</Text>
//         <TouchableOpacity 
//           style={styles.dropdownButton}
//           onPress={() => {
//             setFrequency(frequency === 'Monthly' ? 'Yearly' : 'Monthly');
//           }}
//         >
//           <Text style={styles.dropdownText}>{frequency}</Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </TouchableOpacity>

//         {/* REPEAT UNTIL (CLICKABLE CALENDAR MODAL FIELD) */}
//         <Text style={styles.inputSubLabel}>Repeat Until</Text>
//         <TouchableOpacity 
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowRepeatModal(true)}
//         >
//           <Text style={styles.dateText}>{formatDate(repeatDateObj)}</Text>
//           <Text style={{ fontSize: 18 }}>📅</Text>
//         </TouchableOpacity>

//         {/* SAVE BUTTON */}
//         <TouchableOpacity style={styles.saveButton} onPress={handleSaveExpense}>
//           <Text style={styles.saveButtonText}>Save & View List</Text>
//         </TouchableOpacity>

//         {/* VIEW ALL LIST BUTTON */}
//         <TouchableOpacity style={styles.viewListButton} onPress={handleViewAllList}>
//           <Text style={styles.viewListButtonText}>View All List</Text>
//         </TouchableOpacity>

//         <View style={{ height: 40 }} />
//       </ScrollView>

//       {/* --- START DATE SELECTION MODAL --- */}
//       <Modal
//         visible={showStartModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowStartModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Start Date</Text>
            
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeStartDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
              
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(startDateObj)}</Text>
//                 <Text style={{ color: '#777', fontSize: 12 }}>
//                   {startDateObj.toLocaleDateString('en-US', { weekday: 'long' })}
//                 </Text>
//               </View>

//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeStartDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.quickDateRow}>
//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => setStartDateObj(new Date())}
//               >
//                 <Text style={styles.quickDateChipText}>Today</Text>
//               </TouchableOpacity>

//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => {
//                   const nextMonth = new Date();
//                   nextMonth.setMonth(nextMonth.getMonth() + 1);
//                   setStartDateObj(nextMonth);
//                 }}
//               >
//                 <Text style={styles.quickDateChipText}>Next Month</Text>
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity 
//               style={styles.confirmBtn}
//               onPress={() => setShowStartModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* --- REPEAT UNTIL SELECTION MODAL --- */}
//       <Modal
//         visible={showRepeatModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowRepeatModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Repeat Until</Text>
            
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeRepeatDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
              
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(repeatDateObj)}</Text>
//                 <Text style={{ color: '#777', fontSize: 12 }}>
//                   {repeatDateObj.toLocaleDateString('en-US', { weekday: 'long' })}
//                 </Text>
//               </View>

//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeRepeatDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.quickDateRow}>
//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => {
//                   const nextYear = new Date();
//                   nextYear.setFullYear(nextYear.getFullYear() + 1);
//                   setRepeatDateObj(nextYear);
//                 }}
//               >
//                 <Text style={styles.quickDateChipText}>1 Year Later</Text>
//               </TouchableOpacity>

//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => {
//                   const sixMonths = new Date();
//                   sixMonths.setMonth(sixMonths.getMonth() + 6);
//                   setRepeatDateObj(sixMonths);
//                 }}
//               >
//                 <Text style={styles.quickDateChipText}>6 Months Later</Text>
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity 
//               style={styles.confirmBtn}
//               onPress={() => setShowRepeatModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F8F9FA' },
//   header: { backgroundColor: '#4A7C59', paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
//   backText: { color: '#FFF', fontSize: 16, marginBottom: 10 },
//   headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
//   scrollContainer: { padding: 20 },
//   label: { fontSize: 14, color: '#333', marginBottom: 5 },
//   sectionHeader: { fontSize: 18, fontWeight: 'bold', color: '#000', marginTop: 15, marginBottom: 10 },
//   rowContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
//   halfInputContainer: { width: '48%' },
//   inputSubLabel: { fontSize: 12, color: '#555', marginBottom: 4, marginTop: 5 },
//   input: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, fontSize: 14, color: '#000' },
//   dropdownButton: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
//   dropdownText: { fontSize: 14, color: '#333' },
//   dropdownArrow: { fontSize: 14, color: '#555' },
//   switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, marginBottom: 10 },
//   switchLabel: { fontSize: 14, color: '#333' },
//   saveButton: { backgroundColor: '#4A7C59', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 10, elevation: 2 },
//   saveButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
//   viewListButton: { backgroundColor: '#E2E8F0', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 15, elevation: 1 },
//   viewListButtonText: { color: '#333', fontSize: 16, fontWeight: 'bold' },

//   // Date Field Styles matching AddIncome
//   datePickerInput: {
//     backgroundColor: '#FFF',
//     paddingHorizontal: 12,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#DDD',
//     height: 45,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 10
//   },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 14 },

//   // Modal Styles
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
//     backgroundColor: '#4A7C59',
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
//     backgroundColor: '#E8F5E9',
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     borderRadius: 20,
//     marginHorizontal: 5,
//     borderWidth: 1,
//     borderColor: '#C8E6C9',
//   },
//   quickDateChipText: { color: '#2E7D32', fontSize: 12, fontWeight: '600' },
//   confirmBtn: {
//     backgroundColor: '#4A7C59',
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
//   TextInput,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Switch,
//   Alert,
//   Modal
// } from 'react-native';

// export default function AddChildExpensesScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || 15;
//   const child = route.params?.child;
//   const childId = child?.cid || child?.CID || child?.id || 1;

//   // Categories list for Dropdown
//   const expenseCategories = [
//     'School Fee',
//     'Van / Transport Fee',
//     'Academy Fee',
//     'Stationary & Books',
//     //'School Uniform',
//   //  'Canteen / Pocket Money',
//   //  'Tuition Fee',
//     //'Extra-curricular Activities',
//     //'Other Expense'
//   ];

//   const [selectedCategory, setSelectedCategory] = useState('School Fee');
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [amount, setAmount] = useState('');
  
//   // Pay Date States & Modals (Formerly Start Date)
//   const [payDateObj, setPayDateObj] = useState(new Date());
//   const [showPayModal, setShowPayModal] = useState(false);

//   const [repeatDateObj, setRepeatDateObj] = useState(new Date());
//   const [showRepeatModal, setShowRepeatModal] = useState(false);

//   const [isRecurring, setIsRecurring] = useState(true);
//   const [frequency, setFrequency] = useState('Monthly');

//   const API_BASE = "http://192.168.43.126:5007/api";

//   // Date Format Helper (YYYY-MM-DD)
//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const changePayDateDays = (days) => {
//     const newDate = new Date(payDateObj);
//     newDate.setDate(newDate.getDate() + days);
//     setPayDateObj(newDate);
//   };

//   const changeRepeatDateDays = (days) => {
//     const newDate = new Date(repeatDateObj);
//     newDate.setDate(newDate.getDate() + days);
//     setRepeatDateObj(newDate);
//   };

//   const handleSaveExpense = async () => {
//     const expenseAmount = parseFloat(amount) || 0;

//     if (expenseAmount <= 0) {
//       Alert.alert('Error', 'Please enter a valid expense amount');
//       return;
//     }

//     // Mapping specific category values for backend payload compatibility
//     const sFee = selectedCategory === 'School Fee' ? expenseAmount : 0;
//     const vFee = selectedCategory === 'Van / Transport Fee' ? expenseAmount : 0;
//     const aFee = selectedCategory === 'Academy Fee' || selectedCategory === 'Tuition Fee' ? expenseAmount : 0;
//     const stFee = selectedCategory === 'Stationary & Books' ? expenseAmount : 0;

//     const expensePayload = {
//       CID: childId,
//       UID: userId,
//       Category: selectedCategory, // Added Category field
//       SchoolFee: sFee,
//       VanFee: vFee,
//       AcademyFee: aFee,
//       StationaryFee: stFee,
//       TotalAmount: expenseAmount,
//       PayDate: formatDate(payDateObj), // Updated field from StartDate to PayDate
//       RepeatUntil: formatDate(repeatDateObj),
//       IsRecurring: isRecurring,
//       Frequency: frequency,
//       SavedAt: new Date().toLocaleDateString()
//     };

//     try {
//       const response = await fetch(`${API_BASE}/Child/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload)
//       });

//       if (response.ok) {
//         Alert.alert('Success', 'Child Expense Saved Successfully! ✅', [
//           {
//             text: 'OK',
//             onPress: () => {
//               navigation.navigate('ChildrenExpenseListScreen', { 
//                 user, 
//                 userId, 
//                 child 
//               });
//             }
//           }
//         ]);
//       } else {
//         Alert.alert('Error', 'Failed to save expense to server');
//       }
//     } catch (error) {
//       console.log("Save Expense Error:", error);
//       Alert.alert('Error', 'API not reachable ❌');
//     }
//   };

//   const handleViewAllList = () => {
//     navigation.navigate('ChildrenExpenseListScreen', { 
//       user, 
//       userId, 
//       child 
//     });
//   };

//   return (
//     <View style={styles.container}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.backText}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Add Child Expenses</Text>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {/* CHILD'S NAME DISPLAY */}
//         <Text style={styles.label}>Child's Name</Text>
//         <View style={styles.dropdownButton}>
//           <Text style={styles.dropdownText}>{child?.name || child?.Name || 'Child'}</Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </View>

//         <Text style={styles.sectionHeader}>Expense Details</Text>

//         {/* EXPENSE CATEGORY DROPDOWN */}
//         <Text style={styles.inputSubLabel}>Expense Category</Text>
//         <TouchableOpacity 
//           style={styles.dropdownButton}
//           onPress={() => setShowCategoryModal(true)}
//         >
//           <Text style={styles.dropdownText}>{selectedCategory}</Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </TouchableOpacity>

//         {/* AMOUNT INPUT */}
//         <Text style={styles.inputSubLabel}>Amount (PKR)</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Enter amount"
//           placeholderTextColor="#888"
//           keyboardType="numeric"
//           value={amount}
//           onChangeText={setAmount}
//         />

//         {/* PAY DATE (CLICKABLE CALENDAR MODAL FIELD) */}
//         <Text style={styles.inputSubLabel}>Pay Date</Text>
//         <TouchableOpacity 
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowPayModal(true)}
//         >
//           <Text style={styles.dateText}>{formatDate(payDateObj)}</Text>
//           <Text style={{ fontSize: 18 }}>📅</Text>
//         </TouchableOpacity>

//         <Text style={styles.sectionHeader}>Recurring Settings</Text>

//         {/* RECURRING SWITCH */}
//         <View style={styles.switchRow}>
//           <Text style={styles.switchLabel}>Recurring Expense</Text>
//           <Switch
//             trackColor={{ false: "#767577", true: "#4A7C59" }}
//             thumbColor={isRecurring ? "#fff" : "#f4f3f4"}
//             onValueChange={setIsRecurring}
//             value={isRecurring}
//           />
//         </View>

//         {/* FREQUENCY */}
//         <Text style={styles.inputSubLabel}>Frequency</Text>
//         <TouchableOpacity 
//           style={styles.dropdownButton}
//           onPress={() => {
//             setFrequency(frequency === 'Monthly' ? 'Yearly' : 'Monthly');
//           }}
//         >
//           <Text style={styles.dropdownText}>{frequency}</Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </TouchableOpacity>

//         {/* REPEAT UNTIL (CLICKABLE CALENDAR MODAL FIELD) */}
//         <Text style={styles.inputSubLabel}>Repeat Until</Text>
//         <TouchableOpacity 
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowRepeatModal(true)}
//         >
//           <Text style={styles.dateText}>{formatDate(repeatDateObj)}</Text>
//           <Text style={{ fontSize: 18 }}>📅</Text>
//         </TouchableOpacity>

//         {/* SAVE BUTTON */}
//         <TouchableOpacity style={styles.saveButton} onPress={handleSaveExpense}>
//           <Text style={styles.saveButtonText}>Save & View List</Text>
//         </TouchableOpacity>

//         {/* VIEW ALL LIST BUTTON */}
//         <TouchableOpacity style={styles.viewListButton} onPress={handleViewAllList}>
//           <Text style={styles.viewListButtonText}>View All List</Text>
//         </TouchableOpacity>

//         <View style={{ height: 40 }} />
//       </ScrollView>

//       {/* --- CATEGORY SELECTION MODAL --- */}
//       <Modal
//         visible={showCategoryModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowCategoryModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '60%' }]}>
//             <Text style={styles.modalTitle}>Select Category</Text>
//             <ScrollView style={{ width: '100%' }}>
//               {expenseCategories.map((cat, index) => (
//                 <TouchableOpacity
//                   key={index}
//                   style={styles.categoryOptionItem}
//                   onPress={() => {
//                     setSelectedCategory(cat);
//                     setShowCategoryModal(false);
//                   }}
//                 >
//                   <Text style={[styles.categoryOptionText, selectedCategory === cat && { fontWeight: 'bold', color: '#4A7C59' }]}>
//                     {cat}
//                   </Text>
//                 </TouchableOpacity>
//               ))}
//             </ScrollView>
//             <TouchableOpacity 
//               style={[styles.confirmBtn, { marginTop: 15 }]}
//               onPress={() => setShowCategoryModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 14 }}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* --- PAY DATE SELECTION MODAL --- */}
//       <Modal
//         visible={showPayModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowPayModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Pay Date</Text>
            
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changePayDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
              
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(payDateObj)}</Text>
//                 <Text style={{ color: '#777', fontSize: 12 }}>
//                   {payDateObj.toLocaleDateString('en-US', { weekday: 'long' })}
//                 </Text>
//               </View>

//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changePayDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.quickDateRow}>
//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => setPayDateObj(new Date())}
//               >
//                 <Text style={styles.quickDateChipText}>Today</Text>
//               </TouchableOpacity>

//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => {
//                   const nextMonth = new Date();
//                   nextMonth.setMonth(nextMonth.getMonth() + 1);
//                   setPayDateObj(nextMonth);
//                 }}
//               >
//                 <Text style={styles.quickDateChipText}>Next Month</Text>
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity 
//               style={styles.confirmBtn}
//               onPress={() => setShowPayModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* --- REPEAT UNTIL SELECTION MODAL --- */}
//       <Modal
//         visible={showRepeatModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowRepeatModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Repeat Until</Text>
            
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeRepeatDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
              
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(repeatDateObj)}</Text>
//                 <Text style={{ color: '#777', fontSize: 12 }}>
//                   {repeatDateObj.toLocaleDateString('en-US', { weekday: 'long' })}
//                 </Text>
//               </View>

//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeRepeatDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.quickDateRow}>
//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => {
//                   const nextYear = new Date();
//                   nextYear.setFullYear(nextYear.getFullYear() + 1);
//                   setRepeatDateObj(nextYear);
//                 }}
//               >
//                 <Text style={styles.quickDateChipText}>1 Year Later</Text>
//               </TouchableOpacity>

//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => {
//                   const sixMonths = new Date();
//                   sixMonths.setMonth(sixMonths.getMonth() + 6);
//                   setRepeatDateObj(sixMonths);
//                 }}
//               >
//                 <Text style={styles.quickDateChipText}>6 Months Later</Text>
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity 
//               style={styles.confirmBtn}
//               onPress={() => setShowRepeatModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F8F9FA' },
//   header: { backgroundColor: '#4A7C59', paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
//   backText: { color: '#FFF', fontSize: 16, marginBottom: 10 },
//   headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
//   scrollContainer: { padding: 20 },
//   label: { fontSize: 14, color: '#333', marginBottom: 5 },
//   sectionHeader: { fontSize: 18, fontWeight: 'bold', color: '#000', marginTop: 15, marginBottom: 10 },
//   inputSubLabel: { fontSize: 12, color: '#555', marginBottom: 4, marginTop: 5 },
//   input: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, fontSize: 14, color: '#000', marginBottom: 10 },
//   dropdownButton: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
//   dropdownText: { fontSize: 14, color: '#333' },
//   dropdownArrow: { fontSize: 14, color: '#555' },
//   switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, marginBottom: 10 },
//   switchLabel: { fontSize: 14, color: '#333' },
//   saveButton: { backgroundColor: '#4A7C59', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 10, elevation: 2 },
//   saveButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
//   viewListButton: { backgroundColor: '#E2E8F0', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 15, elevation: 1 },
//   viewListButtonText: { color: '#333', fontSize: 16, fontWeight: 'bold' },

//   // Category Option Styling in Modal
//   categoryOptionItem: {
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#F0F0F0',
//     width: '100%',
//     alignItems: 'center',
//   },
//   categoryOptionText: {
//     fontSize: 15,
//     color: '#333',
//   },

//   // Date Field Styles matching AddIncome
//   datePickerInput: {
//     backgroundColor: '#FFF',
//     paddingHorizontal: 12,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#DDD',
//     height: 45,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 10
//   },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 14 },

//   // Modal Styles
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
//     backgroundColor: '#4A7C59',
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
//     backgroundColor: '#E8F5E9',
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     borderRadius: 20,
//     marginHorizontal: 5,
//     borderWidth: 1,
//     borderColor: '#C8E6C9',
//   },
//   quickDateChipText: { color: '#2E7D32', fontSize: 12, fontWeight: '600' },
//   confirmBtn: {
//     backgroundColor: '#4A7C59',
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
//   TextInput,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Switch,
//   Alert,
//   Modal
// } from 'react-native';

// export default function AddChildExpensesScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || 15;
//   const child = route.params?.child;
//   const childId = child?.cid || child?.CID || child?.id || 1;

//   // Categories list for Dropdown
//   const expenseCategories = [
//     'School Fee',
//     'Van / Transport Fee',
//     'Academy Fee',
//     'Stationary & Books',
//     'Tuition Fee',
//     'Other Expense'
//   ];

//   const [selectedCategory, setSelectedCategory] = useState('School Fee');
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [amount, setAmount] = useState('');
  
//   // Pay Date States & Modal
//   const [payDateObj, setPayDateObj] = useState(new Date());
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Recurring Auto-Pay State
//   const [isRecurring, setIsRecurring] = useState(true);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   // Date Format Helper
//   const formatDate = (dateObj) => {
//     const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
//     if (isNaN(d.getTime())) return '';
//     const year = d.getFullYear();
//     const month = String(d.getMonth() + 1).padStart(2, '0');
//     const day = String(d.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const changePayDateDays = (days) => {
//     const newDate = new Date(payDateObj);
//     newDate.setDate(newDate.getDate() + days);
//     setPayDateObj(newDate);
//   };

//   const handleSaveExpense = async () => {
//     const expenseAmount = parseFloat(amount) || 0;

//     if (expenseAmount <= 0) {
//       Alert.alert('Error', 'Please enter a valid expense amount');
//       return;
//     }

//     const sFee = selectedCategory === 'School Fee' ? expenseAmount : 0;
//     const vFee = selectedCategory === 'Van / Transport Fee' ? expenseAmount : 0;
//     const aFee = selectedCategory === 'Academy Fee' || selectedCategory === 'Tuition Fee' ? expenseAmount : 0;
//     const stFee = selectedCategory === 'Stationary & Books' ? expenseAmount : 0;

//     let finalDescription = `Category: ${selectedCategory}`;
//     if (isRecurring) {
//       finalDescription += ` [Recurring - Auto Pay Monthly on this date]`;
//     }

//     // Backend validation ko satisfy karne ke liye Frequency aur RepeatUntil ko default values ke sath bhej rahe hain
//     const expensePayload = {
//       CID: Number(childId),
//       UID: Number(userId),
//       Category: selectedCategory,
//       SchoolFee: sFee,
//       VanFee: vFee,
//       AcademyFee: aFee,
//       StationaryFee: stFee,
//       TotalAmount: expenseAmount,
//       PayDate: formatDate(payDateObj),
//       IsRecurring: isRecurring,
//       Description: finalDescription,
//       SavedAt: new Date().toLocaleDateString()
//     };

//     console.log("Sending Payload:", JSON.stringify(expensePayload));

//     try {
//       const response = await fetch(`${API_BASE}/Child/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload)
//       });

//       if (response.ok) {
//         Alert.alert('Success', 'Child Expense Saved Successfully! ✅', [
//           {
//             text: 'OK',
//             onPress: () => {
//               navigation.navigate('ChildrenExpenseListScreen', { 
//                 user, 
//                 userId, 
//                 child 
//               });
//             }
//           }
//         ]);
//       } else {
//         const errorText = await response.text();
//         console.log("Server Error Response:", errorText);
//         Alert.alert('Server Error', `Failed to save: ${errorText || response.statusText}`);
//       }
//     } catch (error) {
//       console.log("Network Save Error:", error);
//       Alert.alert('Network Error', 'API not reachable ❌ Check connection / IP');
//     }
//   };

//   const handleViewAllList = () => {
//     navigation.navigate('ChildrenExpenseListScreen', { 
//       user, 
//       userId, 
//       child 
//     });
//   };

//   return (
//     <View style={styles.container}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.backText}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Add Child Expenses</Text>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {/* CHILD'S NAME DISPLAY */}
//         <Text style={styles.label}>Child's Name</Text>
//         <View style={styles.dropdownButton}>
//           <Text style={styles.dropdownText}>{child?.name || child?.Name || 'Child'}</Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </View>

//         <Text style={styles.sectionHeader}>Expense Details</Text>

//         {/* EXPENSE CATEGORY DROPDOWN */}
//         <Text style={styles.inputSubLabel}>Expense Category</Text>
//         <TouchableOpacity 
//           style={styles.dropdownButton}
//           onPress={() => setShowCategoryModal(true)}
//         >
//           <Text style={styles.dropdownText}>{selectedCategory}</Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </TouchableOpacity>

//         {/* AMOUNT INPUT */}
//         <Text style={styles.inputSubLabel}>Amount (PKR)</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Enter amount"
//           placeholderTextColor="#888"
//           keyboardType="numeric"
//           value={amount}
//           onChangeText={setAmount}
//         />

//         {/* PAY DATE */}
//         <Text style={styles.inputSubLabel}>Pay Date (Monthly Auto-Pay trigger date)</Text>
//         <TouchableOpacity 
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowPayModal(true)}
//         >
//           <Text style={styles.dateText}>{formatDate(payDateObj)}</Text>
//           <Text style={{ fontSize: 18 }}>📅</Text>
//         </TouchableOpacity>

//         <Text style={styles.sectionHeader}>Recurring Settings</Text>

//         {/* RECURRING SWITCH */}
//         <View style={[styles.cardSwitch, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
//           <View style={{ flex: 1, marginRight: 10 }}>
//             <Text style={[styles.switchLabelBold, { marginBottom: 2 }]}>Keep as Recurring (Auto-Pay)</Text>
//             <Text style={{ fontSize: 11, color: '#777' }}>Is date par har aglay month automatically pay ho ga.</Text>
//           </View>
//           <Switch
//             trackColor={{ false: "#d7d7d7", true: "#C8E6C9" }}
//             thumbColor={isRecurring ? "#4A7C59" : "#f4f3f4"}
//             onValueChange={setIsRecurring}
//             value={isRecurring}
//           />
//         </View>

//         {/* SAVE BUTTON */}
//         <TouchableOpacity style={styles.saveButton} onPress={handleSaveExpense}>
//           <Text style={styles.saveButtonText}>
//             {isRecurring ? "Save Recurring Expense 🔄" : "Save Expense"}
//           </Text>
//         </TouchableOpacity>

//         {/* VIEW ALL LIST BUTTON */}
//         <TouchableOpacity style={styles.viewListButton} onPress={handleViewAllList}>
//           <Text style={styles.viewListButtonText}>View All List</Text>
//         </TouchableOpacity>

//         <View style={{ height: 40 }} />
//       </ScrollView>

//       {/* --- CATEGORY SELECTION MODAL --- */}
//       <Modal
//         visible={showCategoryModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowCategoryModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '60%' }]}>
//             <Text style={styles.modalTitle}>Select Category</Text>
//             <ScrollView style={{ width: '100%' }}>
//               {expenseCategories.map((cat, index) => (
//                 <TouchableOpacity
//                   key={index}
//                   style={styles.categoryOptionItem}
//                   onPress={() => {
//                     setSelectedCategory(cat);
//                     setShowCategoryModal(false);
//                   }}
//                 >
//                   <Text style={[styles.categoryOptionText, selectedCategory === cat && { fontWeight: 'bold', color: '#4A7C59' }]}>
//                     {cat}
//                   </Text>
//                 </TouchableOpacity>
//               ))}
//             </ScrollView>
//             <TouchableOpacity 
//               style={[styles.confirmBtn, { marginTop: 15 }]}
//               onPress={() => setShowCategoryModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 14 }}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* --- PAY DATE SELECTION MODAL --- */}
//       <Modal
//         visible={showPayModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowPayModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Pay Date</Text>
            
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changePayDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
              
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(payDateObj)}</Text>
//                 <Text style={{ color: '#777', fontSize: 12 }}>
//                   {payDateObj instanceof Date && !isNaN(payDateObj.getTime()) ? payDateObj.toLocaleDateString('en-US', { weekday: 'long' }) : ''}
//                 </Text>
//               </View>

//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changePayDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.quickDateRow}>
//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => setPayDateObj(new Date())}
//               >
//                 <Text style={styles.quickDateChipText}>Today</Text>
//               </TouchableOpacity>

//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => {
//                   const nextMonth = new Date();
//                   nextMonth.setMonth(nextMonth.getMonth() + 1);
//                   setPayDateObj(nextMonth);
//                 }}
//               >
//                 <Text style={styles.quickDateChipText}>Next Month</Text>
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity 
//               style={styles.confirmBtn}
//               onPress={() => setShowPayModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F8F9FA' },
//   header: { backgroundColor: '#4A7C59', paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
//   backText: { color: '#FFF', fontSize: 16, marginBottom: 10 },
//   headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
//   scrollContainer: { padding: 20 },
//   label: { fontSize: 14, color: '#333', marginBottom: 5 },
//   sectionHeader: { fontSize: 18, fontWeight: 'bold', color: '#000', marginTop: 15, marginBottom: 10 },
//   inputSubLabel: { fontSize: 12, color: '#555', marginBottom: 4, marginTop: 5 },
//   input: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, fontSize: 14, color: '#000', marginBottom: 10 },
//   dropdownButton: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
//   dropdownText: { fontSize: 14, color: '#333' },
//   dropdownArrow: { fontSize: 14, color: '#555' },
//   cardSwitch: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 10, elevation: 1 },
//   switchLabelBold: { fontSize: 14, color: '#333', fontWeight: 'bold' },
//   saveButton: { backgroundColor: '#4A7C59', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 10, elevation: 2 },
//   saveButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
//   viewListButton: { backgroundColor: '#E2E8F0', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 15, elevation: 1 },
//   viewListButtonText: { color: '#333', fontSize: 16, fontWeight: 'bold' },

//   categoryOptionItem: {
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#F0F0F0',
//     width: '100%',
//     alignItems: 'center',
//   },
//   categoryOptionText: {
//     fontSize: 15,
//     color: '#333',
//   },

//   datePickerInput: {
//     backgroundColor: '#FFF',
//     paddingHorizontal: 12,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#DDD',
//     height: 45,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 10
//   },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 14 },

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
//     backgroundColor: '#4A7C59',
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
//     backgroundColor: '#E8F5E9',
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     borderRadius: 20,
//     marginHorizontal: 5,
//     borderWidth: 1,
//     borderColor: '#C8E6C9',
//   },
//   quickDateChipText: { color: '#2E7D32', fontSize: 12, fontWeight: '600' },
//   confirmBtn: {
//     backgroundColor: '#4A7C59',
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
//   TextInput,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Switch,
//   Alert,
//   Modal
// } from 'react-native';

// export default function AddChildExpensesScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || 15;
//   const child = route.params?.child;
//   const childId = child?.cid || child?.CID || child?.id || 1;

//   // Categories list for Dropdown
//   const expenseCategories = [
//     'School Fee',
//     'Van / Transport Fee',
//     'Academy Fee',
//     'Stationary & Books',
//     'Tuition Fee',
//     'Other Expense'
//   ];

//   const [selectedCategory, setSelectedCategory] = useState('School Fee');
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [amount, setAmount] = useState('');
  
//   // Pay Date States & Modal
//   const [payDateObj, setPayDateObj] = useState(new Date());
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Recurring Auto-Pay State
//   const [isRecurring, setIsRecurring] = useState(true);

//   const API_BASE = "http://192.168.43.126:5007/api";

//   // Date Format Helper
//   const formatDate = (dateObj) => {
//     const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
//     if (isNaN(d.getTime())) return '';
//     const year = d.getFullYear();
//     const month = String(d.getMonth() + 1).padStart(2, '0');
//     const day = String(d.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const changePayDateDays = (days) => {
//     const newDate = new Date(payDateObj);
//     newDate.setDate(newDate.getDate() + days);
//     setPayDateObj(newDate);
//   };

//   const handleSaveExpense = async () => {
//     const expenseAmount = parseFloat(amount) || 0;

//     if (expenseAmount <= 0) {
//       Alert.alert('Error', 'Please enter a valid expense amount');
//       return;
//     }

//     const sFee = selectedCategory === 'School Fee' ? expenseAmount : 0;
//     const vFee = selectedCategory === 'Van / Transport Fee' ? expenseAmount : 0;
//     const aFee = selectedCategory === 'Academy Fee' || selectedCategory === 'Tuition Fee' ? expenseAmount : 0;
//     const stFee = selectedCategory === 'Stationary & Books' ? expenseAmount : 0;

//     let finalDescription = `Category: ${selectedCategory}`;
//     if (isRecurring) {
//       finalDescription += ` [Recurring - Auto Pay Monthly on this date]`;
//     }

//     const expensePayload = {
//       CID: Number(childId),
//       UID: Number(userId),
//       Category: selectedCategory,
//       SchoolFee: sFee,
//       VanFee: vFee,
//       AcademyFee: aFee,
//       StationaryFee: stFee,
//       TotalAmount: expenseAmount,
//       PayDate: formatDate(payDateObj),
//       IsRecurring: isRecurring,
//       Description: finalDescription,
//       SavedAt: new Date().toLocaleDateString()
//     };

//     console.log("Sending Payload:", JSON.stringify(expensePayload));

//     try {
//       const response = await fetch(`${API_BASE}/Child/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload)
//       });

//       if (response.ok) {
//         Alert.alert(
//           'Success', 
//           isRecurring ? 'Recurring Expense Saved Successfully! 🔄' : 'Child Expense Saved Successfully! ✅', 
//           [
//             {
//               text: 'OK',
//               onPress: () => {
//                 // Agar recurring true hai, toh user ko RecurringExpensesListScreen par bhej dein
//                 if (isRecurring) {
//                   navigation.navigate('RecurringExpensesList', { 
//                     user, 
//                     userId, 
//                     child 
//                   });
//                 } else {
//                   navigation.navigate('ChildrenExpenseListScreen', { 
//                     user, 
//                     userId, 
//                     child 
//                   });
//                 }
//               }
//             }
//           ]
//         );
//       } else {
//         const errorText = await response.text();
//         console.log("Server Error Response:", errorText);
//         Alert.alert('Server Error', `Failed to save: ${errorText || response.statusText}`);
//       }
//     } catch (error) {
//       console.log("Network Save Error:", error);
//       Alert.alert('Network Error', 'API not reachable ❌ Check connection / IP');
//     }
//   };

//   const handleViewAllList = () => {
//     navigation.navigate('ChildrenExpenseListScreen', { 
//       user, 
//       userId, 
//       child 
//     });
//   };

//   // Naya button jo direct Recurring List khol dega
//   const handleViewRecurringList = () => {
//     navigation.navigate('RecurringExpensesList', {
//       user,
//       userId,
//       child
//     });
//   };

//   return (
//     <View style={styles.container}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.backText}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Add Child Expenses</Text>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {/* CHILD'S NAME DISPLAY */}
//         <Text style={styles.label}>Child's Name</Text>
//         <View style={styles.dropdownButton}>
//           <Text style={styles.dropdownText}>{child?.name || child?.Name || 'Child'}</Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </View>

//         <Text style={styles.sectionHeader}>Expense Details</Text>

//         {/* EXPENSE CATEGORY DROPDOWN */}
//         <Text style={styles.inputSubLabel}>Expense Category</Text>
//         <TouchableOpacity 
//           style={styles.dropdownButton}
//           onPress={() => setShowCategoryModal(true)}
//         >
//           <Text style={styles.dropdownText}>{selectedCategory}</Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </TouchableOpacity>

//         {/* AMOUNT INPUT */}
//         <Text style={styles.inputSubLabel}>Amount (PKR)</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Enter amount"
//           placeholderTextColor="#888"
//           keyboardType="numeric"
//           value={amount}
//           onChangeText={setAmount}
//         />

//         {/* PAY DATE */}
//         <Text style={styles.inputSubLabel}>Pay Date (Monthly Auto-Pay trigger date)</Text>
//         <TouchableOpacity 
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowPayModal(true)}
//         >
//           <Text style={styles.dateText}>{formatDate(payDateObj)}</Text>
//           <Text style={{ fontSize: 18 }}>📅</Text>
//         </TouchableOpacity>

//         <Text style={styles.sectionHeader}>Recurring Settings</Text>

//         {/* RECURRING SWITCH */}
//         <View style={[styles.cardSwitch, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
//           <View style={{ flex: 1, marginRight: 10 }}>
//             <Text style={[styles.switchLabelBold, { marginBottom: 2 }]}>Keep as Recurring (Auto-Pay)</Text>
//             <Text style={{ fontSize: 11, color: '#777' }}>Is date par har aglay month automatically pay ho ga.</Text>
//           </View>
//           <Switch
//             trackColor={{ false: "#d7d7d7", true: "#C8E6C9" }}
//             thumbColor={isRecurring ? "#4A7C59" : "#f4f3f4"}
//             onValueChange={setIsRecurring}
//             value={isRecurring}
//           />
//         </View>

//         {/* SAVE BUTTON */}
//         <TouchableOpacity style={styles.saveButton} onPress={handleSaveExpense}>
//           <Text style={styles.saveButtonText}>
//             {isRecurring ? "Save Recurring Expense 🔄" : "Save Expense"}
//           </Text>
//         </TouchableOpacity>

//         {/* VIEW ALL LIST BUTTON */}
//         <TouchableOpacity style={styles.viewListButton} onPress={handleViewAllList}>
//           <Text style={styles.viewListButtonText}>View All Expenses List</Text>
//         </TouchableOpacity>

//         {/* VIEW RECURRING LIST BUTTON */}
//         <TouchableOpacity style={[styles.viewListButton, { backgroundColor: '#C8E6C9' }]} onPress={handleViewRecurringList}>
//           <Text style={[styles.viewListButtonText, { color: '#2E7D32' }]}>View Recurring Expenses List 🔄</Text>
//         </TouchableOpacity>

//         <View style={{ height: 40 }} />
//       </ScrollView>

//       {/* --- CATEGORY SELECTION MODAL --- */}
//       <Modal
//         visible={showCategoryModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowCategoryModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '60%' }]}>
//             <Text style={styles.modalTitle}>Select Category</Text>
//             <ScrollView style={{ width: '100%' }}>
//               {expenseCategories.map((cat, index) => (
//                 <TouchableOpacity
//                   key={index}
//                   style={styles.categoryOptionItem}
//                   onPress={() => {
//                     setSelectedCategory(cat);
//                     setShowCategoryModal(false);
//                   }}
//                 >
//                   <Text style={[styles.categoryOptionText, selectedCategory === cat && { fontWeight: 'bold', color: '#4A7C59' }]}>
//                     {cat}
//                   </Text>
//                 </TouchableOpacity>
//               ))}
//             </ScrollView>
//             <TouchableOpacity 
//               style={[styles.confirmBtn, { marginTop: 15 }]}
//               onPress={() => setShowCategoryModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 14 }}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* --- PAY DATE SELECTION MODAL --- */}
//       <Modal
//         visible={showPayModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowPayModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Pay Date</Text>
            
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changePayDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
              
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(payDateObj)}</Text>
//                 <Text style={{ color: '#777', fontSize: 12 }}>
//                   {payDateObj instanceof Date && !isNaN(payDateObj.getTime()) ? payDateObj.toLocaleDateString('en-US', { weekday: 'long' }) : ''}
//                 </Text>
//               </View>

//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changePayDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.quickDateRow}>
//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => setPayDateObj(new Date())}
//               >
//                 <Text style={styles.quickDateChipText}>Today</Text>
//               </TouchableOpacity>

//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => {
//                   const nextMonth = new Date();
//                   nextMonth.setMonth(nextMonth.getMonth() + 1);
//                   setPayDateObj(nextMonth);
//                 }}
//               >
//                 <Text style={styles.quickDateChipText}>Next Month</Text>
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity 
//               style={styles.confirmBtn}
//               onPress={() => setShowPayModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F8F9FA' },
//   header: { backgroundColor: '#4A7C59', paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
//   backText: { color: '#FFF', fontSize: 16, marginBottom: 10 },
//   headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
//   scrollContainer: { padding: 20 },
//   label: { fontSize: 14, color: '#333', marginBottom: 5 },
//   sectionHeader: { fontSize: 18, fontWeight: 'bold', color: '#000', marginTop: 15, marginBottom: 10 },
//   inputSubLabel: { fontSize: 12, color: '#555', marginBottom: 4, marginTop: 5 },
//   input: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, fontSize: 14, color: '#000', marginBottom: 10 },
//   dropdownButton: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
//   dropdownText: { fontSize: 14, color: '#333' },
//   dropdownArrow: { fontSize: 14, color: '#555' },
//   cardSwitch: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 10, elevation: 1 },
//   switchLabelBold: { fontSize: 14, color: '#333', fontWeight: 'bold' },
//   saveButton: { backgroundColor: '#4A7C59', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 10, elevation: 2 },
//   saveButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
//   viewListButton: { backgroundColor: '#E2E8F0', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 15, elevation: 1 },
//   viewListButtonText: { color: '#333', fontSize: 16, fontWeight: 'bold' },

//   categoryOptionItem: {
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#F0F0F0',
//     width: '100%',
//     alignItems: 'center',
//   },
//   categoryOptionText: {
//     fontSize: 15,
//     color: '#333',
//   },

//   datePickerInput: {
//     backgroundColor: '#FFF',
//     paddingHorizontal: 12,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#DDD',
//     height: 45,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 10
//   },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 14 },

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
//     backgroundColor: '#4A7C59',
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
//     backgroundColor: '#E8F5E9',
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     borderRadius: 20,
//     marginHorizontal: 5,
//     borderWidth: 1,
//     borderColor: '#C8E6C9',
//   },
//   quickDateChipText: { color: '#2E7D32', fontSize: 12, fontWeight: '600' },
//   confirmBtn: {
//     backgroundColor: '#4A7C59',
//     width: '100%',
//     paddingVertical: 12,
//     borderRadius: 10,
//     alignItems: 'center',
//   }
// });




// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Switch,
//   Alert,
//   Modal
// } from 'react-native';

// export default function AddChildExpensesScreen({ navigation, route }) {
//   // --- ALL HOOKS MUST BE AT THE VERY TOP LEVEL ---
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || 15;
//   const child = route.params?.child;
//   const childId = child?.cid || child?.CID || child?.id || 1;

//   const expenseCategories = [
//     'School Fee',
//     'Van / Transport Fee',
//     'Academy Fee',
//     'Stationary & Books',
//     'Tuition Fee',
//     'Other Expense'
//   ];

//   const [selectedCategory, setSelectedCategory] = useState('School Fee');
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [amount, setAmount] = useState('');
  
//   const [payDateObj, setPayDateObj] = useState(new Date());
//   const [showPayModal, setShowPayModal] = useState(false);

//   const [isRecurring, setIsRecurring] = useState(true);

//   const [familyMembers, setFamilyMembers] = useState([]);
//   const [showFamilyModal, setShowFamilyModal] = useState(false);
//   const [assignedMember, setAssignedMember] = useState(null);
//   const [pendingCategoryForAssign, setPendingCategoryForAssign] = useState('');

//   const API_BASE = "http://192.168.43.126:5007/api";

//   useEffect(() => {
//     fetchFamilyMembers();
//   }, []);

//   const fetchFamilyMembers = async () => {
//     try {
//       const response = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
//       if (response.ok) {
//         const data = await response.json();
//         if (Array.isArray(data)) {
//           setFamilyMembers(data);
//         }
//       }
//     } catch (error) {
//       console.log("Fetch Family Members Error:", error);
//     }
//   };

//   const formatDate = (dateObj) => {
//     const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
//     if (isNaN(d.getTime())) return '';
//     const year = d.getFullYear();
//     const month = String(d.getMonth() + 1).padStart(2, '0');
//     const day = String(d.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const changePayDateDays = (days) => {
//     const newDate = new Date(payDateObj);
//     newDate.setDate(newDate.getDate() + days);
//     setPayDateObj(newDate);
//   };

//   const handleSaveExpense = async () => {
//     const expenseAmount = parseFloat(amount) || 0;

//     if (expenseAmount <= 0) {
//       Alert.alert('Error', 'Please enter a valid expense amount');
//       return;
//     }

//     const sFee = selectedCategory === 'School Fee' ? expenseAmount : 0;
//     const vFee = selectedCategory === 'Van / Transport Fee' ? expenseAmount : 0;
//     const aFee = selectedCategory === 'Academy Fee' || selectedCategory === 'Tuition Fee' ? expenseAmount : 0;
//     const stFee = selectedCategory === 'Stationary & Books' ? expenseAmount : 0;

//     let finalDescription = `Category: ${selectedCategory}`;
//     if (assignedMember) {
//       const memberName = assignedMember.name || assignedMember.Name || 'Member';
//       finalDescription += ` | Assigned to: ${memberName}`;
//     }
//     if (isRecurring) {
//       finalDescription += ` [Recurring - Auto Pay Monthly on this date]`;
//     }

//     const expensePayload = {
//       CID: Number(childId),
//       UID: Number(userId),
//       Category: selectedCategory,
//       SchoolFee: sFee,
//       VanFee: vFee,
//       AcademyFee: aFee,
//       StationaryFee: stFee,
//       TotalAmount: expenseAmount,
//       PayDate: formatDate(payDateObj),
//       IsRecurring: isRecurring,
//       Description: finalDescription,
//       SavedAt: new Date().toLocaleDateString()
//     };

//     try {
//       const response = await fetch(`${API_BASE}/Child/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload)
//       });

//       if (response.ok) {
//         Alert.alert(
//           'Success', 
//           isRecurring ? 'Recurring Expense Saved Successfully! 🔄' : 'Child Expense Saved Successfully! ✅', 
//           [
//             {
//               text: 'OK',
//               onPress: () => {
//                 if (isRecurring) {
//                   navigation.navigate('RecurringExpensesList', { user, userId, child });
//                 } else {
//                   navigation.navigate('ChildrenExpenseListScreen', { user, userId, child });
//                 }
//               }
//             }
//           ]
//         );
//       } else {
//         const errorText = await response.text();
//         Alert.alert('Server Error', `Failed to save: ${errorText || response.statusText}`);
//       }
//     } catch (error) {
//       console.log("Network Save Error:", error);
//       Alert.alert('Network Error', 'API not reachable ❌ Check connection / IP');
//     }
//   };

//   const handleViewAllList = () => {
//     navigation.navigate('ChildrenExpenseListScreen', { user, userId, child });
//   };

//   const handleViewRecurringList = () => {
//     navigation.navigate('RecurringExpensesList', { user, userId, child });
//   };

//   return (
//     <View style={styles.container}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.backText}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Add Child Expenses</Text>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {/* CHILD'S NAME DISPLAY */}
//         <Text style={styles.label}>Child's Name</Text>
//         <View style={styles.dropdownButton}>
//           <Text style={styles.dropdownText}>{child?.name || child?.Name || 'Child'}</Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </View>

//         <Text style={styles.sectionHeader}>Expense Details</Text>

//         {/* EXPENSE CATEGORY DROPDOWN */}
//         <Text style={styles.inputSubLabel}>Expense Category</Text>
//         <TouchableOpacity 
//           style={styles.dropdownButton}
//           onPress={() => setShowCategoryModal(true)}
//         >
//           <Text style={styles.dropdownText}>
//             {selectedCategory} {assignedMember ? `(Assigned: ${assignedMember.name || assignedMember.Name})` : ''}
//           </Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </TouchableOpacity>

//         {/* AMOUNT INPUT */}
//         <Text style={styles.inputSubLabel}>Amount (PKR)</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Enter amount"
//           placeholderTextColor="#888"
//           keyboardType="numeric"
//           value={amount}
//           onChangeText={setAmount}
//         />

//         {/* PAY DATE */}
//         <Text style={styles.inputSubLabel}>Pay Date (Monthly Auto-Pay trigger date)</Text>
//         <TouchableOpacity 
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowPayModal(true)}
//         >
//           <Text style={styles.dateText}>{formatDate(payDateObj)}</Text>
//           <Text style={{ fontSize: 18 }}>📅</Text>
//         </TouchableOpacity>

//         <Text style={styles.sectionHeader}>Recurring Settings</Text>

//         {/* RECURRING SWITCH */}
//         <View style={[styles.cardSwitch, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
//           <View style={{ flex: 1, marginRight: 10 }}>
//             <Text style={[styles.switchLabelBold, { marginBottom: 2 }]}>Keep as Recurring (Auto-Pay)</Text>
//             <Text style={{ fontSize: 11, color: '#777' }}>Is date par har aglay month automatically pay ho ga.</Text>
//           </View>
//           <Switch
//             trackColor={{ false: "#d7d7d7", true: "#C8E6C9" }}
//             thumbColor={isRecurring ? "#4A7C59" : "#f4f3f4"}
//             onValueChange={setIsRecurring}
//             value={isRecurring}
//           />
//         </View>

//         {/* SAVE BUTTON */}
//         <TouchableOpacity style={styles.saveButton} onPress={handleSaveExpense}>
//           <Text style={styles.saveButtonText}>
//             {isRecurring ? "Save Recurring Expense 🔄" : "Save Expense"}
//           </Text>
//         </TouchableOpacity>

//         {/* VIEW ALL LIST BUTTON */}
//         <TouchableOpacity style={styles.viewListButton} onPress={handleViewAllList}>
//           <Text style={styles.viewListButtonText}>View All Expenses List</Text>
//         </TouchableOpacity>

//         {/* VIEW RECURRING LIST BUTTON */}
//         <TouchableOpacity style={[styles.viewListButton, { backgroundColor: '#C8E6C9' }]} onPress={handleViewRecurringList}>
//           <Text style={[styles.viewListButtonText, { color: '#2E7D32' }]}>View Recurring Expenses List 🔄</Text>
//         </TouchableOpacity>

//         <View style={{ height: 40 }} />
//       </ScrollView>

//       {/* --- CATEGORY SELECTION & ASSIGN MODAL --- */}
//       <Modal
//         visible={showCategoryModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowCategoryModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '65%' }]}>
//             <Text style={styles.modalTitle}>Select Category & Assign</Text>
//             <ScrollView style={{ width: '100%' }}>
//               {expenseCategories.map((cat, index) => (
//                 <View key={index} style={styles.categoryRowItem}>
//                   <TouchableOpacity
//                     style={{ flex: 1 }}
//                     onPress={() => {
//                       setSelectedCategory(cat);
//                       setShowCategoryModal(false);
//                     }}
//                   >
//                     <Text style={[styles.categoryOptionText, selectedCategory === cat && { fontWeight: 'bold', color: '#4A7C59' }]}>
//                       {cat}
//                     </Text>
//                   </TouchableOpacity>

//                   {/* ASSIGN BUTTON */}
//                   <TouchableOpacity
//                     style={styles.assignSmallBtn}
//                     onPress={() => {
//                       setPendingCategoryForAssign(cat);
//                       setShowCategoryModal(false);
//                       setShowFamilyModal(true);
//                     }}
//                   >
//                     <Text style={styles.assignSmallBtnText}>Assign</Text>
//                   </TouchableOpacity>
//                 </View>
//               ))}
//             </ScrollView>
//             <TouchableOpacity 
//               style={[styles.confirmBtn, { marginTop: 15 }]}
//               onPress={() => setShowCategoryModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 14 }}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* --- FAMILY MEMBERS ASSIGN MODAL --- */}
//       <Modal
//         visible={showFamilyModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowFamilyModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '60%' }]}>
//             <Text style={styles.modalTitle}>Assign to Family Member</Text>
//             <Text style={{ fontSize: 12, color: '#666', marginBottom: 10 }}>Category: {pendingCategoryForAssign}</Text>
            
//             <ScrollView style={{ width: '100%' }}>
//               {familyMembers.length === 0 ? (
//                 <Text style={{ textAlign: 'center', color: '#888', padding: 20 }}>No family members found.</Text>
//               ) : (
//                 familyMembers.map((member, index) => (
//                   <TouchableOpacity
//                     key={index}
//                     style={styles.categoryOptionItem}
//                     onPress={() => {
//                       setSelectedCategory(pendingCategoryForAssign);
//                       setAssignedMember(member);
//                       setShowFamilyModal(false);
//                     }}
//                   >
//                     <Text style={styles.categoryOptionText}>
//                       👤 {member.name || member.Name} ({member.relation || member.Relation || 'Member'})
//                     </Text>
//                   </TouchableOpacity>
//                 ))
//               )}
//             </ScrollView>

//             <TouchableOpacity 
//               style={[styles.confirmBtn, { marginTop: 15, backgroundColor: '#777' }]}
//               onPress={() => setShowFamilyModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 14 }}>Cancel</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* --- PAY DATE SELECTION MODAL --- */}
//       <Modal
//         visible={showPayModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowPayModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Pay Date</Text>
            
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changePayDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
              
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(payDateObj)}</Text>
//                 <Text style={{ color: '#777', fontSize: 12 }}>
//                   {payDateObj instanceof Date && !isNaN(payDateObj.getTime()) ? payDateObj.toLocaleDateString('en-US', { weekday: 'long' }) : ''}
//                 </Text>
//               </View>

//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changePayDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.quickDateRow}>
//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => setPayDateObj(new Date())}
//               >
//                 <Text style={styles.quickDateChipText}>Today</Text>
//               </TouchableOpacity>

//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => {
//                   const nextMonth = new Date();
//                   nextMonth.setMonth(nextMonth.getMonth() + 1);
//                   setPayDateObj(nextMonth);
//                 }}
//               >
//                 <Text style={styles.quickDateChipText}>Next Month</Text>
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity 
//               style={styles.confirmBtn}
//               onPress={() => setShowPayModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F8F9FA' },
//   header: { backgroundColor: '#4A7C59', paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
//   backText: { color: '#FFF', fontSize: 16, marginBottom: 10 },
//   headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
//   scrollContainer: { padding: 20 },
//   label: { fontSize: 14, color: '#333', marginBottom: 5 },
//   sectionHeader: { fontSize: 18, fontWeight: 'bold', color: '#000', marginTop: 15, marginBottom: 10 },
//   inputSubLabel: { fontSize: 12, color: '#555', marginBottom: 4, marginTop: 5 },
//   input: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, fontSize: 14, color: '#000', marginBottom: 10 },
//   dropdownButton: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
//   dropdownText: { fontSize: 14, color: '#333' },
//   dropdownArrow: { fontSize: 14, color: '#555' },
//   cardSwitch: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 10, elevation: 1 },
//   switchLabelBold: { fontSize: 14, color: '#333', fontWeight: 'bold' },
//   saveButton: { backgroundColor: '#4A7C59', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 10, elevation: 2 },
//   saveButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
//   viewListButton: { backgroundColor: '#E2E8F0', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 15, elevation: 1 },
//   viewListButtonText: { color: '#333', fontSize: 16, fontWeight: 'bold' },

//   categoryRowItem: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingVertical: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#F0F0F0',
//     width: '100%',
//   },
//   assignSmallBtn: {
//     backgroundColor: '#4A7C59',
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 6,
//   },
//   assignSmallBtnText: {
//     color: '#FFF',
//     fontSize: 12,
//     fontWeight: 'bold',
//   },
//   categoryOptionItem: {
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#F0F0F0',
//     width: '100%',
//     alignItems: 'flex-start',
//   },
//   categoryOptionText: {
//     fontSize: 15,
//     color: '#333',
//   },

//   datePickerInput: {
//     backgroundColor: '#FFF',
//     paddingHorizontal: 12,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#DDD',
//     height: 45,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 10
//   },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 14 },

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
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 5 },
//   dateSelectorRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     width: '100%',
//     marginVertical: 10,
//   },
//   dateNavBtn: {
//     backgroundColor: '#4A7C59',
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
//     backgroundColor: '#E8F5E9',
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     borderRadius: 20,
//     marginHorizontal: 5,
//     borderWidth: 1,
//     borderColor: '#C8E6C9',
//   },
//   quickDateChipText: { color: '#2E7D32', fontSize: 12, fontWeight: '600' },
//   confirmBtn: {
//     backgroundColor: '#4A7C59',
//     width: '100%',
//     paddingVertical: 12,
//     borderRadius: 10,
//     alignItems: 'center',
//   }
// });

// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Switch,
//   Alert,
//   Modal
// } from 'react-native';

// export default function AddChildExpensesScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || route.params?.uid || 15;
//   const child = route.params?.child;
//   const childId = child?.cid || child?.CID || child?.id || 1;

//   const expenseCategories = [
//     'School Fee',
//     'Van / Transport Fee',
//     'Academy Fee',
//     'Stationary & Books',
//     'Tuition Fee',
//     'Other Expense'
//   ];

//   const [selectedCategory, setSelectedCategory] = useState('School Fee');
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [amount, setAmount] = useState('');
  
//   const [payDateObj, setPayDateObj] = useState(new Date());
//   const [showPayModal, setShowPayModal] = useState(false);

//   const [isRecurring, setIsRecurring] = useState(true);

//   const [familyMembers, setFamilyMembers] = useState([]);
//   const [showFamilyModal, setShowFamilyModal] = useState(false);
//   const [assignedMember, setAssignedMember] = useState(null);
//   const [pendingCategoryForAssign, setPendingCategoryForAssign] = useState('');

//   const API_BASE = "http://192.168.43.126:5007/api";

//   useEffect(() => {
//     fetchFamilyMembers();
//   }, []);

//   const fetchFamilyMembers = async () => {
//     try {
//       const response = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
//       if (response.ok) {
//         const data = await response.json();
//         if (Array.isArray(data)) {
//           setFamilyMembers(data);
//         }
//       }
//     } catch (error) {
//       console.log("Fetch Family Members Error:", error);
//     }
//   };

//   const formatDate = (dateObj) => {
//     const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
//     if (isNaN(d.getTime())) return '';
//     const year = d.getFullYear();
//     const month = String(d.getMonth() + 1).padStart(2, '0');
//     const day = String(d.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const changePayDateDays = (days) => {
//     const newDate = new Date(payDateObj);
//     newDate.setDate(newDate.getDate() + days);
//     setPayDateObj(newDate);
//   };

//   const handleAssignMember = (member) => {
//     const memberName = member.name || member.Name || 'Member';
//     setSelectedCategory(pendingCategoryForAssign);
//     setAssignedMember(member);
//     setShowFamilyModal(false);

//     Alert.alert(
//       'Assigned Successfully! 👤',
//       `Category "${pendingCategoryForAssign}" will be assigned to ${memberName} upon saving.`
//     );
//   };

//   const handleSaveExpense = async () => {
//     const expenseAmount = parseFloat(amount) || 0;

//     if (expenseAmount <= 0) {
//       Alert.alert('Error', 'Please enter a valid expense amount');
//       return;
//     }

//     const sFee = selectedCategory === 'School Fee' ? expenseAmount : 0;
//     const vFee = selectedCategory === 'Van / Transport Fee' ? expenseAmount : 0;
//     const aFee = selectedCategory === 'Academy Fee' || selectedCategory === 'Tuition Fee' ? expenseAmount : 0;
//     const stFee = selectedCategory === 'Stationary & Books' ? expenseAmount : 0;

//     let finalDescription = `Category: ${selectedCategory}`;
//     if (assignedMember) {
//       const memberName = assignedMember.name || assignedMember.Name || 'Member';
//       finalDescription += ` | Assigned to: ${memberName}`;
//     }
//     if (isRecurring) {
//       finalDescription += ` [Recurring - Auto Pay Monthly]`;
//     }

//     // Assignee ki UID nikalna
//     const targetAssignedUID = assignedMember ? (assignedMember.uid || assignedMember.UID || assignedMember.id) : null;

//     const expensePayload = {
//       CID: Number(childId),
//       UID: Number(userId),
//       AssignedUID: targetAssignedUID ? Number(targetAssignedUID) : null,
//       Category: selectedCategory,
//       SchoolFee: sFee,
//       VanFee: vFee,
//       AcademyFee: aFee,
//       StationaryFee: stFee,
//       TotalAmount: expenseAmount,
//       PayDate: formatDate(payDateObj),
//       IsRecurring: isRecurring,
//       Description: finalDescription,
//       SavedAt: new Date().toLocaleDateString()
//     };

//     try {
//       const response = await fetch(`${API_BASE}/Child/Expense`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expensePayload)
//       });

//       if (response.ok) {
//         Alert.alert(
//           'Success', 
//           assignedMember 
//             ? `Expense assigned and saved for ${assignedMember.name || assignedMember.Name}! ✅` 
//             : 'Child Expense Saved Successfully! ✅', 
//           [
//             {
//               text: 'OK',
//               onPress: () => navigation.goBack()
//             }
//           ]
//         );
//       } else {
//         const errorText = await response.text();
//         Alert.alert('Server Error', `Failed to save: ${errorText || response.statusText}`);
//       }
//     } catch (error) {
//       console.log("Network Save Error:", error);
//       Alert.alert('Network Error', 'API not reachable ❌ Check connection');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.backText}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Add Child Expenses</Text>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         <Text style={styles.label}>Child's Name</Text>
//         <View style={styles.dropdownButton}>
//           <Text style={styles.dropdownText}>{child?.name || child?.Name || 'Child'}</Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </View>

//         <Text style={styles.sectionHeader}>Expense Details</Text>

//         <Text style={styles.inputSubLabel}>Expense Category</Text>
//         <TouchableOpacity 
//           style={styles.dropdownButton}
//           onPress={() => setShowCategoryModal(true)}
//         >
//           <Text style={styles.dropdownText}>
//             {selectedCategory} {assignedMember ? `(Assigned: ${assignedMember.name || assignedMember.Name})` : ''}
//           </Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </TouchableOpacity>

//         <Text style={styles.inputSubLabel}>Amount (PKR)</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Enter amount"
//           placeholderTextColor="#888"
//           keyboardType="numeric"
//           value={amount}
//           onChangeText={setAmount}
//         />

//         <Text style={styles.inputSubLabel}>Pay Date (Monthly Auto-Pay trigger date)</Text>
//         <TouchableOpacity 
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowPayModal(true)}
//         >
//           <Text style={styles.dateText}>{formatDate(payDateObj)}</Text>
//           <Text style={{ fontSize: 18 }}>📅</Text>
//         </TouchableOpacity>

//         <Text style={styles.sectionHeader}>Recurring Settings</Text>

//         <View style={[styles.cardSwitch, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
//           <View style={{ flex: 1, marginRight: 10 }}>
//             <Text style={[styles.switchLabelBold, { marginBottom: 2 }]}>Keep as Recurring (Auto-Pay)</Text>
//             <Text style={{ fontSize: 11, color: '#777' }}>Is date par har aglay month automatically pay ho ga.</Text>
//           </View>
//           <Switch
//             trackColor={{ false: "#d7d7d7", true: "#C8E6C9" }}
//             thumbColor={isRecurring ? "#4A7C59" : "#f4f3f4"}
//             onValueChange={setIsRecurring}
//             value={isRecurring}
//           />
//         </View>

//         <TouchableOpacity style={styles.saveButton} onPress={handleSaveExpense}>
//           <Text style={styles.saveButtonText}>
//             {isRecurring ? "Save Recurring Expense 🔄" : "Save Expense"}
//           </Text>
//         </TouchableOpacity>

//         <View style={{ height: 40 }} />
//       </ScrollView>

//       {/* CATEGORY & ASSIGN MODAL */}
//       <Modal visible={showCategoryModal} transparent animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '65%' }]}>
//             <Text style={styles.modalTitle}>Select Category & Assign</Text>
//             <ScrollView style={{ width: '100%' }}>
//               {expenseCategories.map((cat, index) => (
//                 <View key={index} style={styles.categoryRowItem}>
//                   <TouchableOpacity
//                     style={{ flex: 1 }}
//                     onPress={() => {
//                       setSelectedCategory(cat);
//                       setShowCategoryModal(false);
//                     }}
//                   >
//                     <Text style={[styles.categoryOptionText, selectedCategory === cat && { fontWeight: 'bold', color: '#4A7C59' }]}>
//                       {cat}
//                     </Text>
//                   </TouchableOpacity>

//                   <TouchableOpacity
//                     style={styles.assignSmallBtn}
//                     onPress={() => {
//                       setPendingCategoryForAssign(cat);
//                       setShowCategoryModal(false);
//                       setShowFamilyModal(true);
//                     }}
//                   >
//                     <Text style={styles.assignSmallBtnText}>Assign</Text>
//                   </TouchableOpacity>
//                 </View>
//               ))}
//             </ScrollView>
//             <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setShowCategoryModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* FAMILY MEMBERS MODAL */}
//       <Modal visible={showFamilyModal} transparent animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={[styles.calendarCard, { maxHeight: '60%' }]}>
//             <Text style={styles.modalTitle}>Assign to Family Member</Text>
//             <ScrollView style={{ width: '100%' }}>
//               {familyMembers.length === 0 ? (
//                 <Text style={{ textAlign: 'center', color: '#888', padding: 20 }}>No family members found.</Text>
//               ) : (
//                 familyMembers.map((member, index) => (
//                   <TouchableOpacity
//                     key={index}
//                     style={styles.categoryOptionItem}
//                     onPress={() => handleAssignMember(member)}
//                   >
//                     <Text style={styles.categoryOptionText}>
//                       👤 {member.name || member.Name} ({member.relation || member.Relation || 'Member'})
//                     </Text>
//                   </TouchableOpacity>
//                 ))
//               )}
//             </ScrollView>
//             <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15, backgroundColor: '#777' }]} onPress={() => setShowFamilyModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Cancel</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* PAY DATE MODAL */}
//       <Modal visible={showPayModal} transparent animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Pay Date</Text>
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changePayDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
//               <Text style={styles.selectedDateText}>{formatDate(payDateObj)}</Text>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changePayDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>
//             <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowPayModal(false)}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F8F9FA' },
//   header: { backgroundColor: '#4A7C59', paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
//   backText: { color: '#FFF', fontSize: 16, marginBottom: 10 },
//   headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
//   scrollContainer: { padding: 20 },
//   label: { fontSize: 14, color: '#333', marginBottom: 5 },
//   sectionHeader: { fontSize: 18, fontWeight: 'bold', color: '#000', marginTop: 15, marginBottom: 10 },
//   inputSubLabel: { fontSize: 12, color: '#555', marginBottom: 4, marginTop: 5 },
//   input: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, fontSize: 14, color: '#000', marginBottom: 10 },
//   dropdownButton: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
//   dropdownText: { fontSize: 14, color: '#333' },
//   dropdownArrow: { fontSize: 14, color: '#555' },
//   cardSwitch: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 10, elevation: 1 },
//   switchLabelBold: { fontSize: 14, color: '#333', fontWeight: 'bold' },
//   saveButton: { backgroundColor: '#4A7C59', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 10, elevation: 2 },
//   saveButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
//   categoryRowItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F0F0F0', width: '100%' },
//   assignSmallBtn: { backgroundColor: '#4A7C59', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
//   assignSmallBtnText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
//   categoryOptionItem: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F0F0F0', width: '100%', alignItems: 'flex-start' },
//   categoryOptionText: { fontSize: 15, color: '#333' },
//   datePickerInput: { backgroundColor: '#FFF', paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: '#DDD', height: 45, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
//   dateText: { color: '#000', fontWeight: 'bold', fontSize: 14 },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
//   calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 10 },
//   dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
//   dateNavBtn: { backgroundColor: '#4A7C59', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   confirmBtn: { backgroundColor: '#4A7C59', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' }
// });








import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
  Modal
} from 'react-native';

export default function AddChildExpensesScreen({ navigation, route }) {
  const user = route.params?.user;
  const userId = user?.uid || user?.UID || route.params?.uid || 15;
  const child = route.params?.child;
  const childId = child?.cid || child?.CID || child?.id || 1;

  const expenseCategories = [
    'School Fee',
    'Van / Transport Fee',
    'Academy Fee',
    'Stationary & Books',
    'Tuition Fee',
    'Other Expense'
  ];

  const [selectedCategory, setSelectedCategory] = useState('School Fee');
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [amount, setAmount] = useState('');
  
  const [payDateObj, setPayDateObj] = useState(new Date());
  const [showPayModal, setShowPayModal] = useState(false);

  const [isRecurring, setIsRecurring] = useState(true);

  const [familyMembers, setFamilyMembers] = useState([]);
  const [showFamilyModal, setShowFamilyModal] = useState(false);
  const [assignedMember, setAssignedMember] = useState(null);
  const [pendingCategoryForAssign, setPendingCategoryForAssign] = useState('');

  const API_BASE = "http://192.168.43.126:5007/api";

  useEffect(() => {
    fetchFamilyMembers();
  }, []);

  const fetchFamilyMembers = async () => {
    try {
      const response = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data)) {
          setFamilyMembers(data);
        }
      }
    } catch (error) {
      console.log("Fetch Family Members Error:", error);
    }
  };

  const formatDate = (dateObj) => {
    const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
    if (isNaN(d.getTime())) return '';
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const changePayDateDays = (days) => {
    const newDate = new Date(payDateObj);
    newDate.setDate(newDate.getDate() + days);
    setPayDateObj(newDate);
  };

  const handleAssignMember = (member) => {
    const memberName = member.name || member.Name || 'Member';
    setSelectedCategory(pendingCategoryForAssign);
    setAssignedMember(member);
    setShowFamilyModal(false);

    Alert.alert(
      'Assigned Successfully! 👤',
      `Category "${pendingCategoryForAssign}" will be assigned to ${memberName} upon saving.`
    );
  };

  const handleSaveExpense = async () => {
    const expenseAmount = parseFloat(amount) || 0;

    if (expenseAmount <= 0) {
      Alert.alert('Error', 'Please enter a valid expense amount');
      return;
    }

    const sFee = selectedCategory === 'School Fee' ? expenseAmount : 0;
    const vFee = selectedCategory === 'Van / Transport Fee' ? expenseAmount : 0;
    const aFee = selectedCategory === 'Academy Fee' || selectedCategory === 'Tuition Fee' ? expenseAmount : 0;
    const stFee = selectedCategory === 'Stationary & Books' ? expenseAmount : 0;

    let finalDescription = `Category: ${selectedCategory}`;
    if (assignedMember) {
      const memberName = assignedMember.name || assignedMember.Name || 'Member';
      finalDescription += ` | Assigned to: ${memberName}`;
    }
    if (isRecurring) {
      finalDescription += ` [Recurring - Auto Pay Monthly]`;
    }

    const targetAssignedUID = assignedMember ? (assignedMember.uid || assignedMember.UID || assignedMember.id) : null;

    const expensePayload = {
      CID: Number(childId),
      UID: Number(userId),
      AssignedUID: targetAssignedUID ? Number(targetAssignedUID) : null,
      Category: selectedCategory,
      SchoolFee: sFee,
      VanFee: vFee,
      AcademyFee: aFee,
      StationaryFee: stFee,
      TotalAmount: expenseAmount,
      PayDate: formatDate(payDateObj),
      IsRecurring: isRecurring,
      Description: finalDescription,
      SavedAt: new Date().toLocaleDateString()
    };

    try {
      const response = await fetch(`${API_BASE}/Child/Expense`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expensePayload)
      });

      if (response.ok) {
        Alert.alert(
          'Success', 
          assignedMember 
            ? `Expense assigned and saved for ${assignedMember.name || assignedMember.Name}! ✅` 
            : 'Child Expense Saved Successfully! ✅', 
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack()
            }
          ]
        );
      } else {
        const errorText = await response.text();
        Alert.alert('Server Error', `Failed to save: ${errorText || response.statusText}`);
      }
    } catch (error) {
      console.log("Network Save Error:", error);
      Alert.alert('Network Error', 'API not reachable ❌ Check connection');
    }
  };

  const handleViewAllList = () => {
    navigation.navigate('ChildrenExpenseListScreen', { 
      user, 
      userId, 
      child 
    });
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Child Expenses</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.label}>Child's Name</Text>
        <View style={styles.dropdownButton}>
          <Text style={styles.dropdownText}>{child?.name || child?.Name || 'Child'}</Text>
          <Text style={styles.dropdownArrow}>▼</Text>
        </View>

        <Text style={styles.sectionHeader}>Expense Details</Text>

        <Text style={styles.inputSubLabel}>Expense Category</Text>
        <TouchableOpacity 
          style={styles.dropdownButton}
          onPress={() => setShowCategoryModal(true)}
        >
          <Text style={styles.dropdownText}>
            {selectedCategory} {assignedMember ? `(Assigned: ${assignedMember.name || assignedMember.Name})` : ''}
          </Text>
          <Text style={styles.dropdownArrow}>▼</Text>
        </TouchableOpacity>

        <Text style={styles.inputSubLabel}>Amount (PKR)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter amount"
          placeholderTextColor="#888"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />

        <Text style={styles.inputSubLabel}>Pay Date (Monthly Auto-Pay trigger date)</Text>
        <TouchableOpacity 
          style={styles.datePickerInput}
          activeOpacity={0.7}
          onPress={() => setShowPayModal(true)}
        >
          <Text style={styles.dateText}>{formatDate(payDateObj)}</Text>
          <Text style={{ fontSize: 18 }}>📅</Text>
        </TouchableOpacity>

        <Text style={styles.sectionHeader}>Recurring Settings</Text>

        <View style={[styles.cardSwitch, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={[styles.switchLabelBold, { marginBottom: 2 }]}>Keep as Recurring (Auto-Pay)</Text>
            <Text style={{ fontSize: 11, color: '#777' }}>Is date par har aglay month automatically pay ho ga.</Text>
          </View>
          <Switch
            trackColor={{ false: "#d7d7d7", true: "#C8E6C9" }}
            thumbColor={isRecurring ? "#4A7C59" : "#f4f3f4"}
            onValueChange={setIsRecurring}
            value={isRecurring}
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSaveExpense}>
          <Text style={styles.saveButtonText}>
            {isRecurring ? "Save Recurring Expense 🔄" : "Save Expense"}
          </Text>
        </TouchableOpacity>

        {/* VIEW ALL EXPENSES LIST BUTTON */}
        <TouchableOpacity style={styles.viewListButton} onPress={handleViewAllList}>
          <Text style={styles.viewListButtonText}>View All Expenses List</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* CATEGORY & ASSIGN MODAL */}
      <Modal visible={showCategoryModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.calendarCard, { maxHeight: '65%' }]}>
            <Text style={styles.modalTitle}>Select Category & Assign</Text>
            <ScrollView style={{ width: '100%' }}>
              {expenseCategories.map((cat, index) => (
                <View key={index} style={styles.categoryRowItem}>
                  <TouchableOpacity
                    style={{ flex: 1 }}
                    onPress={() => {
                      setSelectedCategory(cat);
                      setShowCategoryModal(false);
                    }}
                  >
                    <Text style={[styles.categoryOptionText, selectedCategory === cat && { fontWeight: 'bold', color: '#4A7C59' }]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.assignSmallBtn}
                    onPress={() => {
                      setPendingCategoryForAssign(cat);
                      setShowCategoryModal(false);
                      setShowFamilyModal(true);
                    }}
                  >
                    <Text style={styles.assignSmallBtnText}>Assign</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
            <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15 }]} onPress={() => setShowCategoryModal(false)}>
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* FAMILY MEMBERS MODAL */}
      <Modal visible={showFamilyModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.calendarCard, { maxHeight: '60%' }]}>
            <Text style={styles.modalTitle}>Assign to Family Member</Text>
            <ScrollView style={{ width: '100%' }}>
              {familyMembers.length === 0 ? (
                <Text style={{ textAlign: 'center', color: '#888', padding: 20 }}>No family members found.</Text>
              ) : (
                familyMembers.map((member, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.categoryOptionItem}
                    onPress={() => handleAssignMember(member)}
                  >
                    <Text style={styles.categoryOptionText}>
                      👤 {member.name || member.Name} ({member.relation || member.Relation || 'Member'})
                    </Text>
                  </TouchableOpacity>
                ))
              )}
            </ScrollView>
            <TouchableOpacity style={[styles.confirmBtn, { marginTop: 15, backgroundColor: '#777' }]} onPress={() => setShowFamilyModal(false)}>
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* PAY DATE MODAL */}
      <Modal visible={showPayModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.calendarCard}>
            <Text style={styles.modalTitle}>Select Pay Date</Text>
            <View style={styles.dateSelectorRow}>
              <TouchableOpacity style={styles.dateNavBtn} onPress={() => changePayDateDays(-1)}>
                <Text style={styles.navBtnText}>‹</Text>
              </TouchableOpacity>
              <Text style={styles.selectedDateText}>{formatDate(payDateObj)}</Text>
              <TouchableOpacity style={styles.dateNavBtn} onPress={() => changePayDateDays(1)}>
                <Text style={styles.navBtnText}>›</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowPayModal(false)}>
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { backgroundColor: '#4A7C59', paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  backText: { color: '#FFF', fontSize: 16, marginBottom: 10 },
  headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  scrollContainer: { padding: 20 },
  label: { fontSize: 14, color: '#333', marginBottom: 5 },
  sectionHeader: { fontSize: 18, fontWeight: 'bold', color: '#000', marginTop: 15, marginBottom: 10 },
  inputSubLabel: { fontSize: 12, color: '#555', marginBottom: 4, marginTop: 5 },
  input: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, fontSize: 14, color: '#000', marginBottom: 10 },
  dropdownButton: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  dropdownText: { fontSize: 14, color: '#333' },
  dropdownArrow: { fontSize: 14, color: '#555' },
  cardSwitch: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 10, elevation: 1 },
  switchLabelBold: { fontSize: 14, color: '#333', fontWeight: 'bold' },
  saveButton: { backgroundColor: '#4A7C59', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 10, elevation: 2 },
  saveButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  viewListButton: { backgroundColor: '#E2E8F0', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 15, elevation: 1 },
  viewListButtonText: { color: '#333', fontSize: 16, fontWeight: 'bold' },
  categoryRowItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F0F0F0', width: '100%' },
  assignSmallBtn: { backgroundColor: '#4A7C59', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  assignSmallBtnText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
  categoryOptionItem: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F0F0F0', width: '100%', alignItems: 'flex-start' },
  categoryOptionText: { fontSize: 15, color: '#333' },
  datePickerInput: { backgroundColor: '#FFF', paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: '#DDD', height: 45, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  dateText: { color: '#000', fontWeight: 'bold', fontSize: 14 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
  dateNavBtn: { backgroundColor: '#4A7C59', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
  confirmBtn: { backgroundColor: '#4A7C59', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' }
});