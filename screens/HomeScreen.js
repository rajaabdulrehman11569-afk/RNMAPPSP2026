import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      <LinearGradient colors={['#3A4DFF', '#1E2ABF']} style={styles.top}>
        <Text style={styles.title}>Home Budgeting</Text>

        <Image
          source={require('../assests/budget.png')} // ✅ fixed path
          style={styles.image}
        />
      </LinearGradient>

      <View style={styles.bottom}>
        <Text style={styles.subtitle}>
          Best way to manage your money......
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Signup')}
        >
          <Text style={styles.btnText}>Sign up</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('LogIn')}
        >
          <Text style={styles.btnText}>Sign in</Text>
        </TouchableOpacity>
      </View>

    </View>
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

  // ✅ UPDATED IMAGE STYLE (full responsive size)
  image: { 
    width: '100%', 
    height: '70%', 
    resizeMode: 'contain', // use 'cover' if you want full fill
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
    fontSize: 20, 
    textAlign: 'center', 
    marginBottom: 30 
  },

  button: {
    backgroundColor: '#5A35F0',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10
  },

  btnText: { 
    color: '#fff', 
    textAlign: 'center', 
    fontSize: 18 
  }
});