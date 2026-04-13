import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ImageBackground } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
      
      {/* 🔥 TOP IMAGE */}
      <View style={styles.top}>
        <ImageBackground
          source={require('../assets/budget.png1.png')}
          style={styles.image}
          resizeMode="cover"
        >
          <LinearGradient 
            colors={['rgba(58,77,255,0.3)', 'rgba(30,42,191,0.4)']} 
            style={styles.overlay}
          >
            {/* <Text style={styles.title}>Home Budgeting</Text> */}
          </LinearGradient>
        </ImageBackground>
      </View>

      {/* 🔥 FORM */}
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
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Text style={styles.btnText}>Sign Up</Text>
        </TouchableOpacity>

        {/* Login Link */}
        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('LogIn')}>
            <Text style={styles.loginLink}>Login</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  top: {
    height: 300
  },

  image: {
    width: '100%',
    height: '100%'
  },

  overlay: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 20
  },

  title: {
    fontSize: 26,
    color: '#fff',
    fontWeight: 'bold'
  },

  // 🔥 FIXED (NO OVERLAP)
  form: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    marginTop: 10 // ✅ ab gap hai, image cut nahi hogi
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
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
  },

  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15
  },

  loginText: {
    color: '#555',
    fontSize: 14
  },

  loginLink: {
    color: '#5A35F0',
    fontSize: 14,
    fontWeight: 'bold'
  }
});