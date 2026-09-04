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
//       const response = await fetch("http://10.176.222.23:5007/api/Income");
      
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
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  ActivityIndicator,
  Alert 
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function IncomeListScreen({ navigation, route }) {
  // 🔥 Login user ki ID nikalna
  const user = route.params?.user;
  const userId = user?.uid || user?.UID || route.params?.uid;

  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchIncomes = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://192.168.43.126:5007/api/Income");
      
      if (response.ok) {
        const data = await response.json();
        
        // 🔥 Sirf is user ke records filter karna
        const filteredData = data.filter(item => (item.uid || item.UID) == userId);
        setIncomes(filteredData);
      } else {
        Alert.alert("Error", "Failed to load income list");
      }
    } catch (error) {
      console.log("Fetch Error:", error);
      Alert.alert("Error", "API not reachable ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncomes();
    
    const unsubscribe = navigation.addListener('focus', () => {
      fetchIncomes();
    });
    return unsubscribe;
  }, [navigation, userId]);

  const renderIncomeItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardRow}>
        <Text style={styles.sourceText}>{item.source || item.Source}</Text>
        <Text style={styles.amountText}>Rs {item.amount || item.Amount}</Text>
      </View>
      
      <View style={styles.cardRow}>
        <Text style={styles.personText}>👤 {item.person_Name || item.Person_Name}</Text>
        <Text style={styles.dateText}>{new Date(item.date || item.Date).toLocaleDateString()}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#5FBF65', '#4CAF50']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Income Records</Text>
      </LinearGradient>

      {loading ? (
        <ActivityIndicator size="large" color="#4CAF50" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={incomes}
          keyExtractor={(item, index) => (item.incomE_ID || item.IncomE_ID || index).toString()}
          renderItem={renderIncomeItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No income records found.</Text>
          }
        />
      )}

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => navigation.navigate('AddIncome', { user: user, uid: userId })}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  header: {
    padding: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 10
  },
  back: { color: '#fff', fontSize: 16 },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 10
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 15,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 2
  },
  sourceText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333'
  },
  amountText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50'
  },
  personText: {
    color: '#666',
    fontSize: 14
  },
  dateText: {
    color: '#999',
    fontSize: 12
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#999',
    fontSize: 16
  },
  fab: {
    position: 'absolute',
    bottom: 25,
    right: 25,
    backgroundColor: '#4CAF50',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5
  },
  fabText: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold'
  }
});