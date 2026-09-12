// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   SafeAreaView,
//   Modal
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { Picker } from '@react-native-picker/picker';

// export default function ZakatExpenseScreen({ navigation }) {
//   // Form States
//   const [expenseCategory, setExpenseCategory] = useState('Zakat Payment');
//   const [zakatType, setZakatType] = useState('Gold Zakat'); // Options: 'Gold Zakat', 'Silver Zakat', 'Cash Zakat'
//   const [goldCarat, setGoldCarat] = useState('24');
//   const [weightOrAmount, setWeightOrAmount] = useState('50'); // Weight in Grams OR Cash in PKR
//   const [unitRate, setUnitRate] = useState('30000'); // Rate per Gram
//   const [notes, setNotes] = useState('Annual Zakat Payment');

//   // Calendar States
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);

//   // Date Format Helper
//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const changeDateDays = (days) => {
//     const newDate = new Date(selectedDate);
//     newDate.setDate(newDate.getDate() + days);
//     setSelectedDate(newDate);
//   };

//   // --- NISAB & ZAKAT LOGIC ---
//   const valInput = parseFloat(weightOrAmount) || 0;
//   const valRate = parseFloat(unitRate) || 0;

//   // Nisab Threshold Constants (Grams)
//   const GOLD_NISAB_GRAMS = 87.48;   // 7.5 Tola
//   const SILVER_NISAB_GRAMS = 612.36; // 52.5 Tola

//   let totalValue = 0;
//   let isSahibENisab = false;
//   let nisabThresholdText = '';

//   if (zakatType === 'Gold Zakat') {
//     totalValue = valInput * valRate;
//     isSahibENisab = valInput >= GOLD_NISAB_GRAMS;
//     nisabThresholdText = `Gold Nisab is 87.48g (7.5 Tola). You entered: ${valInput}g`;
//   } else if (zakatType === 'Silver Zakat') {
//     totalValue = valInput * valRate;
//     isSahibENisab = valInput >= SILVER_NISAB_GRAMS;
//     nisabThresholdText = `Silver Nisab is 612.36g (52.5 Tola). You entered: ${valInput}g`;
//   } else {
//     // Cash Zakat: Compare total cash against Silver Nisab value
//     totalValue = valInput; // Here valInput is total cash in PKR
//     const cashNisabThresholdPKR = SILVER_NISAB_GRAMS * valRate; // valRate = Silver Rate per Gram
//     isSahibENisab = valRate > 0 ? totalValue >= cashNisabThresholdPKR : true;
//     nisabThresholdText = `Cash Nisab Threshold: ~${cashNisabThresholdPKR.toLocaleString()} PKR`;
//   }

//   const zakatAmount = isSahibENisab ? totalValue * 0.025 : 0;

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        
//         {/* HEADER */}
//         <View style={styles.header}>
//           <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
//             <Icon name="chevron-left" size={24} color="#fff" />
//             <Text style={styles.backText}>Back</Text>
//           </TouchableOpacity>

//           <View style={styles.headerContent}>
//             <View style={styles.headerIconContainer}>
//               <Icon name="hand-holding-usd" size={26} color="#E54D4D" />
//             </View>
//             <View>
//               <Text style={styles.headerTitle}>Zakat Calculator</Text>
//               <Text style={styles.headerSubtitle}>Calculate & record your Zakat</Text>
//             </View>
//           </View>
//         </View>

//         {/* FORM */}
//         <View style={styles.form}>
//           <Text style={styles.label}>Expense Category</Text>
//           <View style={styles.inputCard}>
//             <Icon name="account-cash-outline" size={20} color="#555" style={styles.fieldIcon} />
//             <View style={styles.pickerWrapper}>
//               <Picker selectedValue={expenseCategory} onValueChange={setExpenseCategory} style={styles.picker}>
//                 <Picker.Item label="Zakat Payment" value="Zakat Payment" />
//               </Picker>
//             </View>
//           </View>

//           <Text style={styles.label}>Zakat Category</Text>
//           <View style={styles.inputCard}>
//             <Icon name="gold" size={20} color="#DAA520" style={styles.fieldIcon} />
//             <View style={styles.pickerWrapper}>
//               <Picker selectedValue={zakatType} onValueChange={setZakatType} style={styles.picker}>
//                 <Picker.Item label="Gold Zakat" value="Gold Zakat" />
//                 <Picker.Item label="Silver Zakat" value="Silver Zakat" />
//                 <Picker.Item label="Cash Zakat" value="Cash Zakat" />
//               </Picker>
//             </View>
//           </View>

//           {zakatType === 'Gold Zakat' && (
//             <>
//               <Text style={styles.label}>Gold Purity (Carat)</Text>
//               <View style={styles.inputCard}>
//                 <Icon name="diamond-stone" size={20} color="#555" style={styles.fieldIcon} />
//                 <View style={styles.pickerWrapper}>
//                   <Picker selectedValue={goldCarat} onValueChange={setGoldCarat} style={styles.picker}>
//                     <Picker.Item label="24K" value="24" />
//                     <Picker.Item label="22K" value="22" />
//                     <Picker.Item label="21K" value="21" />
//                     <Picker.Item label="18K" value="18" />
//                   </Picker>
//                 </View>
//               </View>
//             </>
//           )}

//           <Text style={styles.label}>
//             {zakatType === 'Cash Zakat' ? 'Total Cash Amount' : `${zakatType.split(' ')[0]} Weight (Gram)`}
//           </Text>
//           <View style={styles.inputCard}>
//             <Icon name="scale-balance" size={20} color="#555" style={styles.fieldIcon} />
//             <TextInput
//               style={styles.textInput}
//               value={weightOrAmount}
//               onChangeText={setWeightOrAmount}
//               keyboardType="numeric"
//             />
//             <View style={styles.badge}>
//               <Text style={styles.badgeText}>{zakatType === 'Cash Zakat' ? 'PKR' : 'g'}</Text>
//             </View>
//           </View>

//           <Text style={styles.label}>
//             {zakatType === 'Cash Zakat' ? 'Current Silver Rate / Gram (for Nisab)' : `Current ${zakatType.split(' ')[0]} Rate (per Gram)`}
//           </Text>
//           <View style={styles.inputCard}>
//             <Icon name="coins" size={20} color="#555" style={styles.fieldIcon} />
//             <TextInput
//               style={styles.textInput}
//               value={unitRate}
//               onChangeText={setUnitRate}
//               keyboardType="numeric"
//             />
//             <View style={styles.badge}>
//               <Text style={styles.badgeText}>PKR</Text>
//             </View>
//           </View>

//           {/* DYNAMIC SAHIB-E-NISAB STATUS BANNER */}
//           <View style={[styles.statusBox, isSahibENisab ? styles.eligibleBox : styles.ineligibleBox]}>
//             <Icon 
//               name={isSahibENisab ? "check-circle-outline" : "alert-circle-outline"} 
//               size={22} 
//               color={isSahibENisab ? "#2E7D32" : "#C62828"} 
//               style={{ marginRight: 8 }} 
//             />
//             <View style={{ flex: 1 }}>
//               <Text style={[styles.statusTitle, { color: isSahibENisab ? "#2E7D32" : "#C62828" }]}>
//                 {isSahibENisab ? "Sahib-e-Nisab (Zakat Applicable)" : "Not Sahib-e-Nisab (No Zakat Due)"}
//               </Text>
//               <Text style={styles.statusSub}>{nisabThresholdText}</Text>
//             </View>
//           </View>

//           <Text style={styles.label}>Total Assets Value</Text>
//           <View style={[styles.inputCard, styles.readOnlyCard]}>
//             <Icon name="cash-multiple" size={20} color="#555" style={styles.fieldIcon} />
//             <Text style={styles.readOnlyText}>{totalValue ? totalValue.toLocaleString() : '0'}</Text>
//             <View style={styles.badge}>
//               <Text style={styles.badgeText}>PKR</Text>
//             </View>
//           </View>

//           <Text style={styles.label}>Calculated Zakat Amount (2.5%)</Text>
//           <View style={[styles.inputCard, styles.readOnlyCard]}>
//             <Icon name="calculator" size={20} color="#555" style={styles.fieldIcon} />
//             <Text style={styles.readOnlyText}>{zakatAmount ? zakatAmount.toLocaleString() : '0'}</Text>
//             <View style={styles.badge}>
//               <Text style={styles.badgeText}>PKR</Text>
//             </View>
//           </View>

//           {/* CALENDAR FIELD */}
//           <Text style={styles.label}>Date</Text>
//           <TouchableOpacity 
//             style={styles.inputCard} 
//             activeOpacity={0.7}
//             onPress={() => setShowCalendarModal(true)}
//           >
//             <Icon name="calendar-month-outline" size={20} color="#555" style={styles.fieldIcon} />
//             <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//             <Icon name="calendar-blank-outline" size={18} color="#555" />
//           </TouchableOpacity>

//           <Text style={styles.label}>Notes (Optional)</Text>
//           <View style={styles.inputCard}>
//             <Icon name="file-document-outline" size={20} color="#555" style={styles.fieldIcon} />
//             <TextInput style={styles.textInput} value={notes} onChangeText={setNotes} />
//           </View>

//           <TouchableOpacity style={styles.saveBtn} activeOpacity={0.8}>
//             <Icon name="content-save-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
//             <Text style={styles.saveBtnText}>Save Zakat Expense</Text>
//           </TouchableOpacity>

//         </View>

//         {/* MODAL */}
//         <Modal
//           visible={showCalendarModal}
//           transparent={true}
//           animationType="fade"
//           onRequestClose={() => setShowCalendarModal(false)}
//         >
//           <View style={styles.modalOverlay}>
//             <View style={styles.calendarCard}>
//               <Text style={styles.modalTitle}>Select Date</Text>
//               <View style={styles.dateSelectorRow}>
//                 <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(-1)}>
//                   <Text style={styles.navBtnText}>‹</Text>
//                 </TouchableOpacity>
//                 <View style={{ alignItems: 'center' }}>
//                   <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//                   <Text style={{ color: '#777', fontSize: 12 }}>
//                     {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
//                   </Text>
//                 </View>
//                 <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
//                   <Text style={styles.navBtnText}>›</Text>
//                 </TouchableOpacity>
//               </View>
//               <View style={styles.quickDateRow}>
//                 <TouchableOpacity style={styles.quickDateChip} onPress={() => setSelectedDate(new Date())}>
//                   <Text style={styles.quickDateChipText}>Today</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity 
//                   style={styles.quickDateChip} 
//                   onPress={() => {
//                     const yesterday = new Date();
//                     yesterday.setDate(yesterday.getDate() - 1);
//                     setSelectedDate(yesterday);
//                   }}
//                 >
//                   <Text style={styles.quickDateChipText}>Yesterday</Text>
//                 </TouchableOpacity>
//               </View>
//               <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowCalendarModal(false)}>
//                 <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </Modal>

//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F7F8FA' },
//   header: { backgroundColor: '#E54D4D', paddingTop: 15, paddingBottom: 25, paddingHorizontal: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
//   backBtn: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
//   backText: { color: '#fff', fontSize: 16, marginLeft: 2 },
//   headerContent: { flexDirection: 'row', alignItems: 'center' },
//   headerIconContainer: { width: 46, height: 46, borderRadius: 12, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
//   headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   headerSubtitle: { color: '#FFEAEA', fontSize: 13, marginTop: 2 },
//   form: { paddingHorizontal: 20, paddingTop: 10 },
//   label: { fontSize: 13, color: '#666', fontWeight: '600', marginTop: 12, marginBottom: 6 },
//   inputCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, height: 48, paddingHorizontal: 12 },
//   readOnlyCard: { backgroundColor: '#EDF2F7', borderColor: '#CBD5E0' },
//   fieldIcon: { marginRight: 8 },
//   pickerWrapper: { flex: 1, justifyContent: 'center' },
//   picker: { color: '#2D3748', marginLeft: -10 },
//   textInput: { flex: 1, color: '#2D3748', fontSize: 14, fontWeight: '500' },
//   dateText: { flex: 1, color: '#2D3748', fontSize: 14, fontWeight: '500' },
//   readOnlyText: { flex: 1, color: '#4A5568', fontSize: 14, fontWeight: '600' },
//   badge: { backgroundColor: '#F1F5F9', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, borderWidth: 1, borderColor: '#E2E8F0' },
//   badgeText: { color: '#64748B', fontSize: 12, fontWeight: '600' },
  
//   // Status Card Styling
//   statusBox: { flexDirection: 'row', alignItems: 'center', marginTop: 14, marginBottom: 4, padding: 12, borderRadius: 10, borderWidth: 1 },
//   eligibleBox: { backgroundColor: '#E8F5E9', borderColor: '#A5D6A7' },
//   ineligibleBox: { backgroundColor: '#FFEBEE', borderColor: '#FFCDD2' },
//   statusTitle: { fontSize: 13, fontWeight: 'bold' },
//   statusSub: { fontSize: 11, color: '#555', marginTop: 2 },

//   saveBtn: { backgroundColor: '#E54D4D', height: 48, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 25, elevation: 2 },
//   saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
//   calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
//   dateNavBtn: { backgroundColor: '#E54D4D', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: -2 },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   quickDateRow: { flexDirection: 'row', marginTop: 15, marginBottom: 20 },
//   quickDateChip: { backgroundColor: '#FFEBEE', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, marginHorizontal: 5, borderWidth: 1, borderColor: '#FFCDD2' },
//   quickDateChipText: { color: '#C62828', fontSize: 12, fontWeight: '600' },
//   confirmBtn: { backgroundColor: '#E54D4D', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' }
// });

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Modal,
  Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Picker } from '@react-native-picker/picker';

export default function ZakatExpenseScreen({ navigation, route }) {
  const user = route.params?.user;
  
  // Safely extract userId across different casing options
  const userId = user ? (user.UID || user.uid || user.id) : null;

  // Form States
  const [expenseCategory, setExpenseCategory] = useState('Zakat Payment');
  
  // Balance & Asset States
  const [remainingBalance, setRemainingBalance] = useState('0');
  const [cashAmount, setCashAmount] = useState('');
  const [goldWeight, setGoldWeight] = useState('');
  const [goldCaret, setGoldCaret] = useState('24'); 
  const [silverWeight, setSilverWeight] = useState('');

  // Unit Rates per Gram
  const [goldRate, setGoldRate] = useState('25000'); 
  const [silverRate, setSilverRate] = useState('3000'); 

  const [notes, setNotes] = useState('Annual Zakat Payment');

  // Calendar States
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCalendarModal, setShowCalendarModal] = useState(false);

  const API_BASE = "http://192.168.43.126:5007/api";

  // Fetch user remaining balance
  useEffect(() => {
    if (!userId) {
      console.log("⚠️ UserId not found in route params:", route.params);
      return;
    }

    console.log(`Fetching balance for UID: ${userId}`);

    fetch(`${API_BASE}/Users/GetBalance/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("API Balance Response:", data);
        // Check for RemainingBalance or remainingBalance property
        const balance = data.RemainingBalance !== undefined ? data.RemainingBalance : (data.remainingBalance !== undefined ? data.remainingBalance : 0);
        
        const balanceStr = balance.toString();
        setRemainingBalance(balanceStr);
        setCashAmount(balanceStr); // Auto-fill cash input
      })
      .catch((err) => console.log("Failed to load balance:", err));
  }, [userId]);

  // Date Format Helper
  const formatDate = (dateObj) => {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const changeDateDays = (days) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  // --- COMPREHENSIVE CARET-BASED NISAB & ZAKAT LOGIC ---
  const cashVal = parseFloat(cashAmount) || 0;
  const goldW = parseFloat(goldWeight) || 0;
  const silverW = parseFloat(silverWeight) || 0;
  const caret = parseFloat(goldCaret) || 24;

  const gRate = parseFloat(goldRate) || 0;
  const sRate = parseFloat(silverRate) || 0;

  const GOLD_NISAB_GRAMS = 87.48;   
  const SILVER_NISAB_GRAMS = 612.36; 

  const equivalent24kGoldWeight = (goldW * caret) / 24;

  const totalGoldValue = goldW * gRate * (caret / 24);
  const totalSilverValue = silverW * sRate;
  const totalAssetsValue = cashVal + totalGoldValue + totalSilverValue;

  const silverNisabThresholdPKR = SILVER_NISAB_GRAMS * sRate;

  const isSahibENisab = 
    (equivalent24kGoldWeight >= GOLD_NISAB_GRAMS) || 
    (silverW >= SILVER_NISAB_GRAMS) || 
    (totalAssetsValue >= silverNisabThresholdPKR);

  const zakatAmount = isSahibENisab ? totalAssetsValue * 0.025 : 0;

  const handleSaveZakat = async () => {
    if (!isSahibENisab) {
      Alert.alert("Not Eligible", "Your total assets are below the Nisab threshold. Zakat is not obligatory.");
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/Expense`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          UID: userId,
          Category: expenseCategory,
          Amount: zakatAmount,
          Date: formatDate(selectedDate),
          Notes: `${notes} (Assets: ${Math.round(totalAssetsValue)} PKR)`
        })
      });

      if (response.ok) {
        Alert.alert("Success", "Zakat Expense Saved Successfully ✅");
        navigation.goBack();
      } else {
        Alert.alert("Error", "Failed to save Zakat expense");
      }
    } catch (error) {
      Alert.alert("Error", "Server not reachable");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
            <Icon name="chevron-left" size={24} color="#fff" />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <View style={styles.headerIconContainer}>
              <Icon name="hand-holding-usd" size={26} color="#E54D4D" />
            </View>
            <View>
              <Text style={styles.headerTitle}>Zakat Calculator</Text>
              <Text style={styles.headerSubtitle}>Calculate & record your Zakat</Text>
            </View>
          </View>
        </View>

        {/* FORM */}
        <View style={styles.form}>
          <Text style={styles.label}>Expense Category</Text>
          <View style={styles.inputCard}>
            <Icon name="account-cash-outline" size={20} color="#555" style={styles.fieldIcon} />
            <View style={styles.pickerWrapper}>
              <Picker selectedValue={expenseCategory} onValueChange={setExpenseCategory} style={styles.picker}>
                <Picker.Item label="Zakat Payment" value="Zakat Payment" />
              </Picker>
            </View>
          </View>

          {/* CASH INPUT WITH REMAINING BALANCE INFO */}
          <View style={styles.labelRow}>
            <Text style={styles.label}>Cash Amount to Count (PKR)</Text>
            <Text style={styles.subLabelInfo}>Remaining Balance: Rs. {parseFloat(remainingBalance || 0).toLocaleString()}</Text>
          </View>
          
          <View style={styles.inputCard}>
            <Icon name="cash" size={20} color="#555" style={styles.fieldIcon} />
            <TextInput
              style={styles.textInput}
              placeholder="e.g. 50000"
              placeholderTextColor="#999"
              value={cashAmount}
              onChangeText={setCashAmount}
              keyboardType="numeric"
            />
            <TouchableOpacity 
              style={styles.useBalanceBtn} 
              onPress={() => setCashAmount(remainingBalance)}
            >
              <Text style={styles.useBalanceText}>Use Balance</Text>
            </TouchableOpacity>
            <View style={[styles.badge, { marginLeft: 6 }]}><Text style={styles.badgeText}>PKR</Text></View>
          </View>

          {/* GOLD INPUT & CARET DROPDOWN */}
          <Text style={styles.label}>Gold Weight (Grams)</Text>
          <View style={styles.inputCard}>
            <Icon name="gold" size={20} color="#DAA520" style={styles.fieldIcon} />
            <TextInput
              style={styles.textInput}
              placeholder="e.g. 10 (leave 0 if none)"
              placeholderTextColor="#999"
              value={goldWeight}
              onChangeText={setGoldWeight}
              keyboardType="numeric"
            />
            <View style={styles.badge}><Text style={styles.badgeText}>g</Text></View>
          </View>

          <Text style={styles.label}>Gold Purity (Caret)</Text>
          <View style={styles.inputCard}>
            <Icon name="certificate-outline" size={20} color="#555" style={styles.fieldIcon} />
            <View style={styles.pickerWrapper}>
              <Picker selectedValue={goldCaret} onValueChange={setGoldCaret} style={styles.picker}>
                <Picker.Item label="24 Karat (Pure Gold)" value="24" />
                <Picker.Item label="22 Karat" value="22" />
                <Picker.Item label="21 Karat" value="21" />
                <Picker.Item label="18 Karat" value="18" />
              </Picker>
            </View>
          </View>

          <Text style={styles.label}>Gold Rate per Gram (PKR)</Text>
          <View style={styles.inputCard}>
            <Icon name="coins" size={20} color="#555" style={styles.fieldIcon} />
            <TextInput
              style={styles.textInput}
              value={goldRate}
              onChangeText={setGoldRate}
              keyboardType="numeric"
            />
            <View style={styles.badge}><Text style={styles.badgeText}>PKR</Text></View>
          </View>

          {/* SILVER INPUT */}
          <Text style={styles.label}>Silver Weight (Grams)</Text>
          <View style={styles.inputCard}>
            <Icon name="ring" size={20} color="#718096" style={styles.fieldIcon} />
            <TextInput
              style={styles.textInput}
              placeholder="e.g. 100 (leave 0 if none)"
              placeholderTextColor="#999"
              value={silverWeight}
              onChangeText={setSilverWeight}
              keyboardType="numeric"
            />
            <View style={styles.badge}><Text style={styles.badgeText}>g</Text></View>
          </View>

          <Text style={styles.label}>Silver Rate per Gram (PKR)</Text>
          <View style={styles.inputCard}>
            <Icon name="coins" size={20} color="#555" style={styles.fieldIcon} />
            <TextInput
              style={styles.textInput}
              value={silverRate}
              onChangeText={setSilverRate}
              keyboardType="numeric"
            />
            <View style={styles.badge}><Text style={styles.badgeText}>PKR</Text></View>
          </View>

          {/* STATUS BANNER */}
          <View style={[styles.statusBox, isSahibENisab ? styles.eligibleBox : styles.ineligibleBox]}>
            <Icon 
              name={isSahibENisab ? "check-circle-outline" : "alert-circle-outline"} 
              size={22} 
              color={isSahibENisab ? "#2E7D32" : "#C62828"} 
              style={{ marginRight: 8 }} 
            />
            <View style={{ flex: 1 }}>
              <Text style={[styles.statusTitle, { color: isSahibENisab ? "#2E7D32" : "#C62828" }]}>
                {isSahibENisab ? "Sahib-e-Nisab (Zakat Applicable)" : "Not Sahib-e-Nisab (No Zakat Due)"}
              </Text>
              <Text style={styles.statusSub}>
                {isSahibENisab 
                  ? "Your combined assets cross the required Nisab threshold." 
                  : `Silver Nisab threshold is ~${Math.round(silverNisabThresholdPKR).toLocaleString()} PKR.`}
              </Text>
            </View>
          </View>

          <Text style={styles.label}>Total Assets Value</Text>
          <View style={[styles.inputCard, styles.readOnlyCard]}>
            <Icon name="cash-multiple" size={20} color="#555" style={styles.fieldIcon} />
            <Text style={styles.readOnlyText}>{totalAssetsValue ? Math.round(totalAssetsValue).toLocaleString() : '0'}</Text>
            <View style={styles.badge}><Text style={styles.badgeText}>PKR</Text></View>
          </View>

          <Text style={styles.label}>Calculated Zakat Amount (2.5%)</Text>
          <View style={[styles.inputCard, styles.readOnlyCard]}>
            <Icon name="calculator" size={20} color="#555" style={styles.fieldIcon} />
            <Text style={styles.readOnlyText}>{zakatAmount ? Math.round(zakatAmount).toLocaleString() : '0'}</Text>
            <View style={styles.badge}><Text style={styles.badgeText}>PKR</Text></View>
          </View>

          {/* CALENDAR FIELD */}
          <Text style={styles.label}>Date</Text>
          <TouchableOpacity 
            style={styles.inputCard} 
            activeOpacity={0.7}
            onPress={() => setShowCalendarModal(true)}
          >
            <Icon name="calendar-month-outline" size={20} color="#555" style={styles.fieldIcon} />
            <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
            <Icon name="calendar-blank-outline" size={18} color="#555" />
          </TouchableOpacity>

          <Text style={styles.label}>Notes (Optional)</Text>
          <View style={styles.inputCard}>
            <Icon name="file-document-outline" size={20} color="#555" style={styles.fieldIcon} />
            <TextInput style={styles.textInput} value={notes} onChangeText={setNotes} />
          </View>

          <TouchableOpacity 
            style={[styles.saveBtn, !isSahibENisab && { backgroundColor: '#A0AEC0' }]} 
            activeOpacity={0.8}
            onPress={handleSaveZakat}
          >
            <Icon name="content-save-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.saveBtnText}>Save Zakat Expense</Text>
          </TouchableOpacity>

        </View>

        {/* MODAL */}
        <Modal
          visible={showCalendarModal}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowCalendarModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.calendarCard}>
              <Text style={styles.modalTitle}>Select Date</Text>
              <View style={styles.dateSelectorRow}>
                <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(-1)}>
                  <Text style={styles.navBtnText}>‹</Text>
                </TouchableOpacity>
                <View style={{ alignItems: 'center' }}>
                  <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
                  <Text style={{ color: '#777', fontSize: 12 }}>
                    {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
                  </Text>
                </View>
                <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
                  <Text style={styles.navBtnText}>›</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.quickDateRow}>
                <TouchableOpacity style={styles.quickDateChip} onPress={() => setSelectedDate(new Date())}>
                  <Text style={styles.quickDateChipText}>Today</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.quickDateChip} 
                  onPress={() => {
                    const yesterday = new Date();
                    yesterday.setDate(yesterday.getDate() - 1);
                    setSelectedDate(yesterday);
                  }}
                >
                  <Text style={styles.quickDateChipText}>Yesterday</Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowCalendarModal(false)}>
                <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  header: { backgroundColor: '#E54D4D', paddingTop: 15, paddingBottom: 25, paddingHorizontal: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  backBtn: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  backText: { color: '#fff', fontSize: 16, marginLeft: 2 },
  headerContent: { flexDirection: 'row', alignItems: 'center' },
  headerIconContainer: { width: 46, height: 46, borderRadius: 12, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  headerSubtitle: { color: '#FFEAEA', fontSize: 13, marginTop: 2 },
  form: { paddingHorizontal: 20, paddingTop: 10 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, marginBottom: 6 },
  label: { fontSize: 13, color: '#666', fontWeight: '600', marginTop: 12, marginBottom: 6 },
  subLabelInfo: { fontSize: 11, color: '#E54D4D', fontWeight: '600' },
  inputCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, height: 48, paddingHorizontal: 12 },
  readOnlyCard: { backgroundColor: '#EDF2F7', borderColor: '#CBD5E0' },
  fieldIcon: { marginRight: 8 },
  pickerWrapper: { flex: 1, justifyContent: 'center' },
  picker: { color: '#2D3748', marginLeft: -10 },
  textInput: { flex: 1, color: '#2D3748', fontSize: 14, fontWeight: '500' },
  dateText: { flex: 1, color: '#2D3748', fontSize: 14, fontWeight: '500' },
  readOnlyText: { flex: 1, color: '#4A5568', fontSize: 14, fontWeight: '600' },
  useBalanceBtn: { backgroundColor: '#FFF0F0', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, borderWidth: 1, borderColor: '#FFCDD2', marginRight: 4 },
  useBalanceText: { color: '#E54D4D', fontSize: 11, fontWeight: 'bold' },
  badge: { backgroundColor: '#F1F5F9', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, borderWidth: 1, borderColor: '#E2E8F0' },
  badgeText: { color: '#64748B', fontSize: 12, fontWeight: '600' },
  
  statusBox: { flexDirection: 'row', alignItems: 'center', marginTop: 14, marginBottom: 4, padding: 12, borderRadius: 10, borderWidth: 1 },
  eligibleBox: { backgroundColor: '#E8F5E9', borderColor: '#A5D6A7' },
  ineligibleBox: { backgroundColor: '#FFEBEE', borderColor: '#FFCDD2' },
  statusTitle: { fontSize: 13, fontWeight: 'bold' },
  statusSub: { fontSize: 11, color: '#555', marginTop: 2 },

  saveBtn: { backgroundColor: '#E54D4D', height: 48, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 25, elevation: 2 },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
  dateNavBtn: { backgroundColor: '#E54D4D', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: -2 },
  selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
  quickDateRow: { flexDirection: 'row', marginTop: 15, marginBottom: 20 },
  quickDateChip: { backgroundColor: '#FFEBEE', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, marginHorizontal: 5, borderWidth: 1, borderColor: '#FFCDD2' },
  quickDateChipText: { color: '#C62828', fontSize: 12, fontWeight: '600' },
  confirmBtn: { backgroundColor: '#E54D4D', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' }
});