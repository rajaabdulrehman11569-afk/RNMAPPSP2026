// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Modal,
//   FlatList,
//   Alert,
//   ActivityIndicator
// } from 'react-native';

// export default function AddZakatAssetScreen({ navigation, route }) {
//   // --- ALL HOOKS MUST BE AT THE VERY TOP (NO EARLY RETURNS ABOVE THIS) ---
//   const user = route?.params?.user;
//   const [loading, setLoading] = useState(false);
//   const [category, setCategory] = useState('Gold');
//   const [categoryModalVisible, setCategoryModalVisible] = useState(false);
//   const [assetType, setAssetType] = useState('Ring');
//   const [typeModalVisible, setTypeModalVisible] = useState(false);
//   const [weight, setWeight] = useState('');
//   const [karat, setKarat] = useState('22K');
//   const [karatModalVisible, setKaratModalVisible] = useState(false);
//   const [price, setPrice] = useState('');
//   const [remainingBalance, setRemainingBalance] = useState('');
//   const [otherDetails, setOtherDetails] = useState('');
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showCalendarModal, setShowCalendarModal] = useState(false);
//   // ----------------------------------------------------------------------

//   const categories = ['Gold', 'Silver'];
//   const goldTypes = ['Ring', 'Bangles', 'Necklace', 'Earrings', 'Gold Bar (24K)', 'Other'];
//   const silverTypes = ['Silver Jewelry', 'Silver Coins', 'Silver Utensils', 'Other'];
//   const currentAssetTypes = category === 'Gold' ? goldTypes : silverTypes;
//   const karatList = ['24K', '22K', '21K', '18K'];

//   const formatDate = (dateObj) => {
//     const year = dateObj.getFullYear();
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const changeDateDays = (days) => {
//     const newDate = new Date(selectedDate);
//     newDate.setDate(newDate.getDate() + days);
//     setSelectedDate(newDate);
//   };

//   const handleSave = async () => {
//     if (!weight.trim()) {
//       Alert.alert('Error', 'Please enter asset weight in grams.');
//       return;
//     }

//     const assetPayload = {
//       id: 0, 
//       userId: user?.id?.toString() || user?.UID?.toString() || '1', 
//       title: `${assetType} (${category}${category === 'Gold' ? `, ${karat}` : ''})`,
//       weight: `${weight}g`,
//       purity: category === 'Gold' ? karat : 'Pure Silver',
//       price: price ? parseFloat(price) : null,
//       remainingBalance: remainingBalance ? parseFloat(remainingBalance) : 0, 
//       otherDetails: otherDetails || '',
//       dateAdded: formatDate(selectedDate), 
//       icon: category === 'Gold' ? '🪙' : '🥈',
//     };

//     setLoading(true);
//     try {
//       const response = await fetch('http://192.168.43.126:5007/api/ZakatAssets', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(assetPayload),
//       });

//       setLoading(false);

//       if (response.ok) {
//         navigation && navigation.navigate('SavedAssetsList', { user });
//       } else {
//         const errorText = await response.text();
//         Alert.alert('Error', `Failed to save asset: ${errorText}`);
//       }
//     } catch (error) {
//       setLoading(false);
//       console.error(error);
//       Alert.alert('Network Error', 'Could not connect to the server. Check your API URL.');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation && navigation.goBack()}>
//           <Text style={styles.backText}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Add New Zakat Asset</Text>
//         {user?.name && <Text style={{color: '#fff', opacity: 0.8, marginTop: 4}}>User: {user.name}</Text>}
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         <Text style={styles.label}>Asset Category</Text>
//         <TouchableOpacity 
//           style={styles.dropdownButton} 
//           onPress={() => setCategoryModalVisible(true)}
//         >
//           <Text style={styles.dropdownText}>{category}</Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </TouchableOpacity>
//           {category === 'Gold' && (
//           <>
//             <Text style={styles.label}>Gold Karat</Text>
//             <TouchableOpacity 
//               style={styles.dropdownButton} 
//               onPress={() => setKaratModalVisible(true)}
//             >
//               <Text style={styles.dropdownText}>{karat}</Text>
//               <Text style={styles.dropdownArrow}>▼</Text>
//             </TouchableOpacity>
//           </>
//         )}

//         <Text style={styles.label}>Asset Type</Text>
//         <TouchableOpacity 
//           style={styles.dropdownButton} 
//           onPress={() => setTypeModalVisible(true)}
//         >
//           <Text style={styles.dropdownText}>{assetType}</Text>
//           <Text style={styles.dropdownArrow}>▼</Text>
//         </TouchableOpacity>

//         <Text style={styles.label}>Weight (grams)</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Enter weight in grams"
//           placeholderTextColor="#888"
//           keyboardType="numeric"
//           value={weight}
//           onChangeText={setWeight}
//         />

//         <Text style={styles.label}>Acquisition Date (For Hawl Tracking)</Text>
//         <TouchableOpacity 
//           style={styles.datePickerInput}
//           activeOpacity={0.7}
//           onPress={() => setShowCalendarModal(true)}
//         >
//           <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
//           <Text style={{ fontSize: 18 }}>📅</Text>
//         </TouchableOpacity>

//         <Text style={styles.label}>Other Details (Optional)</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Add any extra details..."
//           placeholderTextColor="#888"
//           value={otherDetails}
//           onChangeText={setOtherDetails}
//         />

//         <TouchableOpacity 
//           style={styles.saveButton} 
//           onPress={handleSave}
//           disabled={loading}
//         >
//           {loading ? (
//             <ActivityIndicator color="#FFF" />
//           ) : (
//             <Text style={styles.saveButtonText}>Save Asset to Database</Text>
//           )}
//         </TouchableOpacity>

//         <TouchableOpacity 
//           style={styles.outlineButton}
//           onPress={() => navigation && navigation.navigate('SavedAssetsList', { user })}
//         >
//           <Text style={styles.outlineButtonText}>View Saved Assets List</Text>
//         </TouchableOpacity>

//         <View style={{ height: 40 }} />
//       </ScrollView>

//       {/* CATEGORY MODAL */}
//       <Modal visible={categoryModalVisible} transparent={true} animationType="fade">
//         <TouchableOpacity 
//           style={styles.modalOverlay} 
//           activeOpacity={1} 
//           onPress={() => setCategoryModalVisible(false)}
//         >
//           <View style={styles.modalContent}>
//             <FlatList
//               data={categories}
//               keyExtractor={(item, index) => index.toString()}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   style={styles.modalItem}
//                   onPress={() => {
//                     setCategory(item);
//                     setAssetType(item === 'Gold' ? 'Ring' : 'Silver Jewelry');
//                     setCategoryModalVisible(false);
//                   }}
//                 >
//                   <Text style={styles.radioIcon}>{category === item ? '◉ ' : '○ '}</Text>
//                   <Text style={[styles.modalItemText, category === item && styles.selectedItemText]}>
//                     {item}
//                   </Text>
//                 </TouchableOpacity>
//               )}
//             />
//           </View>
//         </TouchableOpacity>
//       </Modal>

//       {/* ASSET TYPE MODAL */}
//       <Modal visible={typeModalVisible} transparent={true} animationType="fade">
//         <TouchableOpacity 
//           style={styles.modalOverlay} 
//           activeOpacity={1} 
//           onPress={() => setTypeModalVisible(false)}
//         >
//           <View style={styles.modalContent}>
//             <FlatList
//               data={currentAssetTypes}
//               keyExtractor={(item, index) => index.toString()}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   style={styles.modalItem}
//                   onPress={() => {
//                     setAssetType(item);
//                     setTypeModalVisible(false);
//                   }}
//                 >
//                   <Text style={styles.radioIcon}>{assetType === item ? '◉ ' : '○ '}</Text>
//                   <Text style={[styles.modalItemText, assetType === item && styles.selectedItemText]}>
//                     {item}
//                   </Text>
//                 </TouchableOpacity>
//               )}
//             />
//           </View>
//         </TouchableOpacity>
//       </Modal>

//       {/* KARAT MODAL */}
//       <Modal visible={karatModalVisible} transparent={true} animationType="fade">
//         <TouchableOpacity 
//           style={styles.modalOverlay} 
//           activeOpacity={1} 
//           onPress={() => setKaratModalVisible(false)}
//         >
//           <View style={styles.modalContent}>
//             <FlatList
//               data={karatList}
//               keyExtractor={(item, index) => index.toString()}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   style={styles.modalItem}
//                   onPress={() => {
//                     setKarat(item);
//                     setKaratModalVisible(false);
//                   }}
//                 >
//                   <Text style={styles.radioIcon}>{karat === item ? '◉ ' : '○ '}</Text>
//                   <Text style={[styles.modalItemText, karat === item && styles.selectedItemText]}>
//                     {item}
//                   </Text>
//                 </TouchableOpacity>
//               )}
//             />
//           </View>
//         </TouchableOpacity>
//       </Modal>

//       {/* CALENDAR MODAL */}
//       <Modal
//         visible={showCalendarModal}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setShowCalendarModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.calendarCard}>
//             <Text style={styles.modalTitle}>Select Acquisition Date</Text>
            
//             <View style={styles.dateSelectorRow}>
//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(-1)}>
//                 <Text style={styles.navBtnText}>‹</Text>
//               </TouchableOpacity>
              
//               <View style={{ alignItems: 'center' }}>
//                 <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
//                 <Text style={{ color: '#777', fontSize: 12 }}>
//                   {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
//                 </Text>
//               </View>

//               <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
//                 <Text style={styles.navBtnText}>›</Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.quickDateRow}>
//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => setSelectedDate(new Date())}
//               >
//                 <Text style={styles.quickDateChipText}>Today</Text>
//               </TouchableOpacity>

//               <TouchableOpacity 
//                 style={styles.quickDateChip} 
//                 onPress={() => {
//                   const yesterday = new Date();
//                   yesterday.setDate(yesterday.getDate() - 1);
//                   setSelectedDate(yesterday);
//                 }}
//               >
//                 <Text style={styles.quickDateChipText}>Yesterday</Text>
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity 
//               style={styles.confirmBtn}
//               onPress={() => setShowCalendarModal(false)}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F4F6F9' },
//   header: { backgroundColor: '#2E4C98', paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
//   backText: { color: '#FFF', fontSize: 16, marginBottom: 8 },
//   headerTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
//   scrollContainer: { padding: 16 },
//   label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 6, marginTop: 10 },
//   dropdownButton: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#CCD', borderRadius: 10, paddingHorizontal: 12, height: 48, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
//   dropdownText: { fontSize: 14, color: '#333' },
//   dropdownArrow: { fontSize: 10, color: '#555' },
//   input: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#CCD', borderRadius: 10, paddingHorizontal: 12, height: 48, fontSize: 14, color: '#333', marginBottom: 10 },
//   saveButton: { backgroundColor: '#2E4C98', borderRadius: 10, height: 48, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 10 },
//   saveButtonText: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
//   outlineButton: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#2E4C98', borderRadius: 10, height: 48, justifyContent: 'center', alignItems: 'center' },
//   outlineButtonText: { color: '#2E4C98', fontSize: 15, fontWeight: 'bold' },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center', padding: 30 },
//   modalContent: { backgroundColor: '#FFF', borderRadius: 12, paddingVertical: 10, maxHeight: 400, width: '100%', elevation: 5 },
//   modalItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 20, borderBottomWidth: 0.5, borderBottomColor: '#EEE' },
//   radioIcon: { fontSize: 16, color: '#2E4C98', marginRight: 8 },
//   modalItemText: { fontSize: 15, color: '#333' },
//   selectedItemText: { fontWeight: 'bold', color: '#2E4C98' },
//   datePickerInput: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#CCD', borderRadius: 10, paddingHorizontal: 12, height: 48, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
//   dateText: { fontSize: 14, color: '#333', fontWeight: 'bold' },
//   calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
//   dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
//   dateNavBtn: { backgroundColor: '#2E4C98', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
//   navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: -2 },
//   selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
//   quickDateRow: { flexDirection: 'row', marginTop: 15, marginBottom: 20 },
//   quickDateChip: { backgroundColor: '#E8F5E9', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, marginHorizontal: 5, borderWidth: 1, borderColor: '#C8E6C9' },
//   quickDateChipText: { color: '#2E7D32', fontSize: 12, fontWeight: '600' },
//   confirmBtn: { backgroundColor: '#2E4C98', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' }
// });
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  FlatList,
  Alert,
  ActivityIndicator
} from 'react-native';

export default function AddZakatAssetScreen({ navigation, route }) {
  // --- ALL HOOKS MUST BE AT THE VERY TOP (NO EARLY RETURNS ABOVE THIS) ---
  const user = route?.params?.user;
  
  // Fixed userId extraction to match SavedAssetsListScreen correctly
  const currentUserId = user?.uid?.toString() || user?.UID?.toString() || user?.id?.toString() || route.params?.uid?.toString() || '1';

  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState('Gold');
  const [categoryModalVisible, setCategoryModalVisible] = useState(false);
  const [assetType, setAssetType] = useState('Ring');
  const [typeModalVisible, setTypeModalVisible] = useState(false);
  const [weight, setWeight] = useState('');
  const [karat, setKarat] = useState('22K');
  const [karatModalVisible, setKaratModalVisible] = useState(false);
  const [price, setPrice] = useState('');
  const [remainingBalance, setRemainingBalance] = useState('');
  const [otherDetails, setOtherDetails] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  // ----------------------------------------------------------------------

  const categories = ['Gold', 'Silver'];
  
  // 🔥 Updated asset types with icons
  const goldTypes = [
    { label: 'Ring', icon: '💍' },
    { label: 'Bangles', icon: '⭕' },
    { label: 'Necklace', icon: '📿' },
    { label: 'Earrings', icon: '✨' },
    { label: 'Gold Bar (24K)', icon: '🪙' },
    { label: 'Other', icon: '📦' }
  ];

  const silverTypes = [
    { label: 'Silver Jewelry', icon: '💍' },
    { label: 'Silver Coins', icon: '🪙' },
    { label: 'Silver Utensils', icon: '🥣' },
    { label: 'Other', icon: '📦' }
  ];

  const currentAssetTypes = category === 'Gold' ? goldTypes : silverTypes;
  const karatList = ['24K', '22K', '21K', '18K'];

  const formatDate = (dateObj) => {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const changeDateDays = (days) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  const handleSave = async () => {
    if (!weight.trim()) {
      Alert.alert('Error', 'Please enter asset weight in grams.');
      return;
    }

    const assetPayload = {
      id: 0, 
      userId: currentUserId, 
      title: `${assetType} (${category}${category === 'Gold' ? `, ${karat}` : ''})`,
      weight: `${weight}g`,
      purity: category === 'Gold' ? karat : 'Pure Silver',
      price: price ? parseFloat(price) : null,
      remainingBalance: remainingBalance ? parseFloat(remainingBalance) : 0, 
      otherDetails: otherDetails || '',
      dateAdded: formatDate(selectedDate), 
      icon: category === 'Gold' ? '🪙' : '🥈',
    };

    console.log("Saving asset payload with UserId:", currentUserId);

    setLoading(true);
    try {
      const response = await fetch('http://192.168.43.126:5007/api/ZakatAssets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(assetPayload),
      });

      setLoading(false);

      if (response.ok) {
        navigation && navigation.navigate('SavedAssetsList', { user });
      } else {
        const errorText = await response.text();
        Alert.alert('Error', `Failed to save asset: ${errorText}`);
      }
    } catch (error) {
      setLoading(false);
      console.error(error);
      Alert.alert('Network Error', 'Could not connect to the server. Check your API URL.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation && navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add New Zakat Asset</Text>
        {user?.name && <Text style={{color: '#fff', opacity: 0.8, marginTop: 4}}>User: {user.name} (ID: {currentUserId})</Text>}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.label}>Asset Category</Text>
        <TouchableOpacity 
          style={styles.dropdownButton} 
          onPress={() => setCategoryModalVisible(true)}
        >
          <Text style={styles.dropdownText}>{category}</Text>
          <Text style={styles.dropdownArrow}>▼</Text>
        </TouchableOpacity>
          {category === 'Gold' && (
          <>
            <Text style={styles.label}>Gold Karat</Text>
            <TouchableOpacity 
              style={styles.dropdownButton} 
              onPress={() => setKaratModalVisible(true)}
            >
              <Text style={styles.dropdownText}>{karat}</Text>
              <Text style={styles.dropdownArrow}>▼</Text>
            </TouchableOpacity>
          </>
        )}

        <Text style={styles.label}>Asset Type</Text>
        <TouchableOpacity 
          style={styles.dropdownButton} 
          onPress={() => setTypeModalVisible(true)}
        >
          <Text style={styles.dropdownText}>{assetType}</Text>
          <Text style={styles.dropdownArrow}>▼</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Weight (grams)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter weight in grams"
          placeholderTextColor="#888"
          keyboardType="numeric"
          value={weight}
          onChangeText={setWeight}
        />

        <Text style={styles.label}>Estimated Price (Optional)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter price in Rs"
          placeholderTextColor="#888"
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        <Text style={styles.label}>Acquisition Date (For Hawl Tracking)</Text>
        <TouchableOpacity 
          style={styles.datePickerInput}
          activeOpacity={0.7}
          onPress={() => setShowCalendarModal(true)}
        >
          <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
          <Text style={{ fontSize: 18 }}>📅</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Other Details (Optional)</Text>
        <TextInput
          style={styles.input}
          placeholder="Add any extra details..."
          placeholderTextColor="#888"
          value={otherDetails}
          onChangeText={setOtherDetails}
        />

        <TouchableOpacity 
          style={styles.saveButton} 
          onPress={handleSave}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.saveButtonText}>Save Asset to Database</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.outlineButton}
          onPress={() => navigation && navigation.navigate('SavedAssetsList', { user })}
        >
          <Text style={styles.outlineButtonText}>View Saved Assets List</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* CATEGORY MODAL */}
      <Modal visible={categoryModalVisible} transparent={true} animationType="fade">
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setCategoryModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <FlatList
              data={categories}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setCategory(item);
                    setAssetType(item === 'Gold' ? 'Ring' : 'Silver Jewelry');
                    setCategoryModalVisible(false);
                  }}
                >
                  <Text style={styles.radioIcon}>{category === item ? '◉ ' : '○ '}</Text>
                  <Text style={[styles.modalItemText, category === item && styles.selectedItemText]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* ASSET TYPE MODAL */}
      <Modal visible={typeModalVisible} transparent={true} animationType="fade">
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setTypeModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <FlatList
              data={currentAssetTypes}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setAssetType(item.label);
                    setTypeModalVisible(false);
                  }}
                >
                  <Text style={{ fontSize: 16, marginRight: 8 }}>{item.icon}</Text>
                  <Text style={styles.radioIcon}>{assetType === item.label ? '◉ ' : '○ '}</Text>
                  <Text style={[styles.modalItemText, assetType === item.label && styles.selectedItemText]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* KARAT MODAL */}
      <Modal visible={karatModalVisible} transparent={true} animationType="fade">
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setKaratModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <FlatList
              data={karatList}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setKarat(item);
                    setKaratModalVisible(false);
                  }}
                >
                  <Text style={styles.radioIcon}>{karat === item ? '◉ ' : '○ '}</Text>
                  <Text style={[styles.modalItemText, karat === item && styles.selectedItemText]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* CALENDAR MODAL */}
      <Modal
        visible={showCalendarModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowCalendarModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.calendarCard}>
            <Text style={styles.modalTitle}>Select Acquisition Date</Text>
            
            <View style={styles.dateSelectorRow}>
              <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(-1)}>
                <Text style={styles.navBtnText}>‹</Text>
              </TouchableOpacity>
              
              <View style={{ alignItems: 'center' }}>
                <Text style={styles.selectedDateText}>{formatDate(selectedDate)}</Text>
                <Text style={{ color: '#777', fontSize: 12 }}>
                  {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
                </Text>
              </View>

              <TouchableOpacity style={styles.dateNavBtn} onPress={() => changeDateDays(1)}>
                <Text style={styles.navBtnText}>›</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.quickDateRow}>
              <TouchableOpacity 
                style={styles.quickDateChip} 
                onPress={() => setSelectedDate(new Date())}
              >
                <Text style={styles.quickDateChipText}>Today</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.quickDateChip} 
                onPress={() => {
                  const yesterday = new Date();
                  yesterday.setDate(yesterday.getDate() - 1);
                  setSelectedDate(yesterday);
                }}
              >
                <Text style={styles.quickDateChipText}>Yesterday</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={styles.confirmBtn}
              onPress={() => setShowCalendarModal(false)}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9' },
  header: { backgroundColor: '#2E4C98', paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  backText: { color: '#FFF', fontSize: 16, marginBottom: 8 },
  headerTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  scrollContainer: { padding: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 6, marginTop: 10 },
  dropdownButton: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#CCD', borderRadius: 10, paddingHorizontal: 12, height: 48, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  dropdownText: { fontSize: 14, color: '#333' },
  dropdownArrow: { fontSize: 10, color: '#555' },
  input: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#CCD', borderRadius: 10, paddingHorizontal: 12, height: 48, fontSize: 14, color: '#333', marginBottom: 10 },
  saveButton: { backgroundColor: '#2E4C98', borderRadius: 10, height: 48, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 10 },
  saveButtonText: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  outlineButton: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#2E4C98', borderRadius: 10, height: 48, justifyContent: 'center', alignItems: 'center' },
  outlineButtonText: { color: '#2E4C98', fontSize: 15, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center', padding: 30 },
  modalContent: { backgroundColor: '#FFF', borderRadius: 12, paddingVertical: 10, maxHeight: 400, width: '100%', elevation: 5 },
  modalItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 20, borderBottomWidth: 0.5, borderBottomColor: '#EEE' },
  radioIcon: { fontSize: 16, color: '#2E4C98', marginRight: 8 },
  modalItemText: { fontSize: 15, color: '#333' },
  selectedItemText: { fontWeight: 'bold', color: '#2E4C98' },
  datePickerInput: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#CCD', borderRadius: 10, paddingHorizontal: 12, height: 48, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  dateText: { fontSize: 14, color: '#333', fontWeight: 'bold' },
  calendarCard: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', elevation: 5 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  dateSelectorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: 10 },
  dateNavBtn: { backgroundColor: '#2E4C98', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  navBtnText: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: -2 },
  selectedDateText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
  quickDateRow: { flexDirection: 'row', marginTop: 15, marginBottom: 20 },
  quickDateChip: { backgroundColor: '#E8F5E9', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, marginHorizontal: 5, borderWidth: 1, borderColor: '#C8E6C9' },
  quickDateChipText: { color: '#2E7D32', fontSize: 12, fontWeight: '600' },
  confirmBtn: { backgroundColor: '#2E4C98', width: '100%', paddingVertical: 12, borderRadius: 10, alignItems: 'center' }
});