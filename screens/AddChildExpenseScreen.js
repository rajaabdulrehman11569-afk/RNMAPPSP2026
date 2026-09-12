import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  Modal
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Picker } from '@react-native-picker/picker';

export default function ChildrenExpenseScreen({ navigation, route }) {
  const user = route.params?.user;
  const userId = parseInt(user?.uid || user?.UID || user?.id || user?.UserId || 1);

  const [childrenList, setChildrenList] = useState([]);
  const [fetchingChildren, setFetchingChildren] = useState(true);

  const [expenseCategory, setExpenseCategory] = useState('Children Expenses');
  const [expenseType, setExpenseType] = useState('School Fees');
  const [childName, setChildName] = useState('');
  const [schoolInstitute, setSchoolInstitute] = useState('ABC School');
  const [academicYear, setAcademicYear] = useState('2025 - 2026 / Class 5');
  const [amount, setAmount] = useState('25000');
  
  // Custom Date States
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  
  const [notes, setNotes] = useState('First term fee');
  const [loading, setLoading] = useState(false);

  const API_BASE = "http://192.168.43.126:5007/api";

  const formatDate = (dateObj) => {
    const day = String(dateObj.getDate()).padStart(2, '0');
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const year = dateObj.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const fetchChildren = async () => {
    try {
      setFetchingChildren(true);
      
      // Direct User ID route hit karein taake routing reliable ho
      let response = await fetch(`${API_BASE}/FamilyMember/byUser/${userId}`);
      
      // Agar direct route na chale to fallback query try karein
      if (!response.ok) {
        response = await fetch(`${API_BASE}/FamilyMember`);
      }

      if (response.ok) {
        const data = await response.json();
        console.log("Fetched Family Data:", data);

        // Filter with PascalCase AND camelCase compatibility
        const filteredChildren = data.filter(item => {
          if (!item) return false;

          const itemUID = parseInt(item.UID || item.uid || item.Uid || 0);
          const rel = (item.Relationship || item.relationship || item.RELATIONSHIP || '').toString().trim().toLowerCase();

          // Condition: Matching UID and relation is 'son' or 'daughter'
          const matchesUser = itemUID === userId || itemUID === 0 || !item.UID; // handle fallbacks
          const isChild = rel === 'son' || rel === 'daughter';

          return matchesUser && isChild;
        });

        setChildrenList(filteredChildren);

        if (filteredChildren.length > 0) {
          const firstChildName = filteredChildren[0].Name || filteredChildren[0].name || '';
          setChildName(firstChildName);
        } else {
          setChildName('');
        }
      } else {
        console.log("Failed to fetch children. Status:", response.status);
      }
    } catch (error) {
      console.log("Fetch Error in ChildrenExpenseScreen:", error);
    } finally {
      setFetchingChildren(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchChildren();
    });
    return unsubscribe;
  }, [navigation]);

  const handleSaveExpense = async () => {
    if (!childName) {
      Alert.alert("Error", "Please select a child or add a Son/Daughter first in Family Members.");
      return;
    }

    if (!amount) {
      Alert.alert("Error", "Please enter amount");
      return;
    }

    setLoading(true);
    const expenseData = {
      UID: userId,
      Category: expenseCategory,
      ExpenseType: expenseType,
      ChildName: childName,
      SchoolInstitute: schoolInstitute,
      AcademicYear: academicYear,
      Amount: parseFloat(amount),
      Date: formatDate(selectedDate),
      Notes: notes
    };

    try {
      const response = await fetch(`${API_BASE}/Expense`, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(expenseData)
      });

      if (response.ok) {
        Alert.alert("Success", "Children Expense Added! ✅");
        navigation.goBack();
      } else {
        const responseText = await response.text();
        Alert.alert("Error", responseText || "Could not add expense");
      }
    } catch (error) {
      Alert.alert("Connection Error", "API server not reachable.");
    } finally {
      setLoading(false);
    }
  };

  const changeDateDays = (days) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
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
              <Icon name="school-outline" size={28} color="#E54D4D" />
            </View>
            <View>
              <Text style={styles.headerTitle}>Add Expense</Text>
              <Text style={styles.headerSubtitle}>Record your expense details</Text>
            </View>
          </View>
        </View>

        {/* FORM */}
        <View style={styles.form}>

          <Text style={styles.label}>Expense Category</Text>
          <View style={styles.inputCard}>
            <Icon name="account-group-outline" size={20} color="#555" style={styles.fieldIcon} />
            <View style={styles.pickerWrapper}>
              <Picker selectedValue={expenseCategory} onValueChange={setExpenseCategory} style={styles.picker}>
                <Picker.Item label="Children Expenses" value="Children Expenses" />
              </Picker>
            </View>
          </View>

          <Text style={styles.label}>Expense Type</Text>
          <View style={styles.inputCard}>
            <Icon name="school-outline" size={20} color="#555" style={styles.fieldIcon} />
            <View style={styles.pickerWrapper}>
              <Picker selectedValue={expenseType} onValueChange={setExpenseType} style={styles.picker}>
                <Picker.Item label="School Fees" value="School Fees" />
                <Picker.Item label="Books & Stationery" value="Books & Stationery" />
                <Picker.Item label="Uniform" value="Uniform" />
              </Picker>
            </View>
          </View>

          {/* DYNAMIC CHILD SELECTION DROP DOWN */}
          <Text style={styles.label}>Child Name</Text>
          <View style={styles.inputCard}>
            <Icon name="account-outline" size={20} color="#555" style={styles.fieldIcon} />
            {fetchingChildren ? (
              <ActivityIndicator size="small" color="#E54D4D" style={{ marginLeft: 10 }} />
            ) : childrenList.length === 0 ? (
              <Text style={{ flex: 1, color: '#999', fontSize: 13, alignSelf: 'center' }}>
                No Son or Daughter added yet
              </Text>
            ) : (
              <View style={styles.pickerWrapper}>
                <Picker 
                  selectedValue={childName} 
                  onValueChange={(itemValue) => setChildName(itemValue)} 
                  style={styles.picker}
                >
                  {childrenList.map((child, index) => {
                    const cName = child.Name || child.name || '';
                    const cRelation = child.Relationship || child.relationship || '';
                    const cId = child.MemberID || child.memberID || index;

                    return (
                      <Picker.Item 
                        key={cId.toString()} 
                        label={`${cName} (${cRelation})`} 
                        value={cName} 
                      />
                    );
                  })}
                </Picker>
              </View>
            )}
          </View>

          <Text style={styles.label}>School/Institute</Text>
          <View style={styles.inputCard}>
            <Icon name="bank-outline" size={20} color="#555" style={styles.fieldIcon} />
            <View style={styles.pickerWrapper}>
              <Picker selectedValue={schoolInstitute} onValueChange={setSchoolInstitute} style={styles.picker}>
                <Picker.Item label="ABC School" value="ABC School" />
                <Picker.Item label="City Grammar School" value="City Grammar School" />
              </Picker>
            </View>
          </View>

          <Text style={styles.label}>Academic Year / Class</Text>
          <View style={styles.inputCard}>
            <Icon name="calendar-range" size={20} color="#555" style={styles.fieldIcon} />
            <View style={styles.pickerWrapper}>
              <Picker selectedValue={academicYear} onValueChange={setAcademicYear} style={styles.picker}>
                <Picker.Item label="2025 - 2026 / Class 5" value="2025 - 2026 / Class 5" />
                <Picker.Item label="2025 - 2026 / Class 6" value="2025 - 2026 / Class 6" />
              </Picker>
            </View>
          </View>

          <Text style={styles.label}>Amount</Text>
          <View style={styles.inputCard}>
            <TextInput
              style={styles.textInput}
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
            />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>PKR</Text>
            </View>
          </View>

          {/* CLICKABLE DATE PICKER FIELD */}
          <Text style={styles.label}>Date</Text>
          <TouchableOpacity 
            style={styles.inputCard}
            activeOpacity={0.7}
            onPress={() => setShowCalendarModal(true)}
          >
            <Icon name="calendar-month-outline" size={20} color="#555" style={styles.fieldIcon} />
            <Text style={{ flex: 1, color: '#2D3748', fontSize: 14, fontWeight: '500' }}>
              {formatDate(selectedDate)}
            </Text>
            <Icon name="calendar-search" size={20} color="#E54D4D" />
          </TouchableOpacity>

          <Text style={styles.label}>Notes (Optional)</Text>
          <View style={styles.inputCard}>
            <Icon name="file-document-outline" size={20} color="#555" style={styles.fieldIcon} />
            <TextInput style={styles.textInput} value={notes} onChangeText={setNotes} />
          </View>

          <TouchableOpacity 
            style={[styles.saveBtn, loading && { opacity: 0.7 }]} 
            activeOpacity={0.8}
            onPress={handleSaveExpense}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Icon name="content-save-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
                <Text style={styles.saveBtnText}>Save Expense</Text>
              </>
            )}
          </TouchableOpacity>

        </View>
      </ScrollView>

      {/* CALENDAR MODAL */}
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
                <Icon name="chevron-left" size={24} color="#fff" />
              </TouchableOpacity>
              
              <View style={{ alignItems: 'center' }}>
                <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
                <Text style={{ color: '#777', fontSize: 12 }}>
                  {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
                </Text>
              </View>

              <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
                <Icon name="chevron-right" size={24} color="#fff" />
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
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  header: {
    backgroundColor: '#E54D4D',
    paddingTop: 15,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  backText: { color: '#fff', fontSize: 16, marginLeft: 2 },
  headerContent: { flexDirection: 'row', alignItems: 'center' },
  headerIconContainer: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  headerSubtitle: { color: '#FFEAEA', fontSize: 13, marginTop: 2 },
  form: { paddingHorizontal: 20, paddingTop: 10 },
  label: { fontSize: 13, color: '#666', fontWeight: '600', marginTop: 12, marginBottom: 6 },
  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    height: 48,
    paddingHorizontal: 12,
  },
  fieldIcon: { marginRight: 8 },
  pickerWrapper: { flex: 1, justifyContent: 'center' },
  picker: { color: '#2D3748', marginLeft: -10 },
  textInput: { flex: 1, color: '#2D3748', fontSize: 14, fontWeight: '500' },
  badge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  badgeText: { color: '#64748B', fontSize: 12, fontWeight: '600' },
  saveBtn: {
    backgroundColor: '#E54D4D',
    height: 48,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
    elevation: 2,
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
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
    backgroundColor: '#E54D4D',
    padding: 8,
    borderRadius: 10,
  },
  selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
  quickDateRow: { flexDirection: 'row', marginTop: 15, marginBottom: 20 },
  quickDateChip: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  quickDateChipText: { color: '#475569', fontSize: 12, fontWeight: '600' },
  confirmBtn: {
    backgroundColor: '#E54D4D',
    width: '100%',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  }
});