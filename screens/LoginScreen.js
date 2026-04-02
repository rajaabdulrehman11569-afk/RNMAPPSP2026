import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
      
      {/* Top Section */}
      <LinearGradient colors={['#3A4DFF', '#1E2ABF']} style={styles.top}>
        <Text style={styles.title}>Home Budgeting</Text>

        <Image
          source={require('../assests/budget.png')} // ✅ make sure path is correct
          style={styles.image}
        />
      </LinearGradient>

      {/* Bottom Section */}
      <View style={styles.bottom}>
        <Text style={styles.subtitle}>Welcome Back!</Text>

        {/* Email Input */}
        <View style={styles.inputContainer}>
          <Icon name="email" size={20} color="#666" style={styles.icon} />
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            style={styles.input}
            placeholderTextColor="#999"
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputContainer}>
          <Icon name="lock" size={20} color="#666" style={styles.icon} />
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
            placeholderTextColor="#999"
          />
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  top: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },

  title: {
    fontSize: 26,
    color: '#fff',
    fontWeight: 'bold'
  },

  image: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    marginTop: 20
  },

  bottom: {
    flex: 1,
    backgroundColor: '#eee',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
    justifyContent: 'center'
  },

  subtitle: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 30,
    fontWeight: 'bold'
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
    fontSize: 18,
    fontWeight: 'bold'
  }
});