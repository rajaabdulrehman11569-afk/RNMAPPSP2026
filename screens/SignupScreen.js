import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
      
      {/* Top Gradient Section */}
      <LinearGradient colors={['#3A4DFF', '#1E2ABF']} style={styles.top}>
        <Text style={styles.title}>Home Budgeting</Text>

        {/* ✅ Image Added */}
        <Image
          source={require('../assests/budget.png')} 
          style={styles.image}
        />
      </LinearGradient>

      {/* Form Section */}
      <View style={styles.form}>

        {/* Name */}
        <View style={styles.inputContainer}>
          <Icon name="person" size={20} color="#666" style={styles.icon} />
          <TextInput
            placeholder="Name"
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholderTextColor="#999"
          />
        </View>

        {/* Password */}
        <View style={styles.inputContainer}>
          <Icon name="lock" size={20} color="#666" style={styles.icon} />
          <TextInput
            placeholder="Password"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholderTextColor="#999"
          />
        </View>

        {/* Email */}
        <View style={styles.inputContainer}>
          <Icon name="email" size={20} color="#666" style={styles.icon} />
          <TextInput
            placeholder="Email"
            keyboardType="email-address"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholderTextColor="#999"
          />
        </View>

        {/* Phone */}
        <View style={styles.inputContainer}>
          <Icon name="phone" size={20} color="#666" style={styles.icon} />
          <TextInput
            placeholder="Phone"
            keyboardType="phone-pad"
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholderTextColor="#999"
          />
        </View>

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            console.log({ name, password, email, phone });
            navigation.navigate('Dashboard');
          }}
        >
          <Text style={styles.btnText}>Sign Up</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  top: {
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center'
  },

  title: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold'
  },

  image: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
    marginTop: 15
  },

  form: {
    flex: 1,
    backgroundColor: '#eee',
    padding: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    marginVertical: 10,
    paddingHorizontal: 10
  },

  icon: {
    marginRight: 10
  },

  input: {
    flex: 1,
    paddingVertical: 15,
    color: '#000'
  },

  button: {
    backgroundColor: '#5A35F0',
    padding: 15,
    borderRadius: 10,
    marginTop: 20
  },

  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16
  }
});