import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      {/* 🔥 TOP SECTION WITH FULL IMAGE */}
      <View style={styles.top}>
        <ImageBackground
          source={require('../assets/budget.png1.png')}
          style={styles.image}
          resizeMode="cover"
        >
          {/* 🔥 LIGHT overlay (image clear dikhe gi) */}
          <LinearGradient 
            colors={['rgba(58,77,255,0.3)', 'rgba(30,42,191,0.4)']} 
            style={styles.overlay}
          >
            {/* 🔥 TEXT UPPER SIDE
            <Text style={styles.title}>Home Budgeting</Text> */}
          </LinearGradient>
        </ImageBackground>
      </View>

      {/* 🔥 BOTTOM CURVED BOX */}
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
    flex: 1.2 
  },

  image: {
    width: '100%',
    height: '100%',
  },

  // 🔥 TEXT KO UPPER LE GAYA
  overlay: {
    flex: 1,
    justifyContent: 'flex-start', // 👈 upar le gaya
    alignItems: 'center',
    paddingTop: 60, // 👈 thoda gap top se
  },

  title: { 
    fontSize: 28, 
    color: '#fff', 
    fontWeight: 'bold' 
  },

  bottom: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 20,
    justifyContent: 'center',
    marginTop: -40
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
}

);