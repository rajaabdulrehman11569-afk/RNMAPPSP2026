// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Alert,
//   ActivityIndicator
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { Picker } from '@react-native-picker/picker';

// // ... existing imports

// // ... existing imports

// export default function AddIncomeScreen({ navigation, route }) {
//   const user = route.params?.user;
//   // Controller expects an Integer for UID
//   const userId = parseInt(user?.uid || user?.UID || user?.id);

//   const [incomeSource, setIncomeSource] = useState('Salary');
//   const [person, setPerson] = useState('');
//   const [amount, setAmount] = useState('');
//   const [date, setDate] = useState('2026-04-15');
//   const [familyMembers, setFamilyMembers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const API_BASE = "http://10.96.59.23:5007/api";

//   const fetchFamilyMembers = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(`${API_BASE}/FamilyMember`);
//       if (response.ok) {
//         const data = await response.json();
        
//         // Aapke controller ke mutabiq keys 'UID' ya 'Name' check karein
//         const myFamily = data.filter(m => {
//           const mUID = m.UID || m.uid;
//           return parseInt(mUID) === userId;
//         });
        
//         setFamilyMembers(myFamily);
//       }
//     } catch (error) {
//       console.log("Fetch Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const unsubscribe = navigation.addListener('focus', () => {
//       if (userId) fetchFamilyMembers();
//     });
//     return unsubscribe;
//   }, [navigation, userId]);

//   const handleSaveIncome = async () => {
//     if (!amount || !person || person === "") {
//       Alert.alert("Error", "Please fill amount and select a person");
//       return;
//     }

//     try {
//       const response = await fetch(`${API_BASE}/Income`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           UID: userId,                 // Integer for Controller
//           Person_Name: person,         // String
//           Source: incomeSource,        // String
//           Amount: parseInt(amount),    // Integer for Controller
//           Date: date                   // DateTime String
//         })
//       });

//       if (response.ok) {
//         Alert.alert("Success", "Income Added ✅");
//         navigation.goBack();
//       } else {
//         Alert.alert("Error", "Failed to save income");
//       }
//     } catch (error) {
//       Alert.alert("Error", "Server not reachable");
//     }
//   };

//   // ... (Baaki UI code wahi rahega)


//   // ... (Keep your existing return and styles)

//   return (
//     <ScrollView style={styles.container}>
      
//       {/* HEADER - Ab dynamic name show karega */}
//       <LinearGradient colors={['#5FBF65', '#4CAF50']} style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.back}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.title}>Add Income</Text>
//         <Text style={{color: '#fff', opacity: 0.8}}>
//           Logging as: {user?.name || user?.Name || 'Guest'}
//         </Text>
//       </LinearGradient>

//       {/* INCOME SOURCE */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Income Source</Text>
//         <View style={styles.dropdownWrapper}>
//           <Picker
//             selectedValue={incomeSource}
//             onValueChange={(itemValue) => setIncomeSource(itemValue)}
//             style={styles.picker}
//             dropdownIconColor="black"
//           >
//             <Picker.Item label="💰 Salary" value="Salary" />
//             <Picker.Item label="💻 Freelance" value="Freelance" />
//             <Picker.Item label="🎁 Gift" value="Gift" />
//             <Picker.Item label="✨ Other" value="Other" />
//           </Picker>
//         </View>
//       </View>

//       {/* DYNAMIC FAMILY MEMBERS LIST */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Select Family Member</Text>
//         <View style={styles.dropdownWrapper}>
//           {loading ? (
//             <ActivityIndicator size="small" color="#4CAF50" style={{ padding: 10 }} />
//           ) : (
//             <Picker
//               selectedValue={person}
//               onValueChange={(itemValue) => setPerson(itemValue)}
//               style={styles.picker}
//               dropdownIconColor="black"
//             >
//               <Picker.Item label="-- Choose Member --" value="" color="#999" />
//               {familyMembers.length > 0 ? (
//                 familyMembers.map((member, index) => (
//                   <Picker.Item 
//                     key={index} 
//                     label={`${member.Name || member.name} (${member.Relationship || member.relationship})`} 
//                     value={member.Name || member.name} 
//                     color="#000"
//                   />
//                 ))
//               ) : (
//                 <Picker.Item label="No Members Added Yet" value="" color="red" />
//               )}
//             </Picker>
//           )}
//         </View>
//       </View>

//       {/* AMOUNT */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Amount (Rs)</Text>
//         <TextInput
//           placeholder="Enter Amount"
//           placeholderTextColor="#999"
//           keyboardType="numeric"
//           style={styles.input}
//           value={amount}
//           onChangeText={setAmount}
//         />
//       </View>

//       {/* DATE */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
//         <TextInput
//           placeholder="2026-04-15"
//           placeholderTextColor="#999"
//           style={styles.input}
//           value={date}
//           onChangeText={setDate}
//         />
//       </View>

//       <TouchableOpacity style={styles.button} onPress={handleSaveIncome}>
//         <Text style={styles.btnText}>Save Income</Text>
//       </TouchableOpacity>

//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   header: { padding: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
//   back: { color: '#fff', fontSize: 16 },
//   title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 10 },
//   card: { backgroundColor: '#fff', marginHorizontal: 15, marginTop: 15, padding: 15, borderRadius: 15, elevation: 3 },
//   label: { fontSize: 15, fontWeight: 'bold', marginBottom: 8, color: '#444' },
//   input: { backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#ddd', color: '#000', fontWeight: 'bold' },
//   dropdownWrapper: { backgroundColor: '#f9f9f9', borderRadius: 10, borderWidth: 1, borderColor: '#ddd' },
//   picker: { color: '#000', width: '100%' },
//   button: { backgroundColor: '#34C759', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 }
// });

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  ActivityIndicator
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Picker } from '@react-native-picker/picker';

export default function AddIncomeScreen({ navigation, route }) {
  const user = route.params?.user;
  const userId = parseInt(user?.uid || user?.UID || user?.id);

  const [incomeSource, setIncomeSource] = useState('Salary');
  const [person, setPerson] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('2026-04-15');
  const [familyMembers, setFamilyMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE = "http://10.176.222.23:5007/api";

  const fetchFamilyMembers = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/FamilyMember`);
      if (response.ok) {
        const data = await response.json();
        const myFamily = data.filter(m => {
          const mUID = m.UID || m.uid;
          return parseInt(mUID) === userId;
        });
        setFamilyMembers(myFamily);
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
          Date: date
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
              
              {/* SIRF 'YOU' LIKHA HOWA AYEGA LEKIN VALUE MEIN USER KA NAME JAYEGA */}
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

      <View style={styles.card}>
        <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
        <TextInput
          placeholder="2026-04-15"
          placeholderTextColor="#999"
          style={styles.input}
          value={date}
          onChangeText={setDate}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSaveIncome}>
        <Text style={styles.btnText}>Save Income</Text>
      </TouchableOpacity>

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
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 }
});