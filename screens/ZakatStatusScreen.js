import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  TextInput
} from 'react-native';

export default function ZakatStatusScreen({ navigation, route }) {
  const user = route?.params?.user;
  const userId = user?.id?.toString() || user?.UID?.toString() || '1';
  
  const [assets, setAssets] = useState(route?.params?.assets || []);
  const [loading, setLoading] = useState(false);
  const [goldPricePerGram, setGoldPricePerGram] = useState(22500); 
  const [silverPricePerGram, setSilverPricePerGram] = useState(280); 
  const [inputGoldRate, setInputGoldRate] = useState('');
  const [inputSilverRate, setInputSilverRate] = useState('');

  useEffect(() => {
    fetchMarketRates();
    if (!route?.params?.assets) {
      fetchUserAssets();
    }
  }, []);

  const fetchMarketRates = async () => {
    try {
      const response = await fetch('http://192.168.43.126:5007/api/MarketRates/current');
      if (response.ok) {
        const data = await response.json();
        if (data.goldRate) {
          setGoldPricePerGram(Number(data.goldRate));
          setInputGoldRate(data.goldRate.toString());
        }
        if (data.silverRate) {
          setSilverPricePerGram(Number(data.silverRate));
          setInputSilverRate(data.silverRate.toString());
        }
      }
    } catch (error) {
      console.log('Error fetching market rates:', error);
    }
  };

  const fetchUserAssets = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://192.168.43.126:5007/api/ZakatAssets/byUser/${userId}`);
      if (response.ok) {
        const data = await response.json();
        setAssets(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateRates = async () => {
    if (!inputGoldRate || !inputSilverRate) {
      Alert.alert('Error', 'Barah-e-karam dono rates enter karein.');
      return;
    }

    try {
      const response = await fetch('http://192.168.43.126:5007/api/MarketRates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          goldRatePerGram: parseFloat(inputGoldRate),
          silverRatePerGram: parseFloat(inputSilverRate),
        }),
      });

      if (response.ok) {
        Alert.alert('Success', 'Market rates successfully database mein update ho gaye hain!');
        fetchMarketRates();
      } else {
        Alert.alert('Error', 'Rates update karne mein masla aaya hai.');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Network connection failed.');
    }
  };

  let totalGoldWeight = 0;
  let totalSilverWeight = 0;
  let hasCompletedOneYear = false;
  const currentDate = new Date();

  assets.forEach((item) => {
    const weightNum = parseFloat(item.weight) || 0;
    const titleLower = (item.title || '').toLowerCase();
    const categoryLower = (item.purity || '').toLowerCase();

    if (titleLower.includes('gold') || categoryLower.includes('24k') || categoryLower.includes('22k') || categoryLower.includes('21k') || categoryLower.includes('18k')) {
      totalGoldWeight += weightNum;
    } else if (titleLower.includes('silver') || categoryLower.includes('silver')) {
      totalSilverWeight += weightNum;
    }

    const assetDateStr = item.dateAdded || item.DateAdded || item.date;
    if (assetDateStr) {
      const assetDate = new Date(assetDateStr);
      const diffTime = currentDate - assetDate;
      const diffDays = diffTime / (1000 * 60 * 60 * 24);
      if (diffDays >= 365) {
        hasCompletedOneYear = true;
      }
    }
  });

  if (assets.length === 0) {
    hasCompletedOneYear = false;
  }

  const totalGoldValue = totalGoldWeight * goldPricePerGram;
  const totalSilverValue = totalSilverWeight * silverPricePerGram;
  const totalZakatBase = totalGoldValue + totalSilverValue;

  // Correct Islamic Nisab Standards
  const goldNisabWeightInGrams = 87.48; // 7.5 Tola
  const silverNisabWeightInGrams = 612.36; // 52.5 Tola
  const silverNisabThresholdValue = silverNisabWeightInGrams * silverPricePerGram;

  let isEligible = false;

  // Proper Shariah Rule Check
  if (totalGoldWeight > 0 && totalSilverWeight === 0) {
    // Agar sirf Gold hai, toh weight kam az kam 87.48g (7.5 Tola) hona zaroori hai
    isEligible = totalGoldWeight >= goldNisabWeightInGrams;
  } else if (totalSilverWeight > 0 && totalGoldWeight === 0) {
    // Agar sirf Silver hai, toh weight kam az kam 612.36g (52.5 Tola) hona zaroori hai
    isEligible = totalSilverWeight >= silverNisabWeightInGrams;
  } else if (totalGoldWeight > 0 && totalSilverWeight > 0) {
    // Agar dono mix hain, toh total value silver threshold se zyada honi chahiye
    isEligible = totalZakatBase >= silverNisabThresholdValue;
  } else {
    isEligible = totalZakatBase >= silverNisabThresholdValue;
  }

  const isSahibENisab = isEligible && hasCompletedOneYear;
  const zakatDue = isSahibENisab ? totalZakatBase * 0.025 : 0; 
  const nisabThreshold = silverNisabThresholdValue; // For reference display

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#2E4C98" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation && navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Zakat Status & Market Rates</Text>
        {user?.name && <Text style={styles.userText}>User: {user.name}</Text>}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        <Text style={styles.sectionHeader}>Update Market Rates (Database)</Text>
        <View style={styles.summaryCard}>
          <Text style={styles.inputLabel}>Gold Rate Per Gram (PKR):</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter gold rate"
            keyboardType="numeric"
            value={inputGoldRate}
            onChangeText={setInputGoldRate}
          />

          <Text style={styles.inputLabel}>Silver Rate Per Gram (PKR):</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter silver rate"
            keyboardType="numeric"
            value={inputSilverRate}
            onChangeText={setInputSilverRate}
          />

          <TouchableOpacity style={styles.updateRateButton} onPress={handleUpdateRates}>
            <Text style={styles.updateRateButtonText}>Save Rates to Database</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionHeader}>Nisab & Hawl Status (Islamic Criteria)</Text>
        <View style={styles.nisabCard}>
          <View style={styles.nisabTitleRow}>
            <View style={[styles.checkBadge, { backgroundColor: isSahibENisab ? '#4CAF50' : '#E53935' }]}>
              <Text style={styles.checkText}>{isSahibENisab ? '✔' : '✖'}</Text>
            </View>
            <Text style={styles.nisabTitle}>
              {isSahibENisab ? 'Sahib-e-Nisab (Eligible)' : 'Not Sahib-e-Nisab (Not Eligible)'}
            </Text>
          </View>
          <Text style={styles.nisabDesc}>
            {isSahibENisab
              ? 'Your total asset value exceeds the Nisab threshold AND one full lunar year (Hawl) has passed over your assets.'
              : totalGoldWeight > 0 && totalGoldWeight < goldNisabWeightInGrams && totalSilverWeight === 0
              ? `Your gold weight (${totalGoldWeight}g) is below the minimum Gold Nisab threshold of 87.48g (7.5 Tola).`
              : 'Your total assets from database are below the minimum Nisab threshold or year has not passed.'}
          </Text>
        </View>

        <Text style={styles.sectionHeader}>Database Assets Calculation Summary</Text>
        <View style={styles.summaryCard}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Gold Value ({totalGoldWeight}g @ {goldPricePerGram.toLocaleString()}):</Text>
            <Text style={styles.rowValue}>PKR {totalGoldValue.toLocaleString()}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Silver Value ({totalSilverWeight}g @ {silverPricePerGram.toLocaleString()}):</Text>
            <Text style={styles.rowValue}>PKR {totalSilverValue.toLocaleString()}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Total Zakat Base:</Text>
            <Text style={styles.rowValue}>PKR {totalZakatBase.toLocaleString()}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Calculated Nisab Threshold:</Text>
            <Text style={styles.rowValue}>PKR {Math.round(nisabThreshold).toLocaleString()}</Text>
          </View>
          <View style={[styles.row, { borderBottomWidth: 0, marginBottom: 0 }]}>
            <Text style={styles.rowLabel}>Zakat Due (2.5%):</Text>
            <Text style={[styles.rowValue, { fontWeight: 'bold', color: isSahibENisab ? '#2E4C98' : '#888' }]}>
              PKR {Math.round(zakatDue).toLocaleString()}
            </Text>
          </View>

          <View style={[styles.statusBox, { backgroundColor: isSahibENisab ? '#F0F4F8' : '#FDEDEC' }]}>
            <Text style={[styles.statusBoxText, { color: isSahibENisab ? '#2E4C98' : '#C0392B' }]}>
              {isSahibENisab 
                ? 'Status: Zakat is due on your assets.' 
                : 'Status: Zakat is NOT due (Below Nisab or Year pending).'}
            </Text>
          </View>
        </View>

        {isSahibENisab ? (
          <TouchableOpacity style={styles.payButton} onPress={() => navigation && navigation.navigate('ZakatPaymentHistory', { user, zakatDue: Math.round(zakatDue) })}>
            <Text style={styles.payButtonIcon}>💰</Text>
            <Text style={styles.payButtonText}>Pay Zakat</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.disabledButton}>
            <Text style={styles.disabledButtonText}>Zakat Not Applicable (Year/Nisab Pending)</Text>
          </View>
        )}

        <TouchableOpacity 
          style={styles.historyButton}
          onPress={() => navigation && navigation.navigate('ZakatPaymentHistory', { user, zakatDue: Math.round(zakatDue) })}
        >
          <Text style={styles.historyButtonText}>View Payment History Records</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9' },
  header: { backgroundColor: '#2E4C98', paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  backText: { color: '#FFF', fontSize: 16, marginBottom: 8 },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  userText: { color: '#FFF', opacity: 0.8, marginTop: 4, fontSize: 13 },
  scrollContainer: { padding: 16 },
  sectionHeader: { fontSize: 15, fontWeight: 'bold', color: '#000', marginTop: 10, marginBottom: 8 },
  nisabCard: { backgroundColor: '#FFF', borderRadius: 12, padding: 16, marginBottom: 15, elevation: 2, borderWidth: 1, borderColor: '#E2E8F0' },
  nisabTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  checkBadge: { width: 26, height: 26, borderRadius: 13, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  checkText: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  nisabTitle: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  nisabDesc: { fontSize: 13, color: '#555', lineHeight: 18 },
  summaryCard: { backgroundColor: '#FFF', borderRadius: 12, padding: 16, marginBottom: 20, elevation: 2, borderWidth: 1, borderColor: '#E2E8F0' },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 10, marginBottom: 10, borderBottomWidth: 0.5, borderBottomColor: '#EEE' },
  rowLabel: { fontSize: 14, color: '#333', flex: 1 },
  rowValue: { fontSize: 14, fontWeight: '600', color: '#000' },
  inputLabel: { fontSize: 13, fontWeight: '600', color: '#333', marginBottom: 5 },
  input: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, padding: 10, marginBottom: 12, fontSize: 14, backgroundColor: '#FAFAFA' },
  updateRateButton: { backgroundColor: '#10B981', borderRadius: 8, height: 45, justifyContent: 'center', alignItems: 'center', marginTop: 5 },
  updateRateButtonText: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  statusBox: { borderRadius: 8, padding: 12, alignItems: 'center', marginTop: 5 },
  statusBoxText: { fontSize: 14, fontWeight: 'bold' },
  payButton: { backgroundColor: '#2E4C98', borderRadius: 10, height: 50, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 12, elevation: 2 },
  payButtonIcon: { fontSize: 18, marginRight: 8 },
  payButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  disabledButton: { backgroundColor: '#CBD5E1', borderRadius: 10, height: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 12, paddingHorizontal: 10 },
  disabledButtonText: { color: '#64748B', fontSize: 13, fontWeight: 'bold' },
  historyButton: { backgroundColor: '#FFF', borderRadius: 10, height: 48, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#2E4C98' },
  historyButtonText: { color: '#2E4C98', fontSize: 14, fontWeight: 'bold' },
});