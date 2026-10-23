// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   SafeAreaView,
//   Alert,
//   ActivityIndicator
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { Picker } from '@react-native-picker/picker';

// export default function AddFamilyMemberScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = parseInt(user?.uid || user?.UID || user?.id || user?.UserId || 1);

//   const [name, setName] = useState('');
//   const [relation, setRelation] = useState('Brother');
//   const [loading, setLoading] = useState(false);

//   // List States
//   const [familyMembers, setFamilyMembers] = useState([]);
//   const [fetchingList, setFetchingList] = useState(false);

//   // API Base URL
//   const API_BASE_URL = "http://192.168.43.126:5007/api/FamilyMember";

//   useEffect(() => {
//     fetchFamilyMembers();
//   }, [userId]);

//   const fetchFamilyMembers = async () => {
//     setFetchingList(true);
//     try {
//       const response = await fetch(`${API_BASE_URL}/byUser/${userId}`);

//       if (response.ok) {
//         const data = await response.json();
//         setFamilyMembers(data);
//       } else {
//         console.log("Failed to fetch family members:", response.status);
//       }
//     } catch (error) {
//       console.log("Fetch Error:", error);
//     } finally {
//       setFetchingList(false);
//     }
//   };

//   const handleSaveMember = async () => {
//     if (!name.trim()) {
//       Alert.alert("Error", "Please enter a name");
//       return;
//     }

//     setLoading(true);
//     const memberData = {
//       UID: userId,
//       Name: name.trim(),
//       Relationship: relation
//     };

//     try {
//       const response = await fetch(API_BASE_URL, {
//         method: "POST",
//         headers: {
//           "Accept": "application/json",
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify(memberData)
//       });

//       if (response.ok) {
//         Alert.alert("Success", "Family Member Added! ✅");
//         setName('');
//         fetchFamilyMembers(); // Reload list after saving
//       } else {
//         const responseText = await response.text();
//         Alert.alert("Error", responseText || "Could not add member");
//       }
//     } catch (error) {
//       Alert.alert("Connection Error", "API server not reachable.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>

//         {/* HEADER */}
//         <View style={styles.header}>
//           <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
//             <Icon name="chevron-left" size={24} color="#fff" />
//             <Text style={styles.backText}>Back</Text>
//           </TouchableOpacity>

//           <View style={styles.headerContent}>
//             <View style={styles.headerIconContainer}>
//               <Icon name="account-plus-outline" size={28} color="#6A5AE0" />
//             </View>
//             <View>
//               <Text style={styles.headerTitle}>Add Family Member</Text>
//               <Text style={styles.headerSubtitle}>User ID: {userId}</Text>
//             </View>
//           </View>
//         </View>

//         {/* FORM CONTAINER */}
//         <View style={styles.form}>
//           <Text style={styles.label}>Name</Text>
//           <View style={styles.inputCard}>
//             <Icon name="account-outline" size={20} color="#555" style={styles.fieldIcon} />
//             <TextInput
//               placeholder="Member Name"
//               placeholderTextColor="#999"
//               style={styles.textInput}
//               value={name}
//               onChangeText={setName}
//             />
//           </View>

//           <Text style={styles.label}>Relationship</Text>
//           <View style={styles.inputCard}>
//             <Icon name="account-group-outline" size={20} color="#555" style={styles.fieldIcon} />
//             <View style={styles.pickerWrapper}>
//               <Picker
//                 selectedValue={relation}
//                 onValueChange={(itemValue) => setRelation(itemValue)}
//                 style={styles.picker}
//               >
//                 <Picker.Item label="Sister" value="Sister" />
//                 <Picker.Item label="Brother" value="Brother" />
//                 <Picker.Item label="Son" value="Son" />
//                 <Picker.Item label="Daughter" value="Daughter" />
//                 <Picker.Item label="Father" value="Father" />
//                 <Picker.Item label="Mother" value="Mother" />
//                 <Picker.Item label="Husband" value="Husband" />
//                 <Picker.Item label="Wife" value="Wife" />
//               </Picker>
//             </View>
//           </View>

//           <TouchableOpacity
//             style={[styles.saveBtn, loading && { opacity: 0.7 }]}
//             activeOpacity={0.8}
//             onPress={handleSaveMember}
//             disabled={loading}
//           >
//             {loading ? (
//               <ActivityIndicator color="#fff" />
//             ) : (
//               <>
//                 <Icon name="content-save-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
//                 <Text style={styles.saveBtnText}>Save Member</Text>
//               </>
//             )}
//           </TouchableOpacity>

//           {/* FAMILY MEMBERS LIST DISPLAY */}
//           <View style={styles.listHeaderContainer}>
//             <Text style={styles.listTitle}>Existing Family Members ({familyMembers.length})</Text>
//             <TouchableOpacity onPress={fetchFamilyMembers}>
//               <Icon name="refresh" size={22} color="#6A5AE0" />
//             </TouchableOpacity>
//           </View>

//           {fetchingList ? (
//             <ActivityIndicator size="small" color="#6A5AE0" style={{ marginTop: 20 }} />
//           ) : familyMembers.length === 0 ? (
//             <View style={styles.emptyContainer}>
//               <Text style={styles.emptyText}>No family members added yet.</Text>
//             </View>
//           ) : (
//             familyMembers.map((item, index) => {
//               // Casing fallback (CamelCase / PascalCase both handled)
//               const memberName = item.Name || item.name;
//               const memberRelation = item.Relationship || item.relationship;
//               const id = item.MemberID || item.memberID || index.toString();

//               return (
//                 <View key={id} style={styles.memberCard}>
//                   <View style={styles.avatarIcon}>
//                     <Icon name="account-circle-outline" size={36} color="#6A5AE0" />
//                   </View>
//                   <View style={{ flex: 1 }}>
//                     <Text style={styles.memberName}>{memberName}</Text>
//                     <Text style={styles.memberRelation}>{memberRelation}</Text>
//                   </View>
//                 </View>
//               );
//             })
//           )}

//         </View>

//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F7F8FA' },
//   header: {
//     backgroundColor: '#6A5AE0',
//     paddingTop: 15,
//     paddingBottom: 25,
//     paddingHorizontal: 20,
//     borderBottomLeftRadius: 24,
//     borderBottomRightRadius: 24,
//   },
//   backBtn: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
//   backText: { color: '#fff', fontSize: 16, marginLeft: 2 },
//   headerContent: { flexDirection: 'row', alignItems: 'center' },
//   headerIconContainer: {
//     width: 46,
//     height: 46,
//     borderRadius: 12,
//     backgroundColor: '#ffffff',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 14,
//   },
//   headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   headerSubtitle: { color: '#E0DBFF', fontSize: 13, marginTop: 2 },
//   form: { paddingHorizontal: 20, paddingTop: 10 },
//   label: { fontSize: 13, color: '#666', fontWeight: '600', marginTop: 12, marginBottom: 6 },
//   inputCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//     borderRadius: 12,
//     height: 48,
//     paddingHorizontal: 12,
//   },
//   fieldIcon: { marginRight: 8 },
//   pickerWrapper: { flex: 1, justifyContent: 'center' },
//   picker: { color: '#2D3748', marginLeft: -10 },
//   textInput: { flex: 1, color: '#2D3748', fontSize: 14, fontWeight: '500' },
//   saveBtn: {
//     backgroundColor: '#5A35F0',
//     height: 48,
//     borderRadius: 12,
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 25,
//     elevation: 2,
//   },
//   saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },

//   // List Styling
//   listHeaderContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginTop: 25,
//     marginBottom: 12,
//   },
//   listTitle: { fontSize: 15, fontWeight: 'bold', color: '#333' },
//   memberCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FFF',
//     padding: 12,
//     borderRadius: 12,
//     marginBottom: 10,
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//   },
//   avatarIcon: { marginRight: 12 },
//   memberName: { fontSize: 15, fontWeight: 'bold', color: '#2D3748' },
//   memberRelation: { fontSize: 13, color: '#718096' },
//   emptyContainer: { alignItems: 'center', marginTop: 20 },
//   emptyText: { color: '#A0AEC0', fontSize: 14 },
// });
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   SafeAreaView,
//   Alert,
//   ActivityIndicator,
//   Keyboard
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// // Fixed relationship (ab dropdown nahi, sirf ye label dikhega)
// const RELATION_LABEL = 'Family Member';

// export default function AddFamilyMemberScreen({ navigation, route }) {
//   const user = route.params?.user;
//   const userId = parseInt(user?.uid || user?.UID || user?.id || user?.UserId || 1);

//   // Search states
//   const [searchEmail, setSearchEmail] = useState('');
//   const [searching, setSearching] = useState(false);
//   const [foundUser, setFoundUser] = useState(null);
//   const [searchMessage, setSearchMessage] = useState('');

//   const [loading, setLoading] = useState(false);

//   // List States
//   const [familyMembers, setFamilyMembers] = useState([]);
//   const [fetchingList, setFetchingList] = useState(false);

//   // API URLs
//   const API_ROOT = "http://192.168.43.126:5007/api";
//   const API_BASE_URL = `${API_ROOT}/FamilyMember`;
//   // ⚠️ Apne backend ka sahi "email se user dhoondne" wala endpoint yahan lagayen
//   const SEARCH_URL = (email) => `${API_ROOT}/User/searchByEmail?email=${encodeURIComponent(email)}`;

//   useEffect(() => {
//     fetchFamilyMembers();
//   }, [userId]);

//   // User object ke fields (casing dono handle)
//   const getUserName = (u) => u?.Name || u?.name || u?.FullName || u?.fullName || 'User';
//   const getUserEmail = (u) => u?.Email || u?.email || '';
//   const getUserId = (u) => parseInt(u?.UID || u?.uid || u?.UserId || u?.userId || u?.id || u?.Id);

//   const fetchFamilyMembers = async () => {
//     setFetchingList(true);
//     try {
//       const response = await fetch(`${API_BASE_URL}/byUser/${userId}`);

//       if (response.ok) {
//         const data = await response.json();
//         setFamilyMembers(Array.isArray(data) ? data : []);
//       } else {
//         console.log("Failed to fetch family members:", response.status);
//       }
//     } catch (error) {
//       console.log("Fetch Error:", error);
//     } finally {
//       setFetchingList(false);
//     }
//   };

//   const handleSearch = async () => {
//     const email = searchEmail.trim();
//     Keyboard.dismiss();

//     if (!email) {
//       Alert.alert("Error", "Please enter an email to search");
//       return;
//     }
//     if (!/^\S+@\S+\.\S+$/.test(email)) {
//       Alert.alert("Error", "Please enter a valid email address");
//       return;
//     }

//     setSearching(true);
//     setFoundUser(null);
//     setSearchMessage('');

//     try {
//       const response = await fetch(SEARCH_URL(email), {
//         headers: { "Accept": "application/json" }
//       });

//       if (response.ok) {
//         const data = await response.json();
//         // API ek object ya array dono return kare to handle ho jaye
//         const result = Array.isArray(data) ? data[0] : data;

//         if (!result) {
//           setSearchMessage("No user found with this email.");
//         } else if (getUserId(result) === userId) {
//           setSearchMessage("You cannot add yourself as a family member.");
//         } else {
//           setFoundUser(result);
//         }
//       } else if (response.status === 404) {
//         setSearchMessage("No user found with this email.");
//       } else {
//         setSearchMessage("Search failed. Please try again.");
//       }
//     } catch (error) {
//       console.log("Search Error:", error);
//       Alert.alert("Connection Error", "API server not reachable.");
//     } finally {
//       setSearching(false);
//     }
//   };

//   const isAlreadyAdded = (u) => {
//     const targetId = getUserId(u);
//     const targetEmail = getUserEmail(u).toLowerCase();
//     return familyMembers.some((m) => {
//       const mId = parseInt(m.MemberUID || m.memberUID || m.MemberUserId || m.memberUserId);
//       const mEmail = (m.Email || m.email || '').toLowerCase();
//       return (mId && mId === targetId) || (mEmail && mEmail === targetEmail);
//     });
//   };

//   const handleAddMember = async () => {
//     if (!foundUser) return;

//     if (isAlreadyAdded(foundUser)) {
//       Alert.alert("Already Added", "This user is already in your family members.");
//       return;
//     }

//     setLoading(true);
//     const memberData = {
//       UID: userId,                         // jis user ne add kiya
//       MemberUID: getUserId(foundUser),     // jis user ko add kiya (backend model me ye field honi chahiye)
//       Name: getUserName(foundUser),
//       Email: getUserEmail(foundUser),
//       Relationship: RELATION_LABEL
//     };

//     try {
//       const response = await fetch(API_BASE_URL, {
//         method: "POST",
//         headers: {
//           "Accept": "application/json",
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify(memberData)
//       });

//       if (response.ok) {
//         Alert.alert("Success", "Family Member Added! ✅");
//         setSearchEmail('');
//         setFoundUser(null);
//         setSearchMessage('');
//         fetchFamilyMembers(); // Reload list after saving
//       } else {
//         const responseText = await response.text();
//         Alert.alert("Error", responseText || "Could not add member");
//       }
//     } catch (error) {
//       Alert.alert("Connection Error", "API server not reachable.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView
//         contentContainerStyle={{ paddingBottom: 40 }}
//         showsVerticalScrollIndicator={false}
//         keyboardShouldPersistTaps="handled"
//       >

//         {/* HEADER */}
//         <View style={styles.header}>
//           <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
//             <Icon name="chevron-left" size={24} color="#fff" />
//             <Text style={styles.backText}>Back</Text>
//           </TouchableOpacity>

//           <View style={styles.headerContent}>
//             <View style={styles.headerIconContainer}>
//               <Icon name="account-plus-outline" size={28} color="#6A5AE0" />
//             </View>
//             <View>
//               <Text style={styles.headerTitle}>Add Family Member</Text>
//               <Text style={styles.headerSubtitle}>User ID: {userId}</Text>
//             </View>
//           </View>
//         </View>

//         {/* FORM CONTAINER */}
//         <View style={styles.form}>
//           <Text style={styles.label}>Search User by Email</Text>
//           <View style={styles.searchRow}>
//             <View style={[styles.inputCard, { flex: 1 }]}>
//               <Icon name="email-search-outline" size={20} color="#555" style={styles.fieldIcon} />
//               <TextInput
//                 placeholder="Enter user email"
//                 placeholderTextColor="#999"
//                 style={styles.textInput}
//                 value={searchEmail}
//                 onChangeText={(t) => {
//                   setSearchEmail(t);
//                   setFoundUser(null);
//                   setSearchMessage('');
//                 }}
//                 keyboardType="email-address"
//                 autoCapitalize="none"
//                 autoCorrect={false}
//                 returnKeyType="search"
//                 onSubmitEditing={handleSearch}
//               />
//             </View>
//             <TouchableOpacity
//               style={[styles.searchBtn, searching && { opacity: 0.7 }]}
//               activeOpacity={0.8}
//               onPress={handleSearch}
//               disabled={searching}
//             >
//               {searching ? (
//                 <ActivityIndicator color="#fff" size="small" />
//               ) : (
//                 <Icon name="magnify" size={24} color="#fff" />
//               )}
//             </TouchableOpacity>
//           </View>

//           {/* Search message (not found etc.) */}
//           {!!searchMessage && (
//             <Text style={styles.searchMessage}>{searchMessage}</Text>
//           )}

//           {/* Found user card */}
//           {foundUser && (
//             <View style={styles.resultCard}>
//               <Icon name="account-circle-outline" size={40} color="#6A5AE0" style={{ marginRight: 12 }} />
//               <View style={{ flex: 1 }}>
//                 <Text style={styles.memberName}>{getUserName(foundUser)}</Text>
//                 <Text style={styles.memberRelation}>{getUserEmail(foundUser)}</Text>
//               </View>
//             </View>
//           )}

//           <Text style={styles.label}>Relationship</Text>
//           <View style={styles.inputCard}>
//             <Icon name="account-group-outline" size={20} color="#555" style={styles.fieldIcon} />
//             <Text style={styles.fixedRelationText}>{RELATION_LABEL}</Text>
//           </View>

//           <TouchableOpacity
//             style={[styles.saveBtn, (loading || !foundUser) && { opacity: 0.5 }]}
//             activeOpacity={0.8}
//             onPress={handleAddMember}
//             disabled={loading || !foundUser}
//           >
//             {loading ? (
//               <ActivityIndicator color="#fff" />
//             ) : (
//               <>
//                 <Icon name="account-plus" size={20} color="#fff" style={{ marginRight: 8 }} />
//                 <Text style={styles.saveBtnText}>Add as Family Member</Text>
//               </>
//             )}
//           </TouchableOpacity>

//           {/* FAMILY MEMBERS LIST DISPLAY */}
//           <View style={styles.listHeaderContainer}>
//             <Text style={styles.listTitle}>Existing Family Members ({familyMembers.length})</Text>
//             <TouchableOpacity onPress={fetchFamilyMembers}>
//               <Icon name="refresh" size={22} color="#6A5AE0" />
//             </TouchableOpacity>
//           </View>

//           {fetchingList ? (
//             <ActivityIndicator size="small" color="#6A5AE0" style={{ marginTop: 20 }} />
//           ) : familyMembers.length === 0 ? (
//             <View style={styles.emptyContainer}>
//               <Text style={styles.emptyText}>No family members added yet.</Text>
//             </View>
//           ) : (
//             familyMembers.map((item, index) => {
//               // Casing fallback (CamelCase / PascalCase both handled)
//               const memberName = item.Name || item.name;
//               const memberEmail = item.Email || item.email;
//               const id = item.MemberID || item.memberID || index.toString();

//               return (
//                 <View key={id} style={styles.memberCard}>
//                   <View style={styles.avatarIcon}>
//                     <Icon name="account-circle-outline" size={36} color="#6A5AE0" />
//                   </View>
//                   <View style={{ flex: 1 }}>
//                     <Text style={styles.memberName}>{memberName}</Text>
//                     <Text style={styles.memberRelation}>
//                       {memberEmail ? `${memberEmail} • ` : ''}{RELATION_LABEL}
//                     </Text>
//                   </View>
//                 </View>
//               );
//             })
//           )}

//         </View>

//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F7F8FA' },
//   header: {
//     backgroundColor: '#6A5AE0',
//     paddingTop: 15,
//     paddingBottom: 25,
//     paddingHorizontal: 20,
//     borderBottomLeftRadius: 24,
//     borderBottomRightRadius: 24,
//   },
//   backBtn: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
//   backText: { color: '#fff', fontSize: 16, marginLeft: 2 },
//   headerContent: { flexDirection: 'row', alignItems: 'center' },
//   headerIconContainer: {
//     width: 46,
//     height: 46,
//     borderRadius: 12,
//     backgroundColor: '#ffffff',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 14,
//   },
//   headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   headerSubtitle: { color: '#E0DBFF', fontSize: 13, marginTop: 2 },
//   form: { paddingHorizontal: 20, paddingTop: 10 },
//   label: { fontSize: 13, color: '#666', fontWeight: '600', marginTop: 12, marginBottom: 6 },
//   inputCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//     borderRadius: 12,
//     height: 48,
//     paddingHorizontal: 12,
//   },
//   fieldIcon: { marginRight: 8 },
//   textInput: { flex: 1, color: '#2D3748', fontSize: 14, fontWeight: '500' },
//   fixedRelationText: { flex: 1, color: '#2D3748', fontSize: 14, fontWeight: '600' },

//   // Search
//   searchRow: { flexDirection: 'row', alignItems: 'center' },
//   searchBtn: {
//     backgroundColor: '#5A35F0',
//     width: 48,
//     height: 48,
//     borderRadius: 12,
//     marginLeft: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 2,
//   },
//   searchMessage: { color: '#E53935', fontSize: 13, marginTop: 10 },
//   resultCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#F1EEFF',
//     padding: 12,
//     borderRadius: 12,
//     marginTop: 12,
//     borderWidth: 1,
//     borderColor: '#D9D2FF',
//   },

//   saveBtn: {
//     backgroundColor: '#5A35F0',
//     height: 48,
//     borderRadius: 12,
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 25,
//     elevation: 2,
//   },
//   saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },

//   // List Styling
//   listHeaderContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginTop: 25,
//     marginBottom: 12,
//   },
//   listTitle: { fontSize: 15, fontWeight: 'bold', color: '#333' },
//   memberCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FFF',
//     padding: 12,
//     borderRadius: 12,
//     marginBottom: 10,
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//   },
//   avatarIcon: { marginRight: 12 },
//   memberName: { fontSize: 15, fontWeight: 'bold', color: '#2D3748' },
//   memberRelation: { fontSize: 13, color: '#718096' },
//   emptyContainer: { alignItems: 'center', marginTop: 20 },
//   emptyText: { color: '#A0AEC0', fontSize: 14 },
// });
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  Keyboard
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Fixed relationship (ab dropdown nahi, sirf ye label dikhega)
const RELATION_LABEL = 'Family Member';

export default function AddFamilyMemberScreen({ navigation, route }) {
  const user = route.params?.user;
  const userId = parseInt(user?.uid || user?.UID || user?.id || user?.UserId || 1);

  // Search states
  const [searchEmail, setSearchEmail] = useState('');
  const [searching, setSearching] = useState(false);
  const [foundUser, setFoundUser] = useState(null);
  const [searchMessage, setSearchMessage] = useState('');

  const [loading, setLoading] = useState(false);

  // List States
  const [familyMembers, setFamilyMembers] = useState([]);
  const [fetchingList, setFetchingList] = useState(false);

  // API URLs
  const API_ROOT = "http://192.168.43.126:5007/api";
  const API_BASE_URL = `${API_ROOT}/FamilyMember`;
  // ⚠️ Apne backend ka sahi "email se user dhoondne" wala endpoint yahan lagayen
  const SEARCH_URL = (email) => `${API_ROOT}/Users/searchByEmail?email=${encodeURIComponent(email)}`;

  useEffect(() => {
    fetchFamilyMembers();
  }, [userId]);

  // User object ke fields (casing dono handle)
  const getUserName = (u) => u?.Name || u?.name || u?.FullName || u?.fullName || 'User';
  const getUserEmail = (u) => u?.Email || u?.email || '';
  const getUserId = (u) => parseInt(u?.UID || u?.uid || u?.UserId || u?.userId || u?.id || u?.Id);

  const fetchFamilyMembers = async () => {
    setFetchingList(true);
    try {
      const response = await fetch(`${API_BASE_URL}/byUser/${userId}`);

      if (response.ok) {
        const data = await response.json();
        setFamilyMembers(Array.isArray(data) ? data : []);
      } else {
        console.log("Failed to fetch family members:", response.status);
      }
    } catch (error) {
      console.log("Fetch Error:", error);
    } finally {
      setFetchingList(false);
    }
  };

  const handleSearch = async () => {
    const email = searchEmail.trim();
    Keyboard.dismiss();

    if (!email) {
      Alert.alert("Error", "Please enter an email to search");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }

    setSearching(true);
    setFoundUser(null);
    setSearchMessage('');

    try {
      const response = await fetch(SEARCH_URL(email), {
        headers: { "Accept": "application/json" }
      });

      if (response.ok) {
        const data = await response.json();
        // API ek object ya array dono return kare to handle ho jaye
        const result = Array.isArray(data) ? data[0] : data;

        if (!result) {
          setSearchMessage("No user found with this email.");
        } else if (getUserId(result) === userId) {
          setSearchMessage("You cannot add yourself as a family member.");
        } else {
          setFoundUser(result);
        }
      } else if (response.status === 404) {
        const body = await response.text();
        console.log("Search 404 | URL:", SEARCH_URL(email), "| Body:", body);
        if (body && body.includes("No user found")) {
          setSearchMessage(body.replace(/^"|"$/g, ''));
        } else {
          // Body khali = API ka route hi nahi mila (backend update/restart nahi hua)
          setSearchMessage("Search API not found. Backend update karke restart karein.");
        }
      } else {
        setSearchMessage("Search failed. Please try again.");
      }
    } catch (error) {
      console.log("Search Error:", error);
      Alert.alert("Connection Error", "API server not reachable.");
    } finally {
      setSearching(false);
    }
  };

  const isAlreadyAdded = (u) => {
    const targetId = getUserId(u);
    const targetEmail = getUserEmail(u).toLowerCase();
    return familyMembers.some((m) => {
      const mId = parseInt(m.MemberUID || m.memberUID || m.MemberUserId || m.memberUserId);
      const mEmail = (m.Email || m.email || '').toLowerCase();
      return (mId && mId === targetId) || (mEmail && mEmail === targetEmail);
    });
  };

  const handleAddMember = async () => {
    if (!foundUser) return;

    if (isAlreadyAdded(foundUser)) {
      Alert.alert("Already Added", "This user is already in your family members.");
      return;
    }

    setLoading(true);
    const memberData = {
      UID: userId,                         // jis user ne add kiya
      MemberUID: getUserId(foundUser),     // jis user ko add kiya (backend model me ye field honi chahiye)
      Name: getUserName(foundUser),
      Email: getUserEmail(foundUser),
      Relationship: RELATION_LABEL
    };

    try {
      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(memberData)
      });

      if (response.ok) {
        Alert.alert("Success", "Family Member Added! ✅");
        setSearchEmail('');
        setFoundUser(null);
        setSearchMessage('');
        fetchFamilyMembers(); // Reload list after saving
      } else {
        const responseText = await response.text();
        Alert.alert("Error", responseText || "Could not add member");
      }
    } catch (error) {
      Alert.alert("Connection Error", "API server not reachable.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
            <Icon name="chevron-left" size={24} color="#fff" />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <View style={styles.headerIconContainer}>
              <Icon name="account-plus-outline" size={28} color="#6A5AE0" />
            </View>
            <View>
              <Text style={styles.headerTitle}>Add Family Member</Text>
              <Text style={styles.headerSubtitle}>User ID: {userId}</Text>
            </View>
          </View>
        </View>

        {/* FORM CONTAINER */}
        <View style={styles.form}>
          <Text style={styles.label}>Search User by Email</Text>
          <View style={styles.searchRow}>
            <View style={[styles.inputCard, { flex: 1 }]}>
              <Icon name="email-search-outline" size={20} color="#555" style={styles.fieldIcon} />
              <TextInput
                placeholder="Enter user email"
                placeholderTextColor="#999"
                style={styles.textInput}
                value={searchEmail}
                onChangeText={(t) => {
                  setSearchEmail(t);
                  setFoundUser(null);
                  setSearchMessage('');
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
                onSubmitEditing={handleSearch}
              />
            </View>
            <TouchableOpacity
              style={[styles.searchBtn, searching && { opacity: 0.7 }]}
              activeOpacity={0.8}
              onPress={handleSearch}
              disabled={searching}
            >
              {searching ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Icon name="magnify" size={24} color="#fff" />
              )}
            </TouchableOpacity>
          </View>

          {/* Search message (not found etc.) */}
          {!!searchMessage && (
            <Text style={styles.searchMessage}>{searchMessage}</Text>
          )}

          {/* Found user card */}
          {foundUser && (
            <View style={styles.resultCard}>
              <Icon name="account-circle-outline" size={40} color="#6A5AE0" style={{ marginRight: 12 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.memberName}>{getUserName(foundUser)}</Text>
                <Text style={styles.memberRelation}>{getUserEmail(foundUser)}</Text>
              </View>
            </View>
          )}

          <Text style={styles.label}>Relationship</Text>
          <View style={styles.inputCard}>
            <Icon name="account-group-outline" size={20} color="#555" style={styles.fieldIcon} />
            <Text style={styles.fixedRelationText}>{RELATION_LABEL}</Text>
          </View>

          <TouchableOpacity
            style={[styles.saveBtn, (loading || !foundUser) && { opacity: 0.5 }]}
            activeOpacity={0.8}
            onPress={handleAddMember}
            disabled={loading || !foundUser}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Icon name="account-plus" size={20} color="#fff" style={{ marginRight: 8 }} />
                <Text style={styles.saveBtnText}>Add as Family Member</Text>
              </>
            )}
          </TouchableOpacity>

          {/* FAMILY MEMBERS LIST DISPLAY */}
          <View style={styles.listHeaderContainer}>
            <Text style={styles.listTitle}>Existing Family Members ({familyMembers.length})</Text>
            <TouchableOpacity onPress={fetchFamilyMembers}>
              <Icon name="refresh" size={22} color="#6A5AE0" />
            </TouchableOpacity>
          </View>

          {fetchingList ? (
            <ActivityIndicator size="small" color="#6A5AE0" style={{ marginTop: 20 }} />
          ) : familyMembers.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No family members added yet.</Text>
            </View>
          ) : (
            familyMembers.map((item, index) => {
              // Casing fallback (CamelCase / PascalCase both handled)
              const memberName = item.Name || item.name;
              const memberEmail = item.Email || item.email;
              const id = item.MemberID || item.memberID || index.toString();

              return (
                <View key={id} style={styles.memberCard}>
                  <View style={styles.avatarIcon}>
                    <Icon name="account-circle-outline" size={36} color="#6A5AE0" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.memberName}>{memberName}</Text>
                    <Text style={styles.memberRelation}>
                      {memberEmail ? `${memberEmail} • ` : ''}{RELATION_LABEL}
                    </Text>
                  </View>
                </View>
              );
            })
          )}

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  header: {
    backgroundColor: '#6A5AE0',
    paddingTop: 15,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  backText: { color: '#fff', fontSize: 16, marginLeft: 2 },
  headerContent: { flexDirection: 'row', alignItems: 'center' },
  headerIconContainer: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  headerSubtitle: { color: '#E0DBFF', fontSize: 13, marginTop: 2 },
  form: { paddingHorizontal: 20, paddingTop: 10 },
  label: { fontSize: 13, color: '#666', fontWeight: '600', marginTop: 12, marginBottom: 6 },
  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    height: 48,
    paddingHorizontal: 12,
  },
  fieldIcon: { marginRight: 8 },
  textInput: { flex: 1, color: '#2D3748', fontSize: 14, fontWeight: '500' },
  fixedRelationText: { flex: 1, color: '#2D3748', fontSize: 14, fontWeight: '600' },

  // Search
  searchRow: { flexDirection: 'row', alignItems: 'center' },
  searchBtn: {
    backgroundColor: '#5A35F0',
    width: 48,
    height: 48,
    borderRadius: 12,
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  searchMessage: { color: '#E53935', fontSize: 13, marginTop: 10 },
  resultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1EEFF',
    padding: 12,
    borderRadius: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#D9D2FF',
  },

  saveBtn: {
    backgroundColor: '#5A35F0',
    height: 48,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
    elevation: 2,
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },

  // List Styling
  listHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 12,
  },
  listTitle: { fontSize: 15, fontWeight: 'bold', color: '#333' },
  memberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  avatarIcon: { marginRight: 12 },
  memberName: { fontSize: 15, fontWeight: 'bold', color: '#2D3748' },
  memberRelation: { fontSize: 13, color: '#718096' },
  emptyContainer: { alignItems: 'center', marginTop: 20 },
  emptyText: { color: '#A0AEC0', fontSize: 14 },
});