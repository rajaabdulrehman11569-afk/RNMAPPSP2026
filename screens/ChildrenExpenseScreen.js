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
  ActivityIndicator
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Picker } from '@react-native-picker/picker';

export default function ChildrenExpenseScreen({ navigation, route }) {
  const user = route.params?.user;
  const userId = parseInt(user?.uid || user?.UID || user?.id || 1);

  const [childrenList, setChildrenList] = useState([]);
  const [fetchingChildren, setFetchingChildren] = useState(true);

  const [expenseCategory, setExpenseCategory] = useState('Children Expenses');
  const [expenseType, setExpenseType] = useState('School Fees');
  const [childName, setChildName] = useState('');
  const [schoolInstitute, setSchoolInstitute] = useState('ABC School');
  const [academicYear, setAcademicYear] = useState('2025 - 2026 / Class 5');
  const [amount, setAmount] = useState('25000');
  const [date, setDate] = useState('10/09/2025');
  const [notes, setNotes] = useState('First term fee');
  const [loading, setLoading] = useState(false);

  const API_BASE = "http://192.168.43.126:5007/api";

  const fetchChildren = async () => {
    try {
      setFetchingChildren(true);
      // All family members fetch karein jaise AddIncomeScreen mein karte hain
      const response = await fetch(`${API_BASE}/FamilyMember`);

      if (response.ok) {
        const data = await response.json();

        // 1. Logged in user ke family members filter karein
        // 2. Unme se sirf 'Son' aur 'Daughter' wale filter karein
        const filteredChildren = data.filter(item => {
          if (!item) return false;

          const itemUID = parseInt(item.UID || item.uid);
          const rel = (item.Relationship || item.relationship || '').toString().trim().toLowerCase();

          return itemUID === userId && (rel === 'son' || rel === 'daughter');
        });

        setChildrenList(filteredChildren);

        if (filteredChildren.length > 0) {
          const firstChildName = filteredChildren[0].Name || filteredChildren[0].name || '';
          setChildName(firstChildName);
        } else {
          setChildName('');
        }
      } else {
        console.log("Failed to fetch family members, Status Code:", response.status);
      }
    } catch (error) {
      console.log("Fetch Error:", error);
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
      Alert.alert("Error", "Please select a child or add a Son/Daughter in Family Members first.");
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
      Date: date,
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

        {/* FORM CONTAINER */}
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

          <Text style={styles.label}>Date</Text>
          <View style={styles.inputCard}>
            <Icon name="calendar-month-outline" size={20} color="#555" style={styles.fieldIcon} />
            <TextInput style={styles.textInput} value={date} onChangeText={setDate} />
            <Icon name="calendar-blank-outline" size={18} color="#555" />
          </View>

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
});