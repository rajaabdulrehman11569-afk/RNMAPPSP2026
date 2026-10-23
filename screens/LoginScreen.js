// import React, { useState } from 'react';
// import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ImageBackground, Alert } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/MaterialIcons';

// export default function LoginScreen({ navigation }) {

//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   // 🔥 LOGIN API FUNCTION (NEW)
//   const handleLogin = async () => {
//   if (!email || !password) {
//     Alert.alert("Error", "Please enter email and password");
//     return;
//   }

//   try {
//     const response = await fetch("http://192.168.43.126:5007/api/Users/Login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         email: email,
//         password: password
//       })
//     });

//     console.log("Status:", response.status);

//     // 🔴 SUCCESS (backend returns user object)
//     if (response.status === 200) {
//       const user = await response.json();   // 👈 backend se data

//       console.log("User Data:", user);

//       Alert.alert("Success", `Welcome ${user.name} ✅`);

//       // 👉 Dashboard navigation with user
//       navigation.navigate('Dashboard', { user });

//     } 
//     // 🔴 WRONG LOGIN
//     else if (response.status === 401) {
//       const msg = await response.text();
//       Alert.alert("Error", msg);
//     } 
//     // 🔴 OTHER ERROR
//     else {
//       const msg = await response.text();
//       Alert.alert("Error", msg || "Something went wrong");
//     }

//   } catch (error) {
//     console.log("LOGIN ERROR:", error);
//     Alert.alert("Error", "API not reachable ❌");
//   }
// };

//   return (
//     <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
      
//       {/* 🔥 TOP IMAGE */}
//       <View style={styles.top}>
//         <ImageBackground
//           source={require('../assets/budget.png1.png')}
//           style={styles.image}
//           resizeMode="cover"
//         >
//           <LinearGradient 
//             colors={['rgba(58,77,255,0.3)', 'rgba(30,42,191,0.4)']} 
//             style={styles.overlay}
//           >
//           </LinearGradient>
//         </ImageBackground>
//       </View>

//       {/* 🔥 CURVED WHITE BOX */}
//       <View style={styles.bottom}>

//         {/* Email Input */}
//         <View style={styles.inputContainer}>
//           <Icon name="email" size={20} color="#666" style={styles.icon} />
//           <TextInput
//             placeholder="Email"
//             value={email}
//             onChangeText={setEmail}
//             keyboardType="email-address"
//             style={styles.input}
//             placeholderTextColor="#999"
//           />
//         </View>

//         {/* Password Input */}
//         <View style={styles.inputContainer}>
//           <Icon name="lock" size={20} color="#666" style={styles.icon} />
//           <TextInput
//             placeholder="Password"
//             value={password}
//             onChangeText={setPassword}
//             secureTextEntry
//             style={styles.input}
//             placeholderTextColor="#999"
//           />
//         </View>

//         {/* Login Button */}
//         <TouchableOpacity
//           style={styles.button}
//           onPress={handleLogin}   // 🔥 ONLY CHANGE HERE
//         >
//           <Text style={styles.btnText}>Login</Text>
//         </TouchableOpacity>

//         {/* Create Account */}
//         <View style={styles.signupContainer}>
//           <Text style={styles.signupText}>Create account? </Text>
//           <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
//             <Text style={styles.signupLink}>Sign Up</Text>
//           </TouchableOpacity>
//         </View>

//       </View>
//     </ScrollView>
//   );
// }
// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#fff' },

//   top: {
//     height: 300
//   },

//   image: {
//     width: '100%',
//     height: '100%'
//   },

//   overlay: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center'
//   },

//   title: {
//     fontSize: 26,
//     color: '#fff',
//     fontWeight: 'bold'
//   },

//   // 🔥 GAP INCREASED HERE
//   bottom: {
//     flex: 1,
//     backgroundColor: '#fff',
//     borderTopLeftRadius: 40,
//     borderTopRightRadius: 40,
//     padding: 20,
//     marginTop: 10   // 👈 pehle -20 tha, ab positive kar diya (clear gap)
//   },

//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#f5f5f5',
//     borderRadius: 10,
//     marginVertical: 10,
//     paddingHorizontal: 10
//   },

//   icon: {
//     marginRight: 10
//   },

//   input: {
//     flex: 1,
//     paddingVertical: 15,
//     color: '#000'
//   },

//   button: {
//     backgroundColor: '#5A35F0',
//     padding: 15,
//     borderRadius: 10,
//     marginTop: 20
//   },

//   btnText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontSize: 18,
//     fontWeight: 'bold'
//   },

//   signupContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginTop: 15
//   },

//   signupText: {
//     color: '#555',
//     fontSize: 14
//   },

//   signupLink: {
//     color: 'green',
//     fontSize: 14,
//     fontWeight: 'bold'
//   }
// });
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ImageBackground, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    try {
      const response = await fetch("http://192.168.43.126:5007/api/Users/Login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password
        })
      });

      console.log("Status:", response.status);

      if (response.status === 200) {
        const user = await response.json(); 
        console.log("User Data:", user);

        Alert.alert("Success", `Welcome ${user.name || user.Name || 'User'} ✅`);

        // 👉 Pass user object to Dashboard using replace to avoid going back to login on back-press
        navigation.replace('Dashboard', { user });
      } 
      else if (response.status === 401) {
        const msg = await response.text();
        Alert.alert("Error", msg || "Invalid credentials");
      } 
      else {
        const msg = await response.text();
        Alert.alert("Error", msg || "Something went wrong");
      }

    } catch (error) {
      console.log("LOGIN ERROR:", error);
      Alert.alert("Error", "API not reachable ❌");
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
      
      {/* TOP IMAGE */}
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
          </LinearGradient>
        </ImageBackground>
      </View>

      {/* CURVED WHITE BOX */}
      <View style={styles.bottom}>

        {/* Email Input */}
        <View style={styles.inputContainer}>
          <Icon name="email" size={20} color="#666" style={styles.icon} />
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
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
          onPress={handleLogin}
        >
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>

        {/* Create Account */}
        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>Create account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.signupLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  top: { height: 300 },
  image: { width: '100%', height: '100%' },
  overlay: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  bottom: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 20,
    marginTop: 10
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    marginVertical: 10,
    paddingHorizontal: 10
  },
  icon: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 15, color: '#000' },
  button: {
    backgroundColor: '#5A35F0',
    padding: 15,
    borderRadius: 10,
    marginTop: 20
  },
  btnText: { color: '#fff', textAlign: 'center', fontSize: 18, fontWeight: 'bold' },
  signupContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 15 },
  signupText: { color: '#555', fontSize: 14 },
  signupLink: { color: 'green', fontSize: 14, fontWeight: 'bold' }
});