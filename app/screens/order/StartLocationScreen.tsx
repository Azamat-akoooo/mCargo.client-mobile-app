import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const StartLocationScreen = () => {
  const router = useRouter();
  const [address, setAddress] = useState('');
  const [details, setDetails] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [currentLocation, setCurrentLocation] = useState<{latitude: number, longitude: number} | null>(null);

  useEffect(() => {
    // Bu yerda joylashuvni olish (geolocation)
    getCurrentLocation();
  }, []);

  const getCurrentLocation = () => {
    // Geolocation API bilan hozirgi joylashuvni olish
    // navigator.geolocation.getCurrentPosition() ishlatiladi
    console.log('Joylashuv olinmoqda...');
    // Mock data
    setCurrentLocation({ latitude: 41.2995, longitude: 69.2401 });
  };

  const handleUseCurrentLocation = () => {
    if (currentLocation) {
      Alert.alert('Muvaffaqiyat', 'Hozirgi joylashuvingiz tanlandi');
      // Bu yerda reverse geocoding orqali manzilni olish mumkin
      setAddress('Toshkent, O\'zbekiston');
    }
  };

  const handleContinue = () => {
    if (!address.trim()) {
      Alert.alert('Xato', 'Iltimos, manzilni kiriting');
      return;
    }

    if (!contactName.trim()) {
      Alert.alert('Xato', 'Iltimos, aloqa uchun ismni kiriting');
      return;
    }

    if (contactPhone.length < 9) {
      Alert.alert('Xato', 'Iltimos, to\'liq telefon raqamini kiriting');
      return;
    }

    const startLocationData = {
      address,
      details,
      contactName,
      contactPhone,
      coordinates: currentLocation
    };

    console.log('Boshlang\'ich manzil:', startLocationData);
    
    // EndLocationScreen ga o'tish
    router.push({
      pathname: '/screens/order/EndLocationScreen',
      params: { startLocation: JSON.stringify(startLocationData) }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>← Orqaga</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.title}>Boshlang'ich manzil</Text>
          <Text style={styles.subtitle}>
            Buyurtmani qayerdan olib ketish kerak?
          </Text>
        </View>

        <TouchableOpacity
          style={styles.locationButton}
          onPress={handleUseCurrentLocation}
        >
          <Text style={styles.locationIcon}>📍</Text>
          <Text style={styles.locationButtonText}>
            Hozirgi joylashuvimni ishlatish
          </Text>
        </TouchableOpacity>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>yoki</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Manzil *</Text>
            <TextInput
              style={styles.input}
              placeholder="Ko'cha, uy raqami"
              value={address}
              onChangeText={setAddress}
              multiline
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Qo'shimcha ma'lumot</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Kvartira, kirish, qavat..."
              value={details}
              onChangeText={setDetails}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>

          <View style={styles.contactSection}>
            <Text style={styles.sectionTitle}>Aloqa ma'lumotlari</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Ism *</Text>
              <TextInput
                style={styles.input}
                placeholder="Jo'natuvchi ismi"
                value={contactName}
                onChangeText={setContactName}
                autoCapitalize="words"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Telefon raqam *</Text>
              <View style={styles.phoneInputWrapper}>
                <Text style={styles.countryCode}>+998</Text>
                <TextInput
                  style={styles.phoneInput}
                  placeholder="90 123 45 67"
                  keyboardType="phone-pad"
                  value={contactPhone}
                  onChangeText={setContactPhone}
                  maxLength={9}
                />
              </View>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleContinue}
        >
          <Text style={styles.buttonText}>Davom etish</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  backButton: {
    marginBottom: 20,
  },
  backText: {
    fontSize: 16,
    color: '#007AFF',
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#007AFF',
    marginBottom: 24,
  },
  locationIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  locationButtonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  dividerText: {
    marginHorizontal: 16,
    color: '#999',
    fontSize: 14,
  },
  form: {
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1a1a1a',
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    height: 100,
    paddingTop: 14,
  },
  phoneInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f9f9f9',
  },
  countryCode: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginRight: 8,
  },
  phoneInput: {
    flex: 1,
    fontSize: 16,
    color: '#1a1a1a',
    paddingVertical: 14,
  },
  contactSection: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default StartLocationScreen;