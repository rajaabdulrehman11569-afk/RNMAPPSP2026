import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function AddFamilyMemberScreen({ navigation }) {

  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <LinearGradient colors={['#6A5AE0', '#5A35F0']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Add Family Member</Text>
        {/* <Text style={styles.subtitle}>Add new member details</Text> */}
      </LinearGradient>

      {/* FORM */}
      <View style={styles.card}>

        {/* NAME */}
        <View style={styles.inputContainer}>
          <Icon name="person" size={20} color="#666" />
          <TextInput
            placeholder="Name"
            placeholderTextColor="#999"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* RELATION */}
        <View style={styles.inputContainer}>
          <Icon name="group" size={20} color="#666" />
          <TextInput
            placeholder="Relation (e.g. Brother)"
            placeholderTextColor="#999"
            style={styles.input}
            value={relation}
            onChangeText={setRelation}
          />
        </View>

        {/* PHONE */}
        {/* <View style={styles.inputContainer}>
          <Icon name="phone" size={20} color="#666" />
          <TextInput
            placeholder="Phone"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
          />
        </View> */}

      </View>

      {/* SAVE BUTTON */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.btnText}>Save Member</Text>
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
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10
  },

  subtitle: {
    color: '#fff',
    marginTop: 5
  },

  card: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 15,
    elevation: 3
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    borderRadius: 10,
    marginVertical: 10,
    paddingHorizontal: 10
  },

  input: {
    flex: 1,
    padding: 12,
    color: '#000',
    fontWeight: 'bold'
  },

  button: {
    backgroundColor: '#5A35F0',
    margin: 15,
    padding: 15,
    borderRadius: 15,
    alignItems: 'center'
  },

  btnText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});