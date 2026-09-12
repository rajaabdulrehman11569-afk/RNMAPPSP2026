import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  ActivityIndicator,
  Modal
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Picker } from '@react-native-picker/picker';

export default function AddIncomeScreen({ navigation, route }) {
  const user = route.params?.user;
  const userId = parseInt(user?.uid || user?.UID || user?.id);

  const [incomeSource, setIncomeSource] = useState('Salary');
  const [person, setPerson] = useState('');
  const [amount, setAmount] = useState('');
  
  // Date State as Object & Modal Visibility
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCalendarModal, setShowCalendarModal] = useState(false);

  const [familyMembers, setFamilyMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE = "http://192.168.43.126:5007/api";

  // Date Format Helper (YYYY-MM-DD)
  const formatDate = (dateObj) => {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const fetchFamilyMembers = async () => {
    try {
      setLoading(true);
      // Directly byUser endpoint call kiya gaya hai taake sirf is user ke family members aayen
      const response = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
      if (response.ok) {
        const data = await response.json();
        setFamilyMembers(data);
      } else {
        console.log("Failed to load family members");
      }
    } catch (error) {
      console.log("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      if (userId) fetchFamilyMembers();
    });
    return unsubscribe;
  }, [navigation, userId]);

  const handleSaveIncome = async () => {
    if (!amount || !person || person === "") {
      Alert.alert("Error", "Please fill amount and select a person");
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/Income`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          UID: userId,
          Person_Name: person,
          Source: incomeSource,
          Amount: parseInt(amount),
          Date: formatDate(selectedDate)
        })
      });

      if (response.ok) {
        Alert.alert("Success", "Income Added ✅");
        navigation.goBack();
      } else {
        Alert.alert("Error", "Failed to save income");
      }
    } catch (error) {
      Alert.alert("Error", "Server not reachable");
    }
  };

  const changeDateDays = (days) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  return (
    <ScrollView style={styles.container}>
      
      <LinearGradient colors={['#5FBF65', '#4CAF50']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Add Income</Text>
        <Text style={{color: '#fff', opacity: 0.8}}>
          Logging as: {user?.name || user?.Name || 'Guest'}
        </Text>
      </LinearGradient>

      <View style={styles.card}>
        <Text style={styles.label}>Income Source</Text>
        <View style={styles.dropdownWrapper}>
          <Picker
            selectedValue={incomeSource}
            onValueChange={(itemValue) => setIncomeSource(itemValue)}
            style={styles.picker}
            dropdownIconColor="black"
          >
            <Picker.Item label="💰 Salary" value="Salary" />
            <Picker.Item label="💻 Freelance" value="Freelance" />
            <Picker.Item label="🎁 Gift" value="Gift" />
            <Picker.Item label="✨ Other" value="Other" />
          </Picker>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Select Family Member</Text>
        <View style={styles.dropdownWrapper}>
          {loading ? (
            <ActivityIndicator size="small" color="#4CAF50" style={{ padding: 10 }} />
          ) : (
            <Picker
              selectedValue={person}
              onValueChange={(itemValue) => setPerson(itemValue)}
              style={styles.picker}
              dropdownIconColor="black"
            >
              <Picker.Item label="-- Choose Member --" value="" color="#999" />
              
              <Picker.Item
                label="You"
                value={user?.name || user?.Name || 'You'}
                color="#000"
              />

              {familyMembers.map((member, index) => (
                <Picker.Item
                  key={index}
                  label={`${member.Name || member.name} (${member.Relationship || member.relationship})`}
                  value={member.Name || member.name}
                  color="#000"
                />
              ))}
            </Picker>
          )}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Amount (Rs)</Text>
        <TextInput
          placeholder="Enter Amount"
          placeholderTextColor="#999"
          keyboardType="numeric"
          style={styles.input}
          value={amount}
          onChangeText={setAmount}
        />
      </View>

      {/* CLICKABLE CALENDAR FIELD */}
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

      <TouchableOpacity style={styles.button} onPress={handleSaveIncome}>
        <Text style={styles.btnText}>Save Income</Text>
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
  header: { padding: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  back: { color: '#fff', fontSize: 16 },
  title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 10 },
  card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
  label: { fontSize: 15, fontWeight: 'bold', marginBottom: 8, color: '#444' },
  input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#ddd', color: '#000', fontWeight: 'bold' },
  dropdownWrapper: { backgroundColor: '#f9f9f9', borderRadius: 10, borderWidth: 1, borderColor: '#ddd' },
  picker: { color: '#000', width: '100%' },
  button: { backgroundColor: '#34C759', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  
  // Date Field Styles
  datePickerInput: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  dateText: { color: '#000', fontWeight: 'bold', fontSize: 15 },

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
    backgroundColor: '#4CAF50',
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
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  quickDateChipText: { color: '#2E7D32', fontSize: 12, fontWeight: '600' },
  confirmBtn: {
    backgroundColor: '#4CAF50',
    width: '100%',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  }
});