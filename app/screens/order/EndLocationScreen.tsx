import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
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

const EndLocationScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  const [address, setAddress] = useState('');
  const [details, setDetails] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [notes, setNotes] = useState('');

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

    const endLocationData = {
      address,
      details,
      contactName,
      contactPhone,
      notes
    };

    console.log('Yakuniy manzil:', endLocationData);
    
    // SelectCourierVehicleScreen ga o'tish
    router.push({
      pathname: '/screens/order/SelectCourierVehicleScreen',
      params: {
        startLocation: params.startLocation as string,
        endLocation: JSON.stringify(endLocationData)
      }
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
          <Text style={styles.title}>Yetkazish manzili</Text>
          <Text style={styles.subtitle}>
            Buyurtma qayerga yetkazilsin?
          </Text>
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
            <Text style={styles.sectionTitle}>Qabul qiluvchi ma'lumotlari</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Ism *</Text>
              <TextInput
                style={styles.input}
                placeholder="Qabul qiluvchi ismi"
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

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Kuryerga eslatma</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Qo'shimcha ko'rsatmalar yoki maxsus talablar..."
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>💡</Text>
          <Text style={styles.infoText}>
            Aniq manzil va to'liq aloqa ma'lumotlari tez yetkazib berishga yordam beradi
          </Text>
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
  form: {
    marginBottom: 20,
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
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF9E6',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#FFE17B',
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#996A00',
    lineHeight: 20,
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

export default EndLocationScreen;