import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Picker } from '@react-native-picker/picker';

export default function AddFamilyMemberScreen({ navigation, route }) {
  // Login se user object nikalna (UID ke liye)
  const user = route.params?.user;
  
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('Brother');

  const handleSaveMember = async () => {
    // Basic Validation
    if (!name.trim()) {
      Alert.alert("Error", "Please enter a name");
      return;
    }

    // Backend object matching your C# Model
    const memberData = {
      UID: user?.uid || user?.UID || 1, // Agar login data na mile to testing ke liye 1
      Name: name,                      // Controller expects 'Name'
      Relationship: relation           // Controller expects 'Relationship'
    };

    try {
      // 👈 URL aapke FamilyMemberController ke mutabiq
      const response = await fetch("http://10.171.149.23:5007/api/FamilyMember", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(memberData)
      });

      if (response.ok) {
        Alert.alert("Success", "Family Member Added! ✅");
        navigation.goBack();
      } else {
        const errorMsg = await response.text();
        Alert.alert("Error", errorMsg || "Could not add member");
      }
    } catch (error) {
      console.log("Post Error:", error);
      Alert.alert("Error", "API server not reachable ❌");
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <LinearGradient colors={['#6A5AE0', '#5A35F0']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Add Family Member</Text>
      </LinearGradient>

      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <View style={styles.inputContainer}>
          <Icon name="person" size={20} color="#666" />
          <TextInput
            placeholder="Member Name"
            placeholderTextColor="#999"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />
        </View>

        <Text style={styles.label}>Relationship</Text>
        <View style={styles.dropdownWrapper}>
          <Icon name="group" size={20} color="#666" style={{marginLeft: 10}} />
          <Picker
            selectedValue={relation}
            onValueChange={(itemValue) => setRelation(itemValue)}
            style={styles.picker}
            dropdownIconColor="#000"
          >
            <Picker.Item label="Sister" value="Sister" color="#000" />
            <Picker.Item label="Brother" value="Brother" color="#000" />
            <Picker.Item label="Son" value="Son" color="#000" />
            <Picker.Item label="Daughter" value="Daughter" color="#000" />
            <Picker.Item label="Father" value="Father" color="#000" />
            <Picker.Item label="Mother" value="Mother" color="#000" />
          </Picker>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSaveMember}>
        <Text style={styles.btnText}>Save Member</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  header: { padding: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  back: { color: '#fff', fontSize: 16 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginTop: 10 },
  card: { backgroundColor: '#fff', margin: 15, padding: 20, borderRadius: 15, elevation: 3 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#555', marginBottom: 5, marginTop: 10 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#eee', borderRadius: 10, paddingHorizontal: 10, marginVertical: 5 },
  input: { flex: 1, padding: 12, color: '#000' },
  dropdownWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#eee', borderRadius: 10, marginVertical: 5 },
  picker: { flex: 1, color: '#000' },
  button: { backgroundColor: '#5A35F0', margin: 15, padding: 18, borderRadius: 15, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});