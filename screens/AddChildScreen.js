import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';

export default function AddChildScreen({ navigation, route }) {
  const user = route.params?.user;
  const userId = user?.uid || user?.UID || 15;

  const [childName, setChildName] = useState('');
  const [relationship, setRelationship] = useState('Son');
  const [childrenList, setChildrenList] = useState([]);

  const API_BASE = "http://192.168.43.126:5007/api";

  // Screen load hotay hi database se children fetch karne ke liye
  useEffect(() => {
    fetchChildren();
  }, []);

  const fetchChildren = async () => {
    try {
      const response = await fetch(`${API_BASE}/Child/byUser/${userId}`);
      if (response.ok) {
        const data = await response.json();
        const formattedList = data.map(item => ({
          id: String(item.cid || item.CID),
          name: item.name || item.Name,
          relation: item.relation || item.Relation
        }));
        setChildrenList(formattedList);
      }
    } catch (error) {
      console.log("Fetch Children Error:", error);
    }
  };

  const handleSaveChild = async () => {
    if (!childName.trim()) {
      Alert.alert('Error', 'Please enter child name');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/Child`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          UID: userId,
          Name: childName,
          Relation: relationship
        })
      });

      if (response.ok) {
        setChildName('');
        Alert.alert('Success', 'Child added successfully! ✅');
        fetchChildren(); // Data save hone ke baad list automatically refresh ho jaye gi
      } else {
        Alert.alert('Error', 'Failed to save child to server');
      }
    } catch (error) {
      console.log("Save Child Error:", error);
      Alert.alert('Error', 'API not reachable ❌');
    }
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Child</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* INPUT SECTION */}
        <Text style={styles.label}>Child's Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter child's name"
          placeholderTextColor="#888"
          value={childName}
          onChangeText={setChildName}
        />

        <Text style={styles.label}>Relationship</Text>
        <View style={styles.dropdownContainer}>
          <TouchableOpacity 
            style={styles.dropdownButton}
            onPress={() => {
              setRelationship(relationship === 'Son' ? 'Daughter' : 'Son');
            }}
          >
            <Text style={styles.dropdownText}>{relationship}</Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSaveChild}>
          <Text style={styles.saveButtonText}>Save Child</Text>
        </TouchableOpacity>

        {/* ADDED CHILDREN SECTION */}
        <Text style={styles.sectionTitle}>Added Children</Text>

        {childrenList.length === 0 ? (
          <Text style={styles.emptyText}>No children added yet.</Text>
        ) : (
          childrenList.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.name ? item.name.charAt(0) : 'C'}</Text>
              </View>
              
              <View style={styles.infoContainer}>
                <Text style={styles.childName}>{item.name}</Text>
                <Text style={styles.childRelation}>{item.relation}</Text>
              </View>

              {/* Directly navigates to AddChildExpense screen */}
              <TouchableOpacity 
                style={styles.expensesButton}
                onPress={() => navigation.navigate('AddChildExpense', { user, child: item })}
              >
                <Text style={styles.expensesButtonText}>Add Expense</Text>
              </TouchableOpacity>
            </View>
          ))
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA'
  },
  header: {
    backgroundColor: '#4A7C59',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backText: {
    color: '#FFF',
    fontSize: 24,
    marginBottom: 10
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold'
  },
  scrollContainer: {
    padding: 20
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
    marginTop: 10
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    fontSize: 16,
    color: '#000'
  },
  dropdownContainer: {
    marginBottom: 15
  },
  dropdownButton: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  dropdownText: {
    fontSize: 16,
    color: '#333'
  },
  dropdownArrow: {
    fontSize: 12,
    color: '#555'
  },
  saveButton: {
    backgroundColor: '#4A7C59',
    borderRadius: 12,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 25,
    elevation: 2
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold'
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15
  },
  emptyText: {
    color: '#777',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 }
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#4A7C59',
    justifyContent: 'center',
    alignItems: 'center'
  },
  avatarText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold'
  },
  infoContainer: {
    flex: 1,
    marginLeft: 15
  },
  childName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000'
  },
  childRelation: {
    fontSize: 13,
    color: '#777',
    marginTop: 2
  },
  expensesButton: {
    backgroundColor: '#4A7C59',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10
  },
  expensesButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14
  }
});