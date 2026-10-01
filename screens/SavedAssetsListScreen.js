// import React, { useState, useCallback } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   ActivityIndicator,
//   Modal
// } from 'react-native';
// import { useFocusEffect } from '@react-navigation/native';

// export default function SavedAssetsListScreen({ navigation, route }) {
//   const user = route?.params?.user;
//   const [assets, setAssets] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Form & Modal States
//   const [modalVisible, setModalVisible] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [editingDateAdded, setEditingDateAdded] = useState('');

//   const [title, setTitle] = useState('');
//   const [weight, setWeight] = useState('');
//   const [purity, setPurity] = useState('');
//   const [price, setPrice] = useState('');
//   const [otherDetails, setOtherDetails] = useState('');
//   const [icon, setIcon] = useState('🪙');
//   const [submitting, setSubmitting] = useState(false);

//   const userId = user?.id?.toString() || user?.UID?.toString() || '1';

//   // --- FETCH ASSETS FROM DATABASE ---
//   const fetchAssetsFromDB = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(`http://192.168.43.126:5007/api/ZakatAssets/byUser/${userId}`);
//       if (response.ok) {
//         const data = await response.json();
//         setAssets(data);
//       } else {
//         Alert.alert('Error', 'Failed to fetch saved assets.');
//       }
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Network Error', 'Could not connect to the server.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchAssetsFromDB();
//     }, [])
//   );

//   // --- OPEN MODAL FOR ADDING ---
//   const handleOpenAdd = () => {
//     setIsEditing(false);
//     setEditingId(null);
//     setTitle('');
//     setWeight('');
//     setPurity('');
//     setPrice('');
//     setOtherDetails('');
//     setIcon('🪙');
//     setModalVisible(true);
//   };

//   // --- OPEN MODAL FOR EDITING ---
//   const handleOpenEdit = (item) => {
//     setIsEditing(true);
//     setEditingId(item.id);
//     setEditingDateAdded(item.dateAdded || '');
//     setTitle(item.title || '');
//     setWeight(item.weight?.toString() || '');
//     setPurity(item.purity || '');
//     setPrice(item.price?.toString() || '');
//     setOtherDetails(item.otherDetails || '');
//     setIcon(item.icon || '🪙');
//     setModalVisible(true);
//   };

//   // --- SAVE OR UPDATE ASSET ---
//   const handleSaveAsset = async () => {
//     if (!title.trim()) {
//       Alert.alert('Validation Error', 'Please enter an asset title.');
//       return;
//     }

//     const assetData = {
//       Id: isEditing ? editingId : 0,      
//       UserId: userId,
//       Title: title,
//       Weight: weight,
//       Purity: purity,
//       Price: price ? parseFloat(price) : null,
//       OtherDetails: otherDetails || '',
//       DateAdded: isEditing && editingDateAdded ? editingDateAdded : new Date().toLocaleDateString(),
//       Icon: icon || '🪙'
//     };

//     try {
//       setSubmitting(true);
//       const url = isEditing
//         ? `http://192.168.43.126:5007/api/ZakatAssets/${editingId}`
//         : 'http://192.168.43.126:5007/api/ZakatAssets';

//       const method = isEditing ? 'PUT' : 'POST';

//       const response = await fetch(url, {
//         method: method,
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(assetData),
//       });

//       if (response.ok) {
//         Alert.alert('Success', isEditing ? 'Asset updated successfully!' : 'New asset added successfully!');
//         setModalVisible(false);
//         fetchAssetsFromDB();
//       } else {
//         const errText = await response.text();
//         Alert.alert('Error', `Failed to save asset: ${errText}`);
//       }
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Network Error', 'Could not connect to the server.');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // --- DELETE ASSET FROM DATABASE ---
//   const handleDelete = (id, titleText) => {
//     Alert.alert(
//       'Delete Asset',
//       `Are you sure you want to delete ${titleText}?`,
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const response = await fetch(`http://192.168.43.126:5007/api/ZakatAssets/${id}`, {
//                 method: 'DELETE',
//               });

//               if (response.ok) {
//                 setAssets((prevAssets) => prevAssets.filter((item) => item.id !== id));
//                 Alert.alert('Success', 'Asset deleted successfully.');
//               } else {
//                 Alert.alert('Error', 'Failed to delete asset from database.');
//               }
//             } catch (error) {
//               console.error(error);
//               Alert.alert('Network Error', 'Could not connect to the server.');
//             }
//           }
//         }
//       ]
//     );
//   };

//   return (
//     <View style={styles.container}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation && navigation.goBack()}>
//           <Text style={styles.backText}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Saved Zakat Assets List</Text>
//         {user?.name && <Text style={{color: '#fff', opacity: 0.8, marginTop: 4}}>User: {user.name}</Text>}
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {loading ? (
//           <ActivityIndicator size="large" color="#2E4C98" style={{ marginTop: 40 }} />
//         ) : assets.length === 0 ? (
//           <Text style={styles.emptyText}>No zakat assets found. Add your first asset!</Text>
//         ) : (
//           assets.map((item) => (
//             <View key={item.id} style={styles.card}>
//               <View style={styles.leftSection}>
//                 <Text style={styles.iconText}>{item.icon || '🪙'}</Text>
//                 <View style={styles.infoContainer}>
//                   <Text style={styles.cardTitle}>{item.title}</Text>
//                   <Text style={styles.cardDetail}>Weight: {item.weight}</Text>
//                   <Text style={styles.cardDetail}>Purity: {item.purity}</Text>
//                   {item.price ? <Text style={styles.cardDetail}>Price: Rs {item.price}</Text> : null}
//                   {item.otherDetails ? <Text style={styles.cardDetail}>Note: {item.otherDetails}</Text> : null}
//                   <Text style={styles.cardDate}>Date Added: {item.dateAdded}</Text>
//                 </View>
//               </View>

//               {/* ACTION BUTTONS (EDIT & DELETE) */}
//               <View style={styles.actionButtons}>
//                 <TouchableOpacity
//                   style={styles.editButton}
//                   onPress={() => handleOpenEdit(item)}
//                 >
//                   <Text style={styles.actionIcon}>✏️</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                   style={styles.deleteButton}
//                   onPress={() => handleDelete(item.id, item.title)}
//                 >
//                   <Text style={styles.actionIcon}>🗑️</Text>
//                 </TouchableOpacity>
//               </View>
//             </View>
//           ))
//         )}

//         {/* ADD NEW ASSET BUTTON */}
//         <TouchableOpacity
//           style={styles.addButton}
//           onPress={handleOpenAdd}
//         >
//           <Text style={styles.addButtonText}>+ Add New Asset</Text>
//         </TouchableOpacity>

//         {/* CHECK ZAKAT STATUS BUTTON */}
//         <TouchableOpacity
//           style={styles.zakatStatusButton}
//           onPress={() => {
//             navigation && navigation.navigate('ZakatStatus', { user, assets });
//           }}
//         >
//           <Text style={styles.zakatStatusButtonText}>Check Zakat Status</Text>
//         </TouchableOpacity>

//         <View style={{ height: 40 }} />
//       </ScrollView>

//       {/* ADD / EDIT MODAL FORM */}
//       <Modal visible={modalVisible} animationType="slide" transparent={true}>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>
//               {isEditing ? 'Edit Zakat Asset' : 'Add New Zakat Asset'}
//             </Text>

//             <ScrollView showsVerticalScrollIndicator={false}>
//               <Text style={styles.label}>Asset Title *</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder="e.g., Gold Necklace, Cash"
//                 placeholderTextColor="#888"
//                 value={title}
//                 onChangeText={setTitle}
//               />

//               <Text style={styles.label}>Weight / Quantity</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder="e.g., 10g, 2 Tolas"
//                 placeholderTextColor="#888"
//                 value={weight}
//                 onChangeText={setWeight}
//               />

//               <Text style={styles.label}>Purity</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder="e.g., 24K, 22K"
//                 placeholderTextColor="#888"
//                 value={purity}
//                 onChangeText={setPurity}
//               />

//               <Text style={styles.label}>Estimated Price (PKR)</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder="e.g., 150000"
//                 placeholderTextColor="#888"
//                 keyboardType="numeric"
//                 value={price}
//                 onChangeText={setPrice}
//               />

//               <Text style={styles.label}>Other Details / Notes</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder="Optional notes"
//                 placeholderTextColor="#888"
//                 value={otherDetails}
//                 onChangeText={setOtherDetails}
//               />

//               <Text style={styles.label}>Icon Emoji</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder="🪙"
//                 placeholderTextColor="#888"
//                 value={icon}
//                 onChangeText={setIcon}
//                 maxLength={2}
//               />

//               <TouchableOpacity
//                 style={styles.saveModalButton}
//                 onPress={handleSaveAsset}
//                 disabled={submitting}
//               >
//                 {submitting ? (
//                   <ActivityIndicator color="#FFF" />
//                 ) : (
//                   <Text style={styles.saveModalButtonText}>
//                     {isEditing ? 'Update Asset' : 'Save Asset'}
//                   </Text>
//                 )}
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={styles.cancelModalButton}
//                 onPress={() => setModalVisible(false)}
//               >
//                 <Text style={styles.cancelModalButtonText}>Cancel</Text>
//               </TouchableOpacity>
//             </ScrollView>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F4F6F9',
//   },
//   header: {
//     backgroundColor: '#2E4C98',
//     paddingTop: 50,
//     paddingBottom: 20,
//     paddingHorizontal: 20,
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//   },
//   backText: {
//     color: '#FFF',
//     fontSize: 16,
//     marginBottom: 8,
//   },
//   headerTitle: {
//     color: '#FFF',
//     fontSize: 22,
//     fontWeight: 'bold',
//   },
//   scrollContainer: {
//     padding: 16,
//   },
//   emptyText: {
//     textAlign: 'center',
//     color: '#666',
//     marginTop: 40,
//     fontSize: 15,
//   },
//   card: {
//     backgroundColor: '#FFF',
//     borderRadius: 12,
//     padding: 14,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 12,
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//     shadowOffset: { width: 0, height: 2 },
//   },
//   leftSection: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     flex: 1,
//   },
//   iconText: {
//     fontSize: 24,
//     marginRight: 12,
//     marginTop: 2,
//   },
//   infoContainer: {
//     flex: 1,
//   },
//   cardTitle: {
//     fontSize: 15,
//     fontWeight: 'bold',
//     color: '#000',
//     marginBottom: 4,
//   },
//   cardDetail: {
//     fontSize: 13,
//     color: '#444',
//     marginBottom: 2,
//   },
//   cardDate: {
//     fontSize: 12,
//     color: '#666',
//     marginTop: 2,
//   },
//   actionButtons: {
//     flexDirection: 'column',
//     justifyContent: 'space-between',
//     height: 70,
//   },
//   editButton: {
//     backgroundColor: '#4CAF50',
//     padding: 6,
//     borderRadius: 6,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   deleteButton: {
//     backgroundColor: '#E53935',
//     padding: 6,
//     borderRadius: 6,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   actionIcon: {
//     fontSize: 14,
//   },
//   addButton: {
//     backgroundColor: '#2E4C98',
//     borderRadius: 10,
//     height: 48,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 15,
//     elevation: 2,
//   },
//   addButtonText: {
//     color: '#FFF',
//     fontSize: 15,
//     fontWeight: 'bold',
//   },
//   zakatStatusButton: {
//     backgroundColor: '#4CAF50',
//     borderRadius: 10,
//     height: 48,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 10,
//     elevation: 2,
//   },
//   zakatStatusButtonText: {
//     color: '#FFF',
//     fontSize: 15,
//     fontWeight: 'bold',
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'flex-end',
//   },
//   modalContent: {
//     backgroundColor: '#FFF',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     padding: 20,
//     maxHeight: '85%',
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#2E4C98',
//     marginBottom: 15,
//     textAlign: 'center',
//   },
//   label: {
//     fontSize: 13,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 4,
//     marginTop: 10,
//   },
//   input: {
//     backgroundColor: '#F9FAFB',
//     borderWidth: 1,
//     borderColor: '#CBD5E1',
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     height: 44,
//     fontSize: 14,
//     color: '#000',
//   },
//   saveModalButton: {
//     backgroundColor: '#4CAF50',
//     borderRadius: 8,
//     height: 46,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 20,
//   },
//   saveModalButtonText: {
//     color: '#FFF',
//     fontSize: 15,
//     fontWeight: 'bold',
//   },
//   cancelModalButton: {
//     backgroundColor: '#E53935',
//     borderRadius: 8,
//     height: 40,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 10,
//     marginBottom: 20,
//   },
//   cancelModalButtonText: {
//     color: '#FFF',
//     fontSize: 14,
//     fontWeight: 'bold',
//   },
// });
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Modal
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

export default function SavedAssetsListScreen({ navigation, route }) {
  const user = route?.params?.user;
  
  // Safe userId extraction
  const userId = user?.uid || user?.UID || user?.id || route.params?.uid || '1';

  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form & Modal States
  const [modalVisible, setModalVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editingDateAdded, setEditingDateAdded] = useState('');

  const [title, setTitle] = useState('');
  const [weight, setWeight] = useState('');
  const [purity, setPurity] = useState('');
  const [price, setPrice] = useState('');
  const [otherDetails, setOtherDetails] = useState('');
  const [icon, setIcon] = useState('🪙');
  const [submitting, setSubmitting] = useState(false);

  const API_BASE = "http://192.168.43.126:5007/api";

  // --- FETCH SPECIFIC USER ASSETS FROM DATABASE ---
  const fetchAssetsFromDB = async () => {
    try {
      setLoading(true);
      console.log("--- FETCHING ASSETS FOR USER ---");
      console.log("UserId:", userId);

      const response = await fetch(`${API_BASE}/ZakatAssets/byUser/${userId}`);
      
      if (response.ok) {
        const userData = await response.json();
        console.log("Fetched User Assets Count:", userData.length);
        setAssets(userData);
      } else {
        Alert.alert('Error', 'Failed to fetch assets from server.');
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      Alert.alert('Network Error', 'Could not connect to the server. Check your IP/Network.');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchAssetsFromDB();
    }, [userId])
  );

  // --- OPEN MODAL FOR ADDING ---
  const handleOpenAdd = () => {
    setIsEditing(false);
    setEditingId(null);
    setTitle('');
    setWeight('');
    setPurity('');
    setPrice('');
    setOtherDetails('');
    setIcon('🪙');
    setModalVisible(true);
  };

  // --- OPEN MODAL FOR EDITING ---
  // const handleOpenEdit = (item) => {
  //   setIsEditing(true);
  //   setEditingId(item.id || item.Id);
  //   setEditingDateAdded(item.dateAdded || item.DateAdded || '');
  //   setTitle(item.title || item.Title || '');
  //   setWeight(item.weight?.toString() || item.Weight?.toString() || '');
  //   setPurity(item.purity || item.Purity || '');
  //   setPrice(item.price?.toString() || item.Price?.toString() || '');
  //   setOtherDetails(item.otherDetails || item.OtherDetails || '');
  //   setIcon(item.icon || item.Icon || '🪙');
  //   setModalVisible(true);
  // };

  // --- SAVE OR UPDATE ASSET ---
  const handleSaveAsset = async () => {
    if (!title.trim()) {
      Alert.alert('Validation Error', 'Please enter an asset title.');
      return;
    }

    const assetData = {
      Id: isEditing ? editingId : 0,      
      UserId: userId,
      Title: title,
      Weight: weight,
      Purity: purity,
      Price: price ? parseFloat(price) : null,
      OtherDetails: otherDetails || '',
      DateAdded: isEditing && editingDateAdded ? editingDateAdded : new Date().toISOString().split('T')[0],
      Icon: icon || '🪙'
    };

    try {
      setSubmitting(true);
      const url = isEditing
        ? `${API_BASE}/ZakatAssets/${editingId}`
        : `${API_BASE}/ZakatAssets`;

      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(assetData),
      });

      if (response.ok) {
        Alert.alert('Success', isEditing ? 'Asset updated successfully!' : 'New asset added successfully!');
        setModalVisible(false);
        fetchAssetsFromDB();
      } else {
        const errText = await response.text();
        Alert.alert('Error', `Failed to save asset: ${errText}`);
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Network Error', 'Could not connect to the server.');
    } finally {
      setSubmitting(false);
    }
  };

  // --- DELETE ASSET FROM DATABASE ---
  // const handleDelete = (id, titleText) => {
  //   Alert.alert(
  //     'Delete Asset',
  //     `Are you sure you want to delete ${titleText}?`,
  //     [
  //       { text: 'Cancel', style: 'cancel' },
  //       {
  //         text: 'Delete',
  //         style: 'destructive',
  //         onPress: async () => {
  //           try {
  //             const response = await fetch(`${API_BASE}/ZakatAssets/${id}`, {
  //               method: 'DELETE',
  //             });

  //             if (response.ok) {
  //               setAssets((prevAssets) => prevAssets.filter((item) => (item.id || item.Id) !== id));
  //               Alert.alert('Success', 'Asset deleted successfully.');
  //             } else {
  //               Alert.alert('Error', 'Failed to delete asset from database.');
  //             }
  //           } catch (error) {
  //             console.error(error);
  //             Alert.alert('Network Error', 'Could not connect to the server.');
  //           }
  //         }
  //       }
  //     ]
  //   );
  // };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation && navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Saved Zakat Assets List</Text>
        {user?.name && <Text style={{color: '#fff', opacity: 0.8, marginTop: 4}}>User: {user.name}</Text>}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {loading ? (
          <ActivityIndicator size="large" color="#2E4C98" style={{ marginTop: 40 }} />
        ) : assets.length === 0 ? (
          <Text style={styles.emptyText}>No zakat assets found. Add your first asset!</Text>
        ) : (
          assets.map((item, index) => {
            const itemId = item.id || item.Id || index;
            const itemTitle = (item.title || item.Title || '').toLowerCase();
            
            // Direct icon checking from database or fallback
            let itemIcon = item.icon || item.Icon;
            if (!itemIcon || typeof itemIcon !== 'string' || itemIcon.trim() === '') {
              if (itemTitle.includes('silver')) {
                itemIcon = '🥈';
              } else if (itemTitle.includes('ring')) {
                itemIcon = '💍';
              } else if (itemTitle.includes('bangles')) {
                itemIcon = '⭕';
              } else if (itemTitle.includes('necklace')) {
                itemIcon = '📿';
              } else {
                itemIcon = '🪙';
              }
            }

            return (
              <View key={itemId} style={styles.card}>
                <View style={styles.leftSection}>
                  <View style={styles.iconContainerBox}>
                    <Text style={styles.iconText}>{itemIcon}</Text>
                  </View>
                  <View style={styles.infoContainer}>
                    <Text style={styles.cardTitle}>{item.title || item.Title}</Text>
                    <Text style={styles.cardDetail}>Weight: {item.weight || item.Weight}</Text>
                    <Text style={styles.cardDetail}>Purity: {item.purity || item.Purity}</Text>
                    {(item.price || item.Price) ? <Text style={styles.cardDetail}>Price: Rs {item.price || item.Price}</Text> : null}
                    {(item.otherDetails || item.OtherDetails) ? <Text style={styles.cardDetail}>Note: {item.otherDetails || item.OtherDetails}</Text> : null}
                    <Text style={styles.cardDate}>Date Added: {item.dateAdded || item.DateAdded}</Text>
                  </View>
                </View>

                {/* ACTION BUTTONS (EDIT & DELETE) - KEPT COMMENTED */}
                {/* <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => handleOpenEdit(item)}
                  >
                    <Text style={styles.actionIcon}>✏️</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDelete(itemId, item.title || item.Title)}
                  >
                    <Text style={styles.actionIcon}>🗑️</Text>
                  </TouchableOpacity>
                </View> */}
              </View>
            );
          })
        )}

        {/* ADD NEW ASSET BUTTON */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleOpenAdd}
        >
          <Text style={styles.addButtonText}>+ Add New Asset</Text>
        </TouchableOpacity>

        {/* CHECK ZAKAT STATUS BUTTON */}
        <TouchableOpacity
          style={styles.zakatStatusButton}
          onPress={() => {
            navigation && navigation.navigate('ZakatStatus', { user, assets });
          }}
        >
          <Text style={styles.zakatStatusButtonText}>Check Zakat Status</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* ADD / EDIT MODAL FORM */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {isEditing ? 'Edit Zakat Asset' : 'Add New Zakat Asset'}
            </Text>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.label}>Asset Title *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., Gold Necklace, Cash"
                placeholderTextColor="#888"
                value={title}
                onChangeText={setTitle}
              />

              <Text style={styles.label}>Weight / Quantity</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., 10g, 2 Tolas"
                placeholderTextColor="#888"
                value={weight}
                onChangeText={setWeight}
              />

              <Text style={styles.label}>Purity</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., 24K, 22K"
                placeholderTextColor="#888"
                value={purity}
                onChangeText={setPurity}
              />

              <Text style={styles.label}>Estimated Price (PKR)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., 150000"
                placeholderTextColor="#888"
                keyboardType="numeric"
                value={price}
                onChangeText={setPrice}
              />

              <Text style={styles.label}>Other Details / Notes</Text>
              <TextInput
                style={styles.input}
                placeholder="Optional notes"
                placeholderTextColor="#888"
                value={otherDetails}
                onChangeText={setOtherDetails}
              />

              <Text style={styles.label}>Icon Emoji</Text>
              <TextInput
                style={styles.input}
                placeholder="🪙"
                placeholderTextColor="#888"
                value={icon}
                onChangeText={setIcon}
                maxLength={2}
              />

              <TouchableOpacity
                style={styles.saveModalButton}
                onPress={handleSaveAsset}
                disabled={submitting}
              >
                {submitting ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={styles.saveModalButtonText}>
                    {isEditing ? 'Update Asset' : 'Save Asset'}
                  </Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelModalButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelModalButtonText}>Cancel</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  header: {
    backgroundColor: '#2E4C98',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  backText: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 8,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  scrollContainer: {
    padding: 16,
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    marginTop: 40,
    fontSize: 15,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainerBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F0F4F8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconText: {
    fontSize: 22,
    color: '#000',
  },
  infoContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  cardDetail: {
    fontSize: 13,
    color: '#444',
    marginBottom: 2,
  },
  cardDate: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: 70,
  },
  editButton: {
    backgroundColor: '#4CAF50',
    padding: 6,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    backgroundColor: '#E53935',
    padding: 6,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIcon: {
    fontSize: 14,
  },
  addButton: {
    backgroundColor: '#2E4C98',
    borderRadius: 10,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    elevation: 2,
  },
  addButtonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  zakatStatusButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 10,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    elevation: 2,
  },
  zakatStatusButtonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '85%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E4C98',
    marginBottom: 15,
    textAlign: 'center',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
    marginTop: 10,
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    fontSize: 14,
    color: '#000',
  },
  saveModalButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    height: 46,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  saveModalButtonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  cancelModalButton: {
    backgroundColor: '#E53935',
    borderRadius: 8,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  cancelModalButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});