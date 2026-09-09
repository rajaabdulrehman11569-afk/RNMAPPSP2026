import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Picker } from '@react-native-picker/picker';

export default function ChildrenExpenseScreen({ navigation }) {
  const [expenseCategory, setExpenseCategory] = useState('Children Expenses');
  const [expenseType, setExpenseType] = useState('School Fees');
  const [childName, setChildName] = useState('Ahmed Khan');
  const [schoolInstitute, setSchoolInstitute] = useState('ABC School');
  const [academicYear, setAcademicYear] = useState('2025 - 2026 / Class 5');
  const [amount, setAmount] = useState('25000');
  const [date, setDate] = useState('10/09/2025');
  const [notes, setNotes] = useState('First term fee');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        
        {/* RED HEADER */}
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
          
          {/* Expense Category */}
          <Text style={styles.label}>Expense Category</Text>
          <View style={styles.inputCard}>
            <Icon name="account-group-outline" size={20} color="#555" style={styles.fieldIcon} />
            <View style={styles.pickerWrapper}>
              <Picker selectedValue={expenseCategory} onValueChange={setExpenseCategory} style={styles.picker}>
                <Picker.Item label="Children Expenses" value="Children Expenses" />
              </Picker>
            </View>
          </View>

          {/* Expense Type */}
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

          {/* Child Name */}
          <Text style={styles.label}>Child Name</Text>
          <View style={styles.inputCard}>
            <Icon name="account-outline" size={20} color="#555" style={styles.fieldIcon} />
            <View style={styles.pickerWrapper}>
              <Picker selectedValue={childName} onValueChange={setChildName} style={styles.picker}>
                <Picker.Item label="Ahmed Khan" value="Ahmed Khan" />
                <Picker.Item label="Sara Khan" value="Sara Khan" />
              </Picker>
            </View>
          </View>

          {/* School/Institute */}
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

          {/* Academic Year / Class */}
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

          {/* Amount */}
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

          {/* Date */}
          <Text style={styles.label}>Date</Text>
          <View style={styles.inputCard}>
            <Icon name="calendar-month-outline" size={20} color="#555" style={styles.fieldIcon} />
            <TextInput style={styles.textInput} value={date} onChangeText={setDate} />
            <Icon name="calendar-blank-outline" size={18} color="#555" />
          </View>

          {/* Notes */}
          <Text style={styles.label}>Notes (Optional)</Text>
          <View style={styles.inputCard}>
            <Icon name="file-document-outline" size={20} color="#555" style={styles.fieldIcon} />
            <TextInput style={styles.textInput} value={notes} onChangeText={setNotes} />
          </View>

          {/* Save Button */}
          <TouchableOpacity style={styles.saveBtn} activeOpacity={0.8}>
            <Icon name="content-save-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.saveBtnText}>Save Expense</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  header: {
    backgroundColor: '#E54D4D',
    paddingTop: 15,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  backText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 2,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIconContainer: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#FFEAEA',
    fontSize: 13,
    marginTop: 2,
  },
  form: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  label: {
    fontSize: 13,
    color: '#666',
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 6,
  },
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
  fieldIcon: {
    marginRight: 8,
  },
  pickerWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  picker: {
    color: '#2D3748',
    marginLeft: -10,
  },
  textInput: {
    flex: 1,
    color: '#2D3748',
    fontSize: 14,
    fontWeight: '500',
  },
  badge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  badgeText: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '600',
  },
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
  saveBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});