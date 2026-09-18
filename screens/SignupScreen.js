import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  ImageBackground,
  Alert 
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function SignupScreen({ navigation }) {
  // --- SAB HOOKS BILKUL TOP PAR HONE CHAHIYEN ---
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password || !phone) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      console.log("Calling Signup API...");

      const response = await fetch("http://192.168.43.126:5007/api/Users/AddUser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          Name: name,         // C# backend model ke mutabiq keys capital hain
          Email: email,
          Password: password,
          Phone: phone
        })
      });

      console.log("Status Code:", response.status);
      const result = await response.text();
      console.log("Server Response Text:", result);

      if (response.ok) {
        Alert.alert("Success", "User Registered Successfully ✅");
        setName('');
        setEmail('');
        setPassword('');
        setPhone('');
        navigation.navigate("LogIn");
      } else {
        Alert.alert("Signup Failed", result || "Something went wrong on the server.");
      }

    } catch (error) {
      console.log("API ERROR:", error);
      Alert.alert("Connection Error", "API not reachable ❌. Please check your network/IP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
      <View style={styles.top}>
        <ImageBackground
          source={require('../assets/budget.png1.png')}
          style={styles.image}
          resizeMode="cover"
        >
          <LinearGradient 
            colors={['rgba(58,77,255,0.3)', 'rgba(30,42,191,0.4)']} 
            style={styles.overlay}
          />
        </ImageBackground>
      </View>

      <View style={styles.form}>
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

        <View style={styles.inputContainer}>
          <Icon name="email" size={20} color="#666" style={styles.icon} />
          <TextInput
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholderTextColor="#999"
          />
        </View>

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

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.7 }]}
          onPress={handleSignup}
          disabled={loading}
        >
          <Text style={styles.btnText}>{loading ? "Signing up..." : "Sign Up"}</Text>
        </TouchableOpacity>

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
  top: { height: 250 },
  image: { width: '100%', height: '100%' },
  overlay: { flex: 1, justifyContent: 'flex-start', alignItems: 'center', paddingTop: 20 },
  form: { flex: 1, backgroundColor: '#fff', padding: 20, marginTop: 10 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f5f5f5', borderRadius: 10, marginVertical: 10, paddingHorizontal: 10 },
  icon: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 15, color: '#000' },
  button: { backgroundColor: '#5A35F0', padding: 15, borderRadius: 10, marginTop: 20 },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
  loginContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 15 },
  loginText: { color: '#555', fontSize: 14 },
  loginLink: { color: 'green', fontSize: 14, fontWeight: 'bold' }
});