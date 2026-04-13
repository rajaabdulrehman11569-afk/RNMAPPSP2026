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
import { Picker } from '@react-native-picker/picker';

export default function AddIncomeScreen({ navigation }) {

  const [incomeSource, setIncomeSource] = useState('Salary');
  const [person, setPerson] = useState('Select Person');
  const [date, setDate] = useState('02/10/2026');

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <LinearGradient colors={['#5FBF65', '#4CAF50']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Add Income</Text>
        {/* <Text style={styles.subtitle}>Record new income source</Text> */}
      </LinearGradient>

      {/* INCOME SOURCE */}
      <View style={styles.card}>
        <Text style={styles.label}>Income Source</Text>

        <View style={styles.dropdownWrapper}>
          <Picker
            selectedValue={incomeSource}
            onValueChange={(itemValue) => setIncomeSource(itemValue)}
            style={styles.picker}
            dropdownIconColor="black"
          >
            <Picker.Item label="Salary" value="Salary" color="#222" />
            <Picker.Item label="Freelance" value="Freelance" color="#222" />
            <Picker.Item label="Gift" value="Gift" color="#222" />
            <Picker.Item label="Other" value="Other" color="#222" />
          </Picker>
        </View>
      </View>

      {/* AMOUNT */}
      <View style={styles.card}>
        <Text style={styles.label}>Amount (Rs)</Text>
        <TextInput
          placeholder="Rs 0.00"
          placeholderTextColor="#999"
          keyboardType="numeric"
          style={styles.input}
        />
      </View>

      {/* PERSON NAME */}
      <View style={styles.card}>
        <Text style={styles.label}>Person Name</Text>

        <View style={styles.dropdownWrapper}>
          <Picker
            selectedValue={person}
            onValueChange={(itemValue) => setPerson(itemValue)}
            style={styles.picker}
            dropdownIconColor="black"
          >
            <Picker.Item label="Select Person" value="" color="#555" />
            <Picker.Item label="Ali" value="Ali" color="#222" />
            <Picker.Item label="Ahmed" value="Ahmed" color="#222" />
            <Picker.Item label="Usman" value="Usman" color="#222" />
          </Picker>
        </View>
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
            <Picker.Item label="02/10/2026" value="02/10/2026" color="#222" />
            <Picker.Item label="03/10/2026" value="03/10/2026" color="#222" />
            <Picker.Item label="04/10/2026" value="04/10/2026" color="#222" />
          </Picker>
        </View>
      </View>

      {/* SAVE BUTTON */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.btnText}>Save Income</Text>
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
    margin: 12,
    padding: 15,
    borderRadius: 15,
    elevation: 4
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10
  },

  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    elevation: 2
  },

  dropdownWrapper: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    elevation: 2
  },

  picker: {
    color: '#222',
    width: '100%'
  },

  button: {
    backgroundColor: '#34C759',
    margin: 15,
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 3
  },

  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  }
});