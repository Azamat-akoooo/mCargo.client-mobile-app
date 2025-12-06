import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

const RegisterScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const phoneNumber = params.phoneNumber as string || '';
  const code = params.code as string || '';
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [address, setAddress] = useState('');

  const formatBirthDate = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    let formatted = cleaned;

    if (cleaned.length >= 2) {
      formatted = cleaned.slice(0, 2) + '.' + cleaned.slice(2);
    }
    if (cleaned.length >= 4) {
      formatted = cleaned.slice(0, 2) + '.' + cleaned.slice(2, 4) + '.' + cleaned.slice(4, 8);
    }

    return formatted;
  };

  const handleBirthDateChange = (text: string) => {
    const formatted = formatBirthDate(text);
    setBirthDate(formatted);
  };

  const validateForm = () => {
    if (!firstName.trim()) {
      Alert.alert('Xato', 'Iltimos, ismingizni kiriting');
      return false;
    }
    if (!lastName.trim()) {
      Alert.alert('Xato', 'Iltimos, familyangizni kiriting');
      return false;
    }
    if (birthDate.length !== 10) {
      Alert.alert('Xato', 'Iltimos, to\'g\'ri tug\'ulgan sanani kiriting (KK.OO.YYYY)');
      return false;
    }
    if (!address.trim()) {
      Alert.alert('Xato', 'Iltimos, manzilingizni kiriting');
      return false;
    }
    return true;
  };

  const handleRegister = () => {
    if (!validateForm()) return;

    const userData = {
      phoneNumber,
      code,
      firstName,
      lastName,
      birthDate,
      address
    };

    // Bu yerda API ga ro'yxatdan o'tish so'rovi yuboriladi
    console.log('Foydalanuvchi ma\'lumotlari:', userData);
    
    Alert.alert(
      'Muvaffaqiyat',
      'Ro\'yxatdan o\'tish muvaffaqiyatli yakunlandi!',
      [
        {
          text: 'OK',
          onPress: () => {
            // Bu yerda home screen yoki boshqa sahifaga o'tkazish mumkin
            // router.replace('/home');
            console.log('Ro\'yxatdan o\'tdingiz!');
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>← Orqaga</Text>
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={styles.title}>Ro'yxatdan o'tish</Text>
            <Text style={styles.subtitle}>
              Shaxsiy ma'lumotlaringizni kiriting
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Ism</Text>
              <TextInput
                style={styles.input}
                placeholder="Ismingizni kiriting"
                value={firstName}
                onChangeText={setFirstName}
                autoCapitalize="words"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Familya</Text>
              <TextInput
                style={styles.input}
                placeholder="Familyangizni kiriting"
                value={lastName}
                onChangeText={setLastName}
                autoCapitalize="words"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Tug'ulgan sana</Text>
              <TextInput
                style={styles.input}
                placeholder="KK.OO.YYYY"
                value={birthDate}
                onChangeText={handleBirthDateChange}
                keyboardType="number-pad"
                maxLength={10}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Yashash manzili</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Manzilingizni kiriting"
                value={address}
                onChangeText={setAddress}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={handleRegister}
          >
            <Text style={styles.buttonText}>Ro'yxatdan o'tish</Text>
          </TouchableOpacity>

          <Text style={styles.infoText}>
            Ro'yxatdan o'tish orqali siz foydalanish{'\n'}
            shartlari va maxfiylik siyosatiga rozilik bildirasiz
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardView: {
    flex: 1,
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
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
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
    height: 56,
    fontSize: 16,
    color: '#1a1a1a',
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    height: 100,
    paddingTop: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  infoText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default RegisterScreen;