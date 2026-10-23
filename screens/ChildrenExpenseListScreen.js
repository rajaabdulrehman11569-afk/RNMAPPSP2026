// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
// } from 'react-native';

// export default function ChildrenExpenseListScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = route.params?.userId || user?.uid || user?.UID || 15;
//   const child = route.params?.child;
//   const childId = child?.cid || child?.CID || child?.id || 1;
//   const childName = child?.name || child?.Name || 'Child';

//   const [expenses, setExpenses] = useState([]);
//   const API_BASE = "http://192.168.43.126:5007/api";

//   // Screen load hotay hi aur focus milne par database se expenses fetch karne ke liye
//   useEffect(() => {
//     fetchExpenses();

//     const unsubscribe = navigation.addListener('focus', () => {
//       fetchExpenses();
//     });

//     return unsubscribe;
//   }, [navigation]);

//   const fetchExpenses = async () => {
//     try {
//       const response = await fetch(`${API_BASE}/Child/Expense/${childId}`);
//       if (response.ok) {
//         const data = await response.json();
        
//         // Database data ko UI cards ke format mein convert karna
//         const formattedList = data.map((item) => ({
//           id: String(item.expenseID || item.ExpenseID),
//           title: `Expenses (${childName})`,
//           date: item.startDate || item.StartDate,
//           description: `School: ${item.schoolFee || item.SchoolFee} | Van: ${item.vanFee || item.VanFee} | Academy: ${item.academyFee || item.AcademyFee} | Stationary: ${item.stationaryFee || item.StationaryFee}`,
//           amount: `-Rs ${(item.totalAmount || item.TotalAmount || 0).toLocaleString()}`,
//           numericVal: parseFloat(item.totalAmount || item.TotalAmount) || 0,
//           icon: '🎒',
//         }));

//         setExpenses(formattedList);
//       }
//     } catch (error) {
//       console.log("Fetch Expenses Error:", error);
//     }
//   };

//   // Total amount calculate karna
//   const calculateTotal = () => {
//     let total = 0;
//     expenses.forEach((item) => {
//       total += item.numericVal;
//     });
//     return total.toLocaleString();
//   };

//   return (
//     <View style={styles.container}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation && navigation.goBack()}>
//           <Text style={styles.backText}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Expenses ({childName})</Text>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {/* EXPENSE CARDS */}
//         {expenses.length === 0 ? (
//           <View style={styles.emptyBox}>
//             <Text style={styles.emptyText}>No expenses added yet. Tap '+' to add.</Text>
//           </View>
//         ) : (
//           expenses.map((item) => (
//             <View key={item.id} style={styles.card}>
//               <View style={styles.leftSection}>
//                 <View style={styles.iconContainer}>
//                   <Text style={styles.iconText}>{item.icon}</Text>
//                 </View>
//                 <View style={styles.textContainer}>
//                   <Text style={styles.cardTitle}>{item.title}</Text>
//                   <Text style={styles.cardDate}>{item.date}</Text>
//                   <Text style={styles.cardDesc}>{item.description}</Text>
//                 </View>
//               </View>
//               <Text style={styles.amountText}>{item.amount}</Text>
//             </View>
//           ))
//         )}

//         {/* TOTAL EXPENSES CARD */}
//         <View style={styles.totalCard}>
//           <Text style={styles.totalTitle}>Total Expenses</Text>
//           <Text style={styles.totalAmount}>-Rs {calculateTotal()}</Text>
//         </View>

//         {/* FOOTER MESSAGE */}
//         <View style={styles.footerBox}>
//           <Text style={styles.footerText}>No more expenses for this period</Text>
//         </View>

//         <View style={{ height: 60 }} />
//       </ScrollView>

//       {/* FLOATING ACTION BUTTON */}
//       <TouchableOpacity 
//         style={styles.fab} 
//         onPress={() => {
//           if (navigation) {
//             navigation.navigate('AddChildExpensesScreen', { 
//               user: user, 
//               userId: userId, 
//               child: child 
//             });
//           }
//         }}
//       >
//         <Text style={styles.fabText}>+</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F4F6F9',
//   },
//   header: {
//     backgroundColor: '#4A7C59',
//     paddingTop: 50,
//     paddingBottom: 20,
//     paddingHorizontal: 20,
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//   },
//   backText: {
//     color: '#FFF',
//     fontSize: 16,
//     marginBottom: 8,
//   },
//   headerTitle: {
//     color: '#FFF',
//     fontSize: 26,
//     fontWeight: 'bold',
//   },
//   scrollContainer: {
//     padding: 16,
//   },
//   emptyBox: {
//     padding: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 12,
//   },
//   emptyText: {
//     color: '#888',
//     fontSize: 14,
//   },
//   card: {
//     backgroundColor: '#FFF',
//     borderRadius: 14,
//     padding: 14,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 12,
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//     shadowOffset: { width: 0, height: 2 },
//   },
//   leftSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     flex: 1,
//     marginRight: 10,
//   },
//   iconContainer: {
//     width: 40,
//     height: 40,
//     borderRadius: 8,
//     backgroundColor: '#F0F2F5',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   iconText: {
//     fontSize: 20,
//   },
//   textContainer: {
//     flex: 1,
//   },
//   cardTitle: {
//     fontSize: 15,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   cardDate: {
//     fontSize: 12,
//     color: '#666',
//     marginTop: 2,
//   },
//   cardDesc: {
//     fontSize: 12,
//     color: '#444',
//     marginTop: 2,
//   },
//   amountText: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#A00',
//   },
//   totalCard: {
//     backgroundColor: '#FFF',
//     borderRadius: 14,
//     padding: 16,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginTop: 6,
//     marginBottom: 16,
//     elevation: 2,
//   },
//   totalTitle: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   totalAmount: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#A00',
//   },
//   footerBox: {
//     backgroundColor: '#FFF',
//     borderRadius: 12,
//     padding: 14,
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//   },
//   footerText: {
//     fontSize: 13,
//     color: '#666',
//   },
//   fab: {
//     position: 'absolute',
//     bottom: 25,
//     right: 25,
//     width: 56,
//     height: 56,
//     borderRadius: 28,
//     backgroundColor: '#4A9A62',
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 6,
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowRadius: 4,
//     shadowOffset: { width: 0, height: 3 },
//   },
//   fabText: {
//     color: '#FFF',
//     fontSize: 30,
//     fontWeight: 'bold',
//     marginTop: -2,
//   },
// });
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
// } from 'react-native';

// export default function ChildrenExpenseListScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = route.params?.userId || user?.uid || user?.UID || 15;
//   const child = route.params?.child;
//   const childId = child?.cid || child?.CID || child?.id || 1;
//   const childName = child?.name || child?.Name || 'Child';

//   const [expenses, setExpenses] = useState([]);
//   const API_BASE = "http://192.168.43.126:5007/api";

//   // Screen load hotay hi aur focus milne par database se expenses fetch karne ke liye
//   useEffect(() => {
//     fetchExpenses();

//     const unsubscribe = navigation.addListener('focus', () => {
//       fetchExpenses();
//     });

//     return unsubscribe;
//   }, [navigation]);

//   const fetchExpenses = async () => {
//     try {
//       const response = await fetch(`${API_BASE}/Child/Expense/${childId}`);
//       if (response.ok) {
//         const data = await response.json();
        
//         // Database data ko UI cards ke format mein convert karna
//         const formattedList = data.map((item) => ({
//           id: String(item.expenseID || item.ExpenseID),
//           title: `Expenses (${childName})`,
//           date: item.startDate || item.StartDate,
//           description: `School: ${item.schoolFee || item.SchoolFee} | Van: ${item.vanFee || item.VanFee} | Academy: ${item.academyFee || item.AcademyFee} | Stationary: ${item.stationaryFee || item.StationaryFee}`,
//           amount: `-Rs ${(item.totalAmount || item.TotalAmount || 0).toLocaleString()}`,
//           numericVal: parseFloat(item.totalAmount || item.TotalAmount) || 0,
//           icon: '🎒',
//         }));

//         setExpenses(formattedList);
//       }
//     } catch (error) {
//       console.log("Fetch Expenses Error:", error);
//     }
//   };

//   // Total amount calculate karna
//   const calculateTotal = () => {
//     let total = 0;
//     expenses.forEach((item) => {
//       total += item.numericVal;
//     });
//     return total.toLocaleString();
//   };

//   return (
//     <View style={styles.container}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation && navigation.goBack()}>
//           <Text style={styles.backText}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Expenses ({childName})</Text>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {/* EXPENSE CARDS */}
//         {expenses.length === 0 ? (
//           <View style={styles.emptyBox}>
//             <Text style={styles.emptyText}>No expenses added yet. Tap '+' to add.</Text>
//           </View>
//         ) : (
//           expenses.map((item) => (
//             <View key={item.id} style={styles.card}>
//               <View style={styles.leftSection}>
//                 <View style={styles.iconContainer}>
//                   <Text style={styles.iconText}>{item.icon}</Text>
//                 </View>
//                 <View style={styles.textContainer}>
//                   <Text style={styles.cardTitle}>{item.title}</Text>
//                   <Text style={styles.cardDate}>{item.date}</Text>
//                   <Text style={styles.cardDesc}>{item.description}</Text>
//                 </View>
//               </View>
//               <Text style={styles.amountText}>{item.amount}</Text>
//             </View>
//           ))
//         )}

//         {/* TOTAL EXPENSES CARD */}
//         <View style={styles.totalCard}>
//           <Text style={styles.totalTitle}>Total Expenses</Text>
//           <Text style={styles.totalAmount}>-Rs {calculateTotal()}</Text>
//         </View>

//         {/* FOOTER MESSAGE */}
//         <View style={styles.footerBox}>
//           <Text style={styles.footerText}>No more expenses for this period</Text>
//         </View>

//         <View style={{ height: 60 }} />
//       </ScrollView>

//       {/* FLOATING ACTION BUTTON */}
//       <TouchableOpacity 
//         style={styles.fab} 
//         onPress={() => {
//           if (navigation) {
//             navigation.navigate('AddChildExpense', { // 👈 Yahan App.js ke mutabiq exact naam kar diya hai
//               user: user, 
//               userId: userId, 
//               child: child 
//             });
//           }
//         }}
//       >
//         <Text style={styles.fabText}>+</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F4F6F9',
//   },
//   header: {
//     backgroundColor: '#4A7C59',
//     paddingTop: 50,
//     paddingBottom: 20,
//     paddingHorizontal: 20,
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//   },
//   backText: {
//     color: '#FFF',
//     fontSize: 16,
//     marginBottom: 8,
//   },
//   headerTitle: {
//     color: '#FFF',
//     fontSize: 26,
//     fontWeight: 'bold',
//   },
//   scrollContainer: {
//     padding: 16,
//   },
//   emptyBox: {
//     padding: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 12,
//   },
//   emptyText: {
//     color: '#888',
//     fontSize: 14,
//   },
//   card: {
//     backgroundColor: '#FFF',
//     borderRadius: 14,
//     padding: 14,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 12,
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//     shadowOffset: { width: 0, height: 2 },
//   },
//   leftSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     flex: 1,
//     marginRight: 10,
//   },
//   iconContainer: {
//     width: 40,
//     height: 40,
//     borderRadius: 8,
//     backgroundColor: '#F0F2F5',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   iconText: {
//     fontSize: 20,
//   },
//   textContainer: {
//     flex: 1,
//   },
//   cardTitle: {
//     fontSize: 15,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   cardDate: {
//     fontSize: 12,
//     color: '#666',
//     marginTop: 2,
//   },
//   cardDesc: {
//     fontSize: 12,
//     color: '#444',
//     marginTop: 2,
//   },
//   amountText: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#A00',
//   },
//   totalCard: {
//     backgroundColor: '#FFF',
//     borderRadius: 14,
//     padding: 16,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginTop: 6,
//     marginBottom: 16,
//     elevation: 2,
//   },
//   totalTitle: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   totalAmount: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#A00',
//   },
//   footerBox: {
//     backgroundColor: '#FFF',
//     borderRadius: 12,
//     padding: 14,
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//   },
//   footerText: {
//     fontSize: 13,
//     color: '#666',
//   },
//   fab: {
//     position: 'absolute',
//     bottom: 25,
//     right: 25,
//     width: 56,
//     height: 56,
//     borderRadius: 28,
//     backgroundColor: '#4A9A62',
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 6,
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowRadius: 4,
//     shadowOffset: { width: 0, height: 3 },
//   },
//   fabText: {
//     color: '#FFF',
//     fontSize: 30,
//     fontWeight: 'bold',
//     marginTop: -2,
//   },
// });









import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

export default function ChildrenExpenseListScreen({ navigation, route }) {
  const user = route.params?.user;
  const userId = route.params?.userId || user?.uid || user?.UID || 15;
  const child = route.params?.child;
  const childId = child?.cid || child?.CID || child?.id || 1;
  const childName = child?.name || child?.Name || 'Child';

  const [expenses, setExpenses] = useState([]);
  const API_BASE = "http://192.168.43.126:5007/api";

  useEffect(() => {
    fetchExpenses();

    const unsubscribe = navigation.addListener('focus', () => {
      fetchExpenses();
    });

    return unsubscribe;
  }, [navigation]);

  const fetchExpenses = async () => {
    try {
      const response = await fetch(`${API_BASE}/Child/Expense/${childId}`);
      if (response.ok) {
        const data = await response.json();
        
        const formattedList = data.map((item) => ({
          id: String(item.expenseID || item.ExpenseID),
          title: item.category || item.Category || `Expenses (${childName})`,
          date: item.payDate || item.PayDate || item.startDate || item.StartDate || '',
          description: item.description || item.Description || `Total Amount Paid for ${childName}`,
          amount: `-Rs ${(item.totalAmount || item.TotalAmount || 0).toLocaleString()}`,
          numericVal: parseFloat(item.totalAmount || item.TotalAmount) || 0,
          icon: '🎒',
        }));

        setExpenses(formattedList);
      }
    } catch (error) {
      console.log("Fetch Expenses Error:", error);
    }
  };

  const calculateTotal = () => {
    let total = 0;
    expenses.forEach((item) => {
      total += item.numericVal;
    });
    return total.toLocaleString();
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation && navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Expenses ({childName})</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {expenses.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No expenses added yet. Tap '+' to add.</Text>
          </View>
        ) : (
          expenses.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.leftSection}>
                <View style={styles.iconContainer}>
                  <Text style={styles.iconText}>{item.icon}</Text>
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardDate}>{item.date}</Text>
                  <Text style={styles.cardDesc}>{item.description}</Text>
                </View>
              </View>
              <Text style={styles.amountText}>{item.amount}</Text>
            </View>
          ))
        )}

        {/* TOTAL EXPENSES CARD */}
        <View style={styles.totalCard}>
          <Text style={styles.totalTitle}>Total Expenses</Text>
          <Text style={styles.totalAmount}>-Rs {calculateTotal()}</Text>
        </View>

        {/* FOOTER MESSAGE */}
        <View style={styles.footerBox}>
          <Text style={styles.footerText}>No more expenses for this period</Text>
        </View>

        <View style={{ height: 60 }} />
      </ScrollView>

      {/* FLOATING ACTION BUTTON */}
      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => {
          if (navigation) {
            navigation.navigate('AddChildExpense', { 
              user: user, 
              userId: userId, 
              child: child 
            });
          }
        }}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  header: {
    backgroundColor: '#4A7C59',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  backText: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 8,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 26,
    fontWeight: 'bold',
  },
  scrollContainer: {
    padding: 16,
  },
  emptyBox: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyText: {
    color: '#888',
    fontSize: 14,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F0F2F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconText: {
    fontSize: 20,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
  },
  cardDate: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  cardDesc: {
    fontSize: 12,
    color: '#444',
    marginTop: 2,
  },
  amountText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#A00',
  },
  totalCard: {
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 16,
    elevation: 2,
  },
  totalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  totalAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#A00',
  },
  footerBox: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  footerText: {
    fontSize: 13,
    color: '#666',
  },
  fab: {
    position: 'absolute',
    bottom: 25,
    right: 25,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4A9A62',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 3 },
  },
  fabText: {
    color: '#FFF',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: -2,
  },
});