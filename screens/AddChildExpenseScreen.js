import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert
} from 'react-native';

export default function AddChildExpensesScreen({ navigation, route }) {
  const user = route.params?.user;
  const userId = user?.uid || user?.UID || route.params?.uid || 15;
  const child = route.params?.child;
  const childId = child?.cid || child?.CID || child?.id || 1;

  const [schoolFee, setSchoolFee] = useState('');
  const [vanFee, setVanFee] = useState('');
  const [academyFee, setAcademyFee] = useState('');
  const [stationaryFee, setStationaryFee] = useState('');
  const [startDate, setStartDate] = useState('');
  const [repeatUntil, setRepeatUntil] = useState('');
  const [isRecurring, setIsRecurring] = useState(true);
  const [frequency, setFrequency] = useState('Monthly');

  const API_BASE = "http://192.168.43.126:5007/api";

  const handleSaveExpense = async () => {
    const sFee = parseFloat(schoolFee) || 0;
    const vFee = parseFloat(vanFee) || 0;
    const aFee = parseFloat(academyFee) || 0;
    const stFee = parseFloat(stationaryFee) || 0;

    if (sFee === 0 && vFee === 0 && aFee === 0 && stFee === 0) {
      Alert.alert('Error', 'Please enter at least one fee amount');
      return;
    }

    const totalAmount = sFee + vFee + aFee + stFee;

    const expensePayload = {
      CID: childId,
      UID: userId,
      SchoolFee: sFee,
      VanFee: vFee,
      AcademyFee: aFee,
      StationaryFee: stFee,
      TotalAmount: totalAmount,
      StartDate: startDate || 'N/A',
      RepeatUntil: repeatUntil || 'N/A',
      IsRecurring: isRecurring,
      Frequency: frequency,
      SavedAt: new Date().toLocaleDateString()
    };

    try {
      const response = await fetch(`${API_BASE}/Child/Expense`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expensePayload)
      });

      if (response.ok) {
        Alert.alert('Success', 'Child Expense Saved Successfully! ✅', [
          {
            text: 'OK',
            onPress: () => {
              navigation.navigate('ChildrenExpenseListScreen', { 
                user, 
                userId, 
                child 
              });
            }
          }
        ]);
      } else {
        Alert.alert('Error', 'Failed to save expense to server');
      }
    } catch (error) {
      console.log("Save Expense Error:", error);
      Alert.alert('Error', 'API not reachable ❌');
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
        {/* CHILD'S NAME DISPLAY */}
        <Text style={styles.label}>Child's Name</Text>
        <View style={styles.dropdownButton}>
          <Text style={styles.dropdownText}>{child?.name || child?.Name || 'Child'}</Text>
          <Text style={styles.dropdownArrow}>▼</Text>
        </View>

        <Text style={styles.sectionHeader}>Expense Details</Text>

        {/* INPUT FIELDS (Dummy values hata kar placeholder mein 'Enter amount' kar diya hai) */}
        <View style={styles.rowContainer}>
          <View style={styles.halfInputContainer}>
            <Text style={styles.inputSubLabel}>School Fee (Amount)</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter amount"
              placeholderTextColor="#888"
              keyboardType="numeric"
              value={schoolFee}
              onChangeText={setSchoolFee}
            />
          </View>

          <View style={styles.halfInputContainer}>
            <Text style={styles.inputSubLabel}>Van Fee (Amount)</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter amount"
              placeholderTextColor="#888"
              keyboardType="numeric"
              value={vanFee}
              onChangeText={setVanFee}
            />
          </View>
        </View>

        <View style={styles.rowContainer}>
          <View style={styles.halfInputContainer}>
            <Text style={styles.inputSubLabel}>Academy Fee (Amount)</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter amount"
              placeholderTextColor="#888"
              keyboardType="numeric"
              value={academyFee}
              onChangeText={setAcademyFee}
            />
          </View>

          <View style={styles.halfInputContainer}>
            <Text style={styles.inputSubLabel}>Stationary & Books Fee</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter amount"
              placeholderTextColor="#888"
              keyboardType="numeric"
              value={stationaryFee}
              onChangeText={setStationaryFee}
            />
          </View>
        </View>

        {/* START DATE */}
        <Text style={styles.inputSubLabel}>Start Date</Text>
        <TextInput
          style={styles.fullInput}
          placeholder="DD/MM/YYYY"
          placeholderTextColor="#888"
          value={startDate}
          onChangeText={setStartDate}
        />

        <Text style={styles.sectionHeader}>Recurring Settings</Text>

        {/* RECURRING SWITCH */}
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Recurring Expense</Text>
          <Switch
            trackColor={{ false: "#767577", true: "#4A7C59" }}
            thumbColor={isRecurring ? "#fff" : "#f4f3f4"}
            onValueChange={setIsRecurring}
            value={isRecurring}
          />
        </View>

        {/* FREQUENCY */}
        <Text style={styles.inputSubLabel}>Frequency</Text>
        <TouchableOpacity 
          style={styles.dropdownButton}
          onPress={() => {
            setFrequency(frequency === 'Monthly' ? 'Yearly' : 'Monthly');
          }}
        >
          <Text style={styles.dropdownText}>{frequency}</Text>
          <Text style={styles.dropdownArrow}>▼</Text>
        </TouchableOpacity>

        {/* REPEAT UNTIL */}
        <Text style={styles.inputSubLabel}>Repeat Until</Text>
        <TextInput
          style={styles.fullInput}
          placeholder="DD/MM/YYYY"
          placeholderTextColor="#888"
          value={repeatUntil}
          onChangeText={setRepeatUntil}
        />

        {/* SAVE BUTTON */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSaveExpense}>
          <Text style={styles.saveButtonText}>Save & View List</Text>
        </TouchableOpacity>

        {/* VIEW ALL LIST BUTTON */}
        <TouchableOpacity style={styles.viewListButton} onPress={handleViewAllList}>
          <Text style={styles.viewListButtonText}>View All List</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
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
  rowContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  halfInputContainer: { width: '48%' },
  inputSubLabel: { fontSize: 12, color: '#555', marginBottom: 4, marginTop: 5 },
  input: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, fontSize: 14, color: '#000' },
  fullInput: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, fontSize: 14, color: '#000', marginBottom: 10 },
  dropdownButton: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  dropdownText: { fontSize: 14, color: '#333' },
  dropdownArrow: { fontSize: 10, color: '#555' },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, height: 45, marginBottom: 10 },
  switchLabel: { fontSize: 14, color: '#333' },
  saveButton: { backgroundColor: '#4A7C59', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 10, elevation: 2 },
  saveButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  viewListButton: { backgroundColor: '#E2E8F0', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 15, elevation: 1 },
  viewListButtonText: { color: '#333', fontSize: 16, fontWeight: 'bold' }
});