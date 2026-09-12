import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Modal
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Picker } from '@react-native-picker/picker';

export default function AddExpenseScreen({ navigation, route }) {
  const user = route.params?.user;
  const userId = user?.uid || user?.UID || 15; 

  const [category, setCategory] = useState('Grocery');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  
  // Custom Date States
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCalendarModal, setShowCalendarModal] = useState(false);

  const API_BASE = "http://192.168.43.126:5007/api";

  // Date Formatting Helper (YYYY-MM-DD)
  const formatDate = (dateObj) => {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const handleCategoryChange = (itemValue) => {
    if (itemValue === 'ChildrenExpenses') {
      setTimeout(() => {
        navigation.navigate('ChildrenExpense', { user });
      }, 100);
      setCategory('Grocery');
    } else if (itemValue === 'ZakatExpense') {
      setTimeout(() => {
        navigation.navigate('ZakatExpense', { user });
      }, 100);
      setCategory('Grocery');
    } else {
      setCategory(itemValue);
    }
  };

  const handleSaveExpense = async () => {
    if (!amount) {
      Alert.alert("Error", "Please fill Amount");
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/Expense`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          UID: userId,
          Category: category,
          Description: description || "",
          Amount: parseFloat(amount),
          Date: formatDate(selectedDate)
        })
      });

      if (response.ok) {
        Alert.alert("Success", "Expense Added! ✅");
        navigation.goBack();
      } else {
        Alert.alert("Error", "Server returned an error status");
      }
    } catch (error) {
      console.log("Submit Error:", error);
      Alert.alert("Error", "Connection failed! Check if your backend is running.");
    }
  };

  const changeDateDays = (days) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Add Expense</Text>
        <Text style={{color: '#fff', opacity: 0.8}}>Logging as: {user?.name || 'Amir'}</Text>
      </LinearGradient>

      <View style={styles.card}>
        <Text style={styles.label}>Expense Category</Text>
        <View style={styles.dropdownWrapper}>
          <Picker
            selectedValue={category}
            onValueChange={(itemValue) => handleCategoryChange(itemValue)}
            style={styles.picker}
            dropdownIconColor="black"
          >
            <Picker.Item label="🛒 Grocery" value="Grocery" color="#000" />
            <Picker.Item label="👶 Children Expenses (Open Screen)" value="ChildrenExpenses" color="#E53935" />
            <Picker.Item label="💰 Zakat Payment (Open Screen)" value="ZakatExpense" color="#E53935" />
            <Picker.Item label="⚡ Electricity Bill" value="Electricity" color="#000" />
            <Picker.Item label="🔥 Gas Bill" value="Gas" color="#000" />
            <Picker.Item label="💧 Water Bill" value="Water" color="#000" />
            <Picker.Item label="🏠 Rent" value="Rent" color="#000" />
            <Picker.Item label="💊 Medical" value="Medical" color="#000" />
            <Picker.Item label="⚙️ Others" value="Others" color="#000" />
          </Picker>
        </View>
      </View>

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

      {/* CLICKABLE CALENDAR INPUT FIELD */}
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

      <TouchableOpacity style={styles.button} onPress={handleSaveExpense}>
        <Text style={styles.btnText}>Save Expense</Text>
      </TouchableOpacity>

      {/* CALENDAR SELECTION MODAL */}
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
              <TouchableOpacity 
                style={styles.quickDateChip} 
                onPress={() => setSelectedDate(new Date())}
              >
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

            <TouchableOpacity 
              style={styles.confirmBtn}
              onPress={() => setShowCalendarModal(false)}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  back: { color: '#fff', fontSize: 16 },
  title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
  card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
  label: { fontSize: 14, color: '#666', marginBottom: 8 },
  input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
  dropdownWrapper: { backgroundColor: '#f9f9f9', borderRadius: 10, borderWidth: 1, borderColor: '#eee' },
  picker: { color: '#000' },
  button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  
  // Date Field Styles
  datePickerInput: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  dateText: { color: '#000', fontWeight: 'bold', fontSize: 16 },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarCard: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  dateSelectorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 10,
  },
  dateNavBtn: {
    backgroundColor: '#E53935',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: -2 },
  selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
  quickDateRow: { flexDirection: 'row', marginTop: 15, marginBottom: 20 },
  quickDateChip: {
    backgroundColor: '#FFEBEE',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#FFCDD2',
  },
  quickDateChipText: { color: '#C62828', fontSize: 12, fontWeight: '600' },
  confirmBtn: {
    backgroundColor: '#E53935',
    width: '100%',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  }
});