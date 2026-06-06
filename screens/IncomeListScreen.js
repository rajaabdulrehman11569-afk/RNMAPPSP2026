// import React, { useState, useEffect } from 'react';
// import { 
//   View, 
//   Text, 
//   StyleSheet, 
//   FlatList, 
//   TouchableOpacity, 
//   ActivityIndicator,
//   Alert 
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

// export default function IncomeListScreen({ navigation }) {
//   const [incomes, setIncomes] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // 🔥 API se data fetch karne ka function
//   const fetchIncomes = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch("http://10.96.59.23:5007/api/Income");
      
//       if (response.ok) {
//         const data = await response.json();
//         setIncomes(data);
//       } else {
//         Alert.alert("Error", "Failed to load income list");
//       }
//     } catch (error) {
//       console.log("Fetch Error:", error);
//       Alert.alert("Error", "API not reachable ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Screen load hote hi data mangwao
//   useEffect(() => {
//     fetchIncomes();
    
//     // Agar AddIncome se wapis aayein to list refresh ho jaye
//     const unsubscribe = navigation.addListener('focus', () => {
//       fetchIncomes();
//     });
//     return unsubscribe;
//   }, [navigation]);

//   // Ek single row (Card) ka design
//   const renderIncomeItem = ({ item }) => (
//     <View style={styles.card}>
//       <View style={styles.cardRow}>
//         <Text style={styles.sourceText}>{item.source}</Text>
//         <Text style={styles.amountText}>Rs {item.amount}</Text>
//       </View>
      
//       <View style={styles.cardRow}>
//         <Text style={styles.personText}>👤 {item.person_Name}</Text>
//         <Text style={styles.dateText}>{new Date(item.date).toLocaleDateString()}</Text>
//       </View>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       {/* HEADER */}
//       <LinearGradient colors={['#5FBF65', '#4CAF50']} style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.back}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.title}>Income Records</Text>
//       </LinearGradient>

//       {/* LIST OR LOADING */}
//       {loading ? (
//         <ActivityIndicator size="large" color="#4CAF50" style={{ marginTop: 50 }} />
//       ) : (
//         <FlatList
//           data={incomes}
//           keyExtractor={(item) => item.incomE_ID.toString()}
//           renderItem={renderIncomeItem}
//           contentContainerStyle={{ paddingBottom: 20 }}
//           ListEmptyComponent={
//             <Text style={styles.emptyText}>No income records found.</Text>
//           }
//         />
//       )}

//       {/* FAB (Floating Action Button) to add new income */}
//       <TouchableOpacity 
//         style={styles.fab}
//         onPress={() => navigation.navigate('AddIncome')}
//       >
//         <Text style={styles.fabText}>+</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
  
//   header: {
//     padding: 20,
//     paddingTop: 40,
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//     marginBottom: 10
//   },

//   back: { color: '#fff', fontSize: 16 },

//   title: {
//     color: '#fff',
//     fontSize: 26,
//     fontWeight: 'bold',
//     marginTop: 10
//   },

//   card: {
//     backgroundColor: '#fff',
//     marginHorizontal: 15,
//     marginVertical: 8,
//     padding: 15,
//     borderRadius: 12,
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//   },

//   cardRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginVertical: 2
//   },

//   sourceText: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333'
//   },

//   amountText: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#4CAF50'
//   },

//   personText: {
//     color: '#666',
//     fontSize: 14
//   },

//   dateText: {
//     color: '#999',
//     fontSize: 12
//   },

//   emptyText: {
//     textAlign: 'center',
//     marginTop: 50,
//     color: '#999',
//     fontSize: 16
//   },

//   fab: {
//     position: 'absolute',
//     bottom: 25,
//     right: 25,
//     backgroundColor: '#4CAF50',
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 5
//   },

//   fabText: {
//     color: '#fff',
//     fontSize: 30,
//     fontWeight: 'bold'
//   }
// });
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";


const AddGardenScreen = () => {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [size, setSize] = useState('');

  const addGarden = () => {
    fetch('http://10.77.113.23/GardenProject/api/garden/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        GardenName: name,
        Location: location,
        Size: parseFloat(size),
      }),
    })
      .then(res => res.json())
      .then(() => alert('Garden Added'))
      .catch(err => console.log(err));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>

        <Text style={styles.label}>Garden Name <Text style={styles.req}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="Enter garden name"
          placeholderTextColor="#aaa"
          onChangeText={setName}
        />

        <Text style={styles.label}>Location <Text style={styles.req}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="Enter location"
          placeholderTextColor="#aaa"
          onChangeText={setLocation}
        />

        <Text style={styles.label}>Size (in sq. ft.) <Text style={styles.req}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="Enter size"
          placeholderTextColor="#aaa"
          keyboardType="numeric"
          onChangeText={setSize}
        />

        <TouchableOpacity style={styles.button} onPress={addGarden}>
          <Text style={styles.btnText}>Save Garden</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f5f7' },
  container: { padding: 24, paddingTop: 30 },
  label: { fontSize: 14, fontWeight: '600', color: '#111', marginBottom: 6 },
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
  button: {
    backgroundColor: '#5C35E8',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

export default AddGardenScreen;
