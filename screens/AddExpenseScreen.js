import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Picker } from '@react-native-picker/picker';

export default function AddExpenseScreen({ navigation }) {

  const [category, setCategory] = useState('Grocery');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('02/10/2026');

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Add Expense</Text>
        <Text style={styles.subtitle}>Record new expense</Text>
      </LinearGradient>

      {/* CATEGORY */}
      <View style={styles.card}>
        <Text style={styles.label}>Expense Category</Text>

        <View style={styles.grid}>
          {[
            { name: 'Grocery', icon: 'shopping-cart' },
            { name: 'Electricity Bill', icon: 'bolt' },
            { name: 'Gas Bill', icon: 'local-fire-department' },
            { name: 'Water Bill', icon: 'water-drop' },
            { name: 'Rent', icon: 'home' },
            { name: 'Medical', icon: 'favorite' }
          ].map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.categoryBtn,
                category === item.name && styles.activeCategory
              ]}
              onPress={() => setCategory(item.name)}
            >
              <Icon name={item.icon} size={20} color="#000" />
              <Text style={styles.categoryText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* AMOUNT */}
      <View style={styles.card}>
        <Text style={styles.label}>Amount (Rs)</Text>
        <TextInput
          placeholder="Rs 0.00"
          placeholderTextColor="#888"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          style={styles.input}
        />
      </View>

      {/* DESCRIPTION */}
      <View style={styles.card}>
        <Text style={styles.label}>Description (Optional)</Text>
        <TextInput
          placeholder="Add notes about this expense"
          placeholderTextColor="#888"
          value={description}
          onChangeText={setDescription}
          style={styles.input}
        />
      </View>

      {/* DATE */}
      <View style={styles.card}>
        <Text style={styles.label}>Date</Text>

        <View style={styles.dropdownWrapper}>
          <Picker
            selectedValue={date}
            onValueChange={(itemValue) => setDate(itemValue)}
            style={styles.picker}
            dropdownIconColor="black"
          >
            <Picker.Item label="02/10/2026" value="02/10/2026" color="#000" />
            <Picker.Item label="03/10/2026" value="03/10/2026" color="#000" />
            <Picker.Item label="04/10/2026" value="04/10/2026" color="#000" />
          </Picker>
        </View>
      </View>

      {/* SAVE BUTTON */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.btnText}>Save Expense</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },

  header: {
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20
  },

  back: { color: '#fff', fontSize: 16 },

  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 10
  },

  subtitle: {
    color: '#fff',
    marginTop: 5
  },

  card: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 15,
    elevation: 3
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10
  },

  /* CATEGORY GRID */
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },

  categoryBtn: {
    width: '48%',
    backgroundColor: '#eee',
    padding: 12,
    borderRadius: 12,
    marginVertical: 5,
    alignItems: 'center'
  },

  activeCategory: {
    backgroundColor: '#ffd6d6'
  },

  categoryText: {
    marginTop: 5,
    fontWeight: 'bold',
    color: '#000'
  },

  /* INPUT */
  input: {
    backgroundColor: '#eee',
    padding: 12,
    borderRadius: 10,
    color: '#000',
    fontWeight: 'bold'
  },

  /* DROPDOWN */
  dropdownWrapper: {
    backgroundColor: '#fff',
    borderRadius: 10
  },

  picker: {
    color: '#000'
  },

  /* BUTTON */
  button: {
    backgroundColor: '#E53935',
    margin: 15,
    padding: 15,
    borderRadius: 15,
    alignItems: 'center'
  },

  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  }
});