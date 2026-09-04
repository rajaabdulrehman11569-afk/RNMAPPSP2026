import React, { useState, useEffect } from 'react'; 
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator, 
  Alert
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function ExpensesListScreen({ navigation, route }) {
  // 🔥 Login user ki ID nikalna
  const user = route.params?.user;
  const userId = user?.uid || user?.UID || route.params?.uid;

  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://192.168.43.126:5007/api/Expense");
      if (response.ok) {
        const data = await response.json();
        
        // 🔥 Sirf login user ke expenses filter karna
        const filteredData = data.filter(item => (item.uid || item.UID) == userId);
        setExpenseData(filteredData);
      } else {
        Alert.alert("Error", "Failed to fetch expenses");
      }
    } catch (error) {
      console.log("Fetch Error:", error);
      Alert.alert("Error", "API not reachable ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchExpenses();
    });
    return unsubscribe;
  }, [navigation, userId]);

  // 🔥 Total Expense ab sirf filtered data ka hi calculate hoga
  const totalExpense = expenseData.reduce((sum, item) => sum + (item.amount || item.Amount || 0), 0);

  const getIcon = (category) => {
    switch (category) {
      case 'Medical': return 'favorite';
      case 'Grocery': return 'shopping-cart';
      case 'Gas': return 'local-fire-department';
      case 'Water': return 'water-drop';
      case 'Electricity': return 'bolt';
      case 'Rent': return 'home';
      default: return 'payments';
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container}>

        {/* HEADER */}
        <LinearGradient colors={['#4A6CF7', '#3F51B5']} style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.back}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Expenses</Text>
        </LinearGradient>

        {/* LIST OR LOADING */}
        <View style={styles.listContainer}>
          {loading ? (
            <ActivityIndicator size="large" color="#4A6CF7" style={{ marginTop: 20 }} />
          ) : (
            expenseData.map((item, index) => (
              <View key={item.eid || item.EID || index} style={styles.card}>
                <Icon name={getIcon(item.category || item.Category)} size={28} color="#000" />
                
                <View style={styles.textContainer}>
                  <Text style={styles.itemTitle}>{item.category || item.Category}</Text>
                  <Text style={styles.date}>
                    {new Date(item.date || item.Date).toLocaleDateString()}
                  </Text>
                  {(item.description || item.Description) ? (
                    <Text style={styles.desc}>{item.description || item.Description}</Text>
                  ) : null}
                </View>

                <Text style={styles.amount}>
                  -Rs {(item.amount || item.Amount || 0).toLocaleString()}
                </Text>
              </View>
            ))
          )}

          {/* TOTAL */}
          {!loading && expenseData.length > 0 && (
            <View style={styles.totalCard}>
              <Text style={styles.totalText}>Total Expenses</Text>
              <Text style={styles.totalAmount}>
                -Rs {totalExpense.toLocaleString()}
              </Text>
            </View>
          )}
          
          {!loading && expenseData.length === 0 && (
            <Text style={{textAlign: 'center', marginTop: 20, color: '#888'}}>No expenses recorded yet.</Text>
          )}
          
          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* ADD BUTTON - Passing context forward */}
      <TouchableOpacity 
        style={styles.fab}
        onPress={() => navigation.navigate('AddExpense', { user: user, uid: userId })}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  header: { padding: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  back: { color: '#fff', fontSize: 16 },
  title: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 10 },
  listContainer: { marginTop: 10 },
  card: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3
  },
  textContainer: { flex: 1, marginLeft: 10 },
  itemTitle: { fontSize: 18, fontWeight: 'bold', color: '#000' },
  date: { color: '#777', marginTop: 2, fontSize: 12 },
  desc: { color: '#888', fontSize: 13, fontStyle: 'italic' },
  amount: { color: 'red', fontWeight: 'bold' },
  totalCard: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 3,
  },
  totalText: { fontSize: 16, fontWeight: 'bold', color: '#555' },
  totalAmount: { color: 'red', fontWeight: 'bold' },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 25,
    backgroundColor: '#4CAF50',
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 }
  },
  fabText: { color: '#fff', fontSize: 35, fontWeight: 'bold' }
});