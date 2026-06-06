// import React from 'react';
// import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

// export default function HomeScreen({ navigation }) {
//   return (
//     <View style={styles.container}>
      
//       {/* 🔥 TOP SECTION WITH FULL IMAGE */}
//       <View style={styles.top}>
//         <ImageBackground
//           source={require('../assets/budget.png1.png')}
//           style={styles.image}
//           resizeMode="cover"
//         >
//           {/* 🔥 LIGHT overlay (image clear dikhe gi) */}
//           <LinearGradient 
//             colors={['rgba(58,77,255,0.3)', 'rgba(30,42,191,0.4)']} 
//             style={styles.overlay}
//           >
//             {/* 🔥 TEXT UPPER SIDE
//             <Text style={styles.title}>Home Budgeting</Text> */}
//           </LinearGradient>
//         </ImageBackground>
//       </View>

//       {/* 🔥 BOTTOM CURVED BOX */}
//       <View style={styles.bottom}>
//         <Text style={styles.subtitle}>
//           Best way to manage your money......
//         </Text>

//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => navigation.navigate('Signup')}
//         >
//           <Text style={styles.btnText}>Sign up</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => navigation.navigate('LogIn')}
//         >
//           <Text style={styles.btnText}>Sign in</Text>
//         </TouchableOpacity>
//       </View>

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },

//   top: { 
//     flex: 1.2 
//   },

//   image: {
//     width: '100%',
//     height: '100%',
//   },

//   // 🔥 TEXT KO UPPER LE GAYA
//   overlay: {
//     flex: 1,
//     justifyContent: 'flex-start', // 👈 upar le gaya
//     alignItems: 'center',
//     paddingTop: 60, // 👈 thoda gap top se
//   },

//   title: { 
//     fontSize: 28, 
//     color: '#fff', 
//     fontWeight: 'bold' 
//   },

//   bottom: {
//     flex: 1,
//     backgroundColor: '#fff',
//     borderTopLeftRadius: 40,
//     borderTopRightRadius: 40,
//     padding: 20,
//     justifyContent: 'center',
//     marginTop: -40
//   },

//   subtitle: { 
//     fontSize: 20, 
//     textAlign: 'center', 
//     marginBottom: 30 
//   },

//   button: {
//     backgroundColor: '#5A35F0',
//     padding: 15,
//     borderRadius: 10,
//     marginVertical: 10
//   },

//   btnText: { 
//     color: '#fff', 
//     textAlign: 'center', 
//     fontSize: 18 
//   }
// }

import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";


const HomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        <Text style={styles.appTitle}>Flower Garden</Text>

        <Text style={styles.welcome}>Welcome, Admin!</Text>
        <Text style={styles.subtitle}>Manage your gardens, flowers and gardeners.</Text>

        {/* Add Garden */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#F0FAF4' }]}
          onPress={() => navigation.navigate('AddGarden')}
        >
          {/* <View style={[styles.iconBox, { backgroundColor: '#D4F0E0' }]}>
            <Text style={styles.icon}>🌱</Text>
          </View> */}
          <Text style={[styles.cardText, { color: '#27AE60' }]}>Add Garden</Text>
          <Text style={[styles.arrow, { color: '#27AE60' }]}>›</Text>
        </TouchableOpacity>

        {/* Add Flower */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#FFF0F7' }]}
          onPress={() => navigation.navigate('AddFlower')}
        >
          {/* <View style={[styles.iconBox, { backgroundColor: '#FFD6EC' }]}>
            <Text style={styles.icon}>🌸</Text>
          </View> */}
          <Text style={[styles.cardText, { color: '#E91E8C' }]}>Add Flower</Text>
          <Text style={[styles.arrow, { color: '#E91E8C' }]}>›</Text>
        </TouchableOpacity>

        {/* Add Gardener */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#FFF8EC' }]}
          onPress={() => navigation.navigate('AddGardener')}
        >
          {/* <View style={[styles.iconBox, { backgroundColor: '#FFE8B8' }]}>
            <Text style={styles.icon}>👷</Text>
          </View> */}
          <Text style={[styles.cardText, { color: '#F39C12' }]}>Add Gardener</Text>
          <Text style={[styles.arrow, { color: '#F39C12' }]}>›</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 40 },
  appTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
    textAlign: 'center',
    marginBottom: 28,
  },
  welcome: { fontSize: 22, fontWeight: '700', color: '#111', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#777', marginBottom: 30 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  icon: { fontSize: 22 },
  cardText: { flex: 1, fontSize: 16, fontWeight: '600' },
  arrow: { fontSize: 26, fontWeight: '300' },
});

export default HomeScreen;
