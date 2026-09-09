import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Picker } from '@react-native-picker/picker';

export default function AddExpenseScreen({ navigation, route }) {
  const user = route.params?.user;
  const userId = user?.uid || user?.UID || 15; 

  const [category, setCategory] = useState('Grocery');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]); 

  // Fixed Navigation Handler matching App.js route names
  const handleCategoryChange = (itemValue) => {
    if (itemValue === 'ChildrenExpenses') {
      setTimeout(() => {
        navigation.navigate('ChildrenExpense', { user }); // Corrected screen name
      }, 100);
      setCategory('Grocery');
    } else if (itemValue === 'ZakatExpense') {
      setTimeout(() => {
        navigation.navigate('ZakatExpense', { user }); // Corrected screen name
      }, 100);
      setCategory('Grocery');
    } else {
      setCategory(itemValue);
    }
  };

  const handleSaveExpense = async () => {
    if (!amount || !date) {
      Alert.alert("Error", "Please fill Amount and Date");
      return;
    }

    try {
      const response = await fetch("http://192.168.43.126:5007/api/Expense", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          UID: userId,
          Category: category,
          Description: description || "",
          Amount: parseFloat(amount),
          Date: date.trim()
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

      <View style={styles.card}>
        <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
        <TextInput
          placeholder="2026-04-15"
          placeholderTextColor="#888"
          value={date}
          onChangeText={setDate}
          style={styles.input}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSaveExpense}>
        <Text style={styles.btnText}>Save Expense</Text>
      </TouchableOpacity>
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
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 }
});