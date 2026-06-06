// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { Picker } from '@react-native-picker/picker';

// export default function AddExpenseScreen({ navigation, route }) {
//   // Dashboard se user ID lein (Amir ke liye 15 nikalega)
//   const user = route.params?.user;
//   const userId = user?.uid || user?.UID || 15; 

//   const [category, setCategory] = useState('Grocery');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
  
//   // Date format: YYYY-MM-DD
//   const [date, setDate] = useState(new Date().toISOString().split('T')[0]); 

//   const handleSaveExpense = async () => {
//   if (!amount || !date) {
//     Alert.alert("Error", "Please fill Amount and Date");
//     return;
//   }

//   try {
//     const response = await fetch("http://10.96.59.23:5007/api/Expense", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         UID: userId,
//         Category: category,
//         Description: description || "",
//         Amount: parseFloat(amount),
//         Date: date.trim()
//       })
//     });

//     // Pehle check karein response status
//     if (response.ok) {
//       // Agar backend se text aa raha hai toh usey handle karein
//       const responseData = await response.text();
//       console.log("Server says:", responseData);
      
//       Alert.alert("Success", "Expense Added! ✅");
//       navigation.goBack(); // Dashboard refresh ho jayega
//     } else {
//       Alert.alert("Error", "Server returned an error status");
//     }
//   } catch (error) {
//     console.log("Submit Error:", error);
//     Alert.alert("Error", "Connection failed! Check if your backend is running.");
//   }
// };

//   return (
//     <ScrollView style={styles.container}>
//       {/* HEADER */}
//       <LinearGradient colors={['#FF4B4B', '#E53935']} style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.back}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.title}>Add Expense</Text>
//         <Text style={{color: '#fff', opacity: 0.8}}>Logging as: {user?.name || 'Amir'}</Text>
//       </LinearGradient>

//       {/* CATEGORY */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Expense Category</Text>
//         <View style={styles.dropdownWrapper}>
//           <Picker
//             selectedValue={category}
//             onValueChange={(v) => setCategory(v)}
//             style={styles.picker}
//             dropdownIconColor="black"
//           >
//             <Picker.Item label="🛒 Grocery" value="Grocery" color="#000" />
//             <Picker.Item label="⚡ Electricity Bill" value="Electricity" color="#000" />
//             <Picker.Item label="🔥 Gas Bill" value="Gas" color="#000" />
//             <Picker.Item label="💧 Water Bill" value="Water" color="#000" />
//             <Picker.Item label="🏠 Rent" value="Rent" color="#000" />
//             <Picker.Item label="💊 Medical" value="Medical" color="#000" />
//             <Picker.Item label="⚙️ Others" value="Others" color="#000" />
//           </Picker>
//         </View>
//       </View>

//       {/* AMOUNT */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Amount (Rs)</Text>
//         <TextInput
//           placeholder="e.g. 1500"
//           placeholderTextColor="#888"
//           value={amount}
//           onChangeText={setAmount}
//           keyboardType="numeric"
//           style={styles.input}
//         />
//       </View>

//       {/* DESCRIPTION */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Description</Text>
//         <TextInput
//           placeholder="Add notes..."
//           placeholderTextColor="#888"
//           value={description}
//           onChangeText={setDescription}
//           style={styles.input}
//         />
//       </View>

//       {/* DATE */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
//         <TextInput
//           placeholder="2026-04-15"
//           placeholderTextColor="#888"
//           value={date}
//           onChangeText={setDate}
//           style={styles.input}
//         />
//       </View>

//       <TouchableOpacity style={styles.button} onPress={handleSaveExpense}>
//         <Text style={styles.btnText}>Save Expense</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   // 
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 14, color: '#666', marginBottom: 8 },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, color: '#000', fontSize: 16, borderWidth: 1, borderColor: '#eee' },
//   dropdownWrapper: { backgroundColor: '#f9f9f9', borderRadius: 10, borderWidth: 1, borderColor: '#eee' },
//   picker: { color: '#000' },
//   button: { backgroundColor: '#E53935', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 }
// });


import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Alert
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { Picker } from '@react-native-picker/picker';

const AddGardenerScreen = () => {
  const [name, setName] = useState('');
  const [experience, setExperience] = useState('');
  const [gardenId, setGardenId] = useState('');
  const [gardens, setGardens] = useState([]);

  useEffect(() => {
    fetch('http://10.77.113.23/GardenProject/api/garden/all')
      .then(res => res.json())
      .then(data => setGardens(data))
      .catch(err => console.log(err));
  }, []);

  const addGardener = () => {
    // ✅ Validation
    if (!name || !experience || !gardenId) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    fetch('http://10.77.113.23/GardenProject/api/gardener/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        GardenerName: name,
        ExperienceYears: parseInt(experience),
        GardenId: parseInt(gardenId),
      }),
    })
      .then(res => res.json())
      .then(() => {
        Alert.alert("Success", "Gardener Added");

        // ✅ Reset form
        setName('');
        setExperience('');
        setGardenId('');
      })
      .catch(err => {
        console.log(err);
        Alert.alert("Error", "Something went wrong");
      });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>

        <Text style={styles.label}>
          Gardener Name <Text style={styles.req}>*</Text>
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Enter gardener name"
          placeholderTextColor="#aaa"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>
          Experience (Years) <Text style={styles.req}>*</Text>
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Enter experience in years"
          placeholderTextColor="#aaa"
          keyboardType="numeric"
          value={experience}
          onChangeText={setExperience}
        />

        <Text style={styles.label}>
          Garden <Text style={styles.req}>*</Text>
        </Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={gardenId}
            onValueChange={val => setGardenId(val)}
            style={styles.picker}
          >
            <Picker.Item label="Select Garden" value="" color="#aaa" />

            {/* ✅ FIXED PROPERTY NAMES */}
            {gardens.map(g => (
              <Picker.Item
                key={g.gardenId}        // lowercase g
                label={g.gardenName}
                value={String(g.gardenId)}  // lowercase g
              />
            ))}
          </Picker>
        </View>

        <TouchableOpacity style={styles.button} onPress={addGardener}>
          <Text style={styles.btnText}>Save Gardener</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f5f7' },

  container: {
    padding: 24,
    paddingTop: 30
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
    marginBottom: 6
  },

  req: { color: 'red' },

  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 14,
    color: '#333',
    marginBottom: 20,
  },

  pickerWrapper: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    marginBottom: 20,
    overflow: 'hidden',
  },

  picker: {
    height: 52,
    color: '#333'
  },

  button: {
    backgroundColor: '#5C35E8',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },

  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  },
});

export default AddGardenerScreen;
