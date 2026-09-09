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

export default function ZakatExpenseScreen({ navigation }) {
  const [expenseCategory, setExpenseCategory] = useState('Zakat Payment');
  const [zakatType, setZakatType] = useState('Gold Zakat');
  const [goldCarat, setGoldCarat] = useState('24');
  const [goldGram, setGoldGram] = useState('50');
  const [goldRate, setGoldRate] = useState('30000');
  const [date, setDate] = useState('10/09/2025');
  const [notes, setNotes] = useState('Annual gold zakat');

  // Automatic Zakat Calculation
  const gram = parseFloat(goldGram) || 0;
  const rate = parseFloat(goldRate) || 0;
  const totalValue = gram * rate;
  const zakatAmount = totalValue * 0.025;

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
              <Icon name="hand-holding-usd" size={26} color="#E54D4D" />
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
            <Icon name="account-cash-outline" size={20} color="#555" style={styles.fieldIcon} />
            <View style={styles.pickerWrapper}>
              <Picker selectedValue={expenseCategory} onValueChange={setExpenseCategory} style={styles.picker}>
                <Picker.Item label="Zakat Payment" value="Zakat Payment" />
              </Picker>
            </View>
          </View>

          {/* Zakat Type */}
          <Text style={styles.label}>Zakat Type</Text>
          <View style={styles.inputCard}>
            <Icon name="gold" size={20} color="#DAA520" style={styles.fieldIcon} />
            <View style={styles.pickerWrapper}>
              <Picker selectedValue={zakatType} onValueChange={setZakatType} style={styles.picker}>
                <Picker.Item label="Gold Zakat" value="Gold Zakat" />
                <Picker.Item label="Silver Zakat" value="Silver Zakat" />
                <Picker.Item label="Cash Zakat" value="Cash Zakat" />
              </Picker>
            </View>
          </View>

          {/* Gold Weight (Carat) */}
          <Text style={styles.label}>Gold Weight (Carat)</Text>
          <View style={styles.inputCard}>
            <Icon name="diamond-stone" size={20} color="#555" style={styles.fieldIcon} />
            <View style={styles.pickerWrapper}>
              <Picker selectedValue={goldCarat} onValueChange={setGoldCarat} style={styles.picker}>
                <Picker.Item label="24" value="24" />
                <Picker.Item label="22" value="22" />
                <Picker.Item label="21" value="21" />
                <Picker.Item label="18" value="18" />
              </Picker>
            </View>
          </View>

          {/* Gold Weight (Gram) */}
          <Text style={styles.label}>Gold Weight (Gram)</Text>
          <View style={styles.inputCard}>
            <Icon name="scale-balance" size={20} color="#555" style={styles.fieldIcon} />
            <TextInput
              style={styles.textInput}
              value={goldGram}
              onChangeText={setGoldGram}
              keyboardType="numeric"
            />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>g</Text>
            </View>
          </View>

          {/* Current Gold Rate (per Gram) */}
          <Text style={styles.label}>Current Gold Rate (per Gram)</Text>
          <View style={styles.inputCard}>
            <Icon name="coins" size={20} color="#555" style={styles.fieldIcon} />
            <TextInput
              style={styles.textInput}
              value={goldRate}
              onChangeText={setGoldRate}
              keyboardType="numeric"
            />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>PKR</Text>
            </View>
          </View>

          {/* Info Text */}
          <View style={styles.infoBox}>
            <Icon name="information" size={18} color="#0088CC" style={{ marginRight: 6 }} />
            <View>
              <Text style={styles.infoTextTitle}>Zakat on Gold = 2.5% of the total value</Text>
              <Text style={styles.infoTextSub}>(Value = Weight × Rate)</Text>
            </View>
          </View>

          {/* Total Value */}
          <Text style={styles.label}>Total Value</Text>
          <View style={[styles.inputCard, styles.readOnlyCard]}>
            <Icon name="scale-balance" size={20} color="#555" style={styles.fieldIcon} />
            <Text style={styles.readOnlyText}>{totalValue ? totalValue.toLocaleString() : '0'}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>PKR</Text>
            </View>
          </View>

          {/* Zakat Amount (2.5%) */}
          <Text style={styles.label}>Zakat Amount (2.5%)</Text>
          <View style={[styles.inputCard, styles.readOnlyCard]}>
            <Icon name="account-cash-outline" size={20} color="#555" style={styles.fieldIcon} />
            <Text style={styles.readOnlyText}>{zakatAmount ? zakatAmount.toLocaleString() : '0'}</Text>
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
  readOnlyCard: {
    backgroundColor: '#EDF2F7',
    borderColor: '#CBD5E0',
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
  readOnlyText: {
    flex: 1,
    color: '#4A5568',
    fontSize: 14,
    fontWeight: '600',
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
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 2,
    paddingHorizontal: 2,
  },
  infoTextTitle: {
    color: '#0088CC',
    fontSize: 12,
    fontWeight: '600',
  },
  infoTextSub: {
    color: '#0088CC',
    fontSize: 11,
    marginTop: 1,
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