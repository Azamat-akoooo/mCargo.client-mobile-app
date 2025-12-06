import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const SettingsScreen = () => {
  const router = useRouter();
  
  // Profile state
  const [firstName, setFirstName] = useState('Alisher');
  const [lastName, setLastName] = useState('Tursunov');
  const [phoneNumber, setPhoneNumber] = useState('901234567');
  const [email, setEmail] = useState('alisher@example.com');
  const [birthDate, setBirthDate] = useState('15.03.1995');
  const [address, setAddress] = useState('Toshkent, Chilonzor tumani');
  
  // Settings state
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);

  const [isEditing, setIsEditing] = useState(false);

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

  const handleSaveProfile = () => {
    if (!firstName.trim() || !lastName.trim()) {
      Alert.alert('Xato', 'Ism va familya to\'ldirilishi shart');
      return;
    }

    if (phoneNumber.length < 9) {
      Alert.alert('Xato', 'To\'liq telefon raqamini kiriting');
      return;
    }

    const profileData = {
      firstName,
      lastName,
      phoneNumber,
      email,
      birthDate,
      address
    };

    console.log('Profil yangilandi:', profileData);
    
    Alert.alert('Muvaffaqiyat', 'Profil ma\'lumotlari yangilandi');
    setIsEditing(false);
  };

  const handleLogout = () => {
    Alert.alert(
      'Chiqish',
      'Hisobdan chiqmoqchimisiz?',
      [
        {
          text: 'Yo\'q',
          style: 'cancel'
        },
        {
          text: 'Ha',
          style: 'destructive',
          onPress: () => {
            console.log('Foydalanuvchi tizimdan chiqdi');
            // Bu yerda authentication state ni tozalash kerak
            router.replace('/screens/auth/RequestPhoneNumberScreen');
          }
        }
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Hisobni o\'chirish',
      'Hisobingizni butunlay o\'chirmoqchimisiz? Bu amalni ortga qaytarib bo\'lmaydi!',
      [
        {
          text: 'Bekor qilish',
          style: 'cancel'
        },
        {
          text: 'O\'chirish',
          style: 'destructive',
          onPress: () => {
            Alert.alert('O\'chirildi', 'Hisobingiz o\'chirildi');
            router.replace('/screens/auth/RequestPhoneNumberScreen');
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={[styles.backText, isDarkMode && styles.textDark]}>← Orqaga</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={[styles.title, isDarkMode && styles.textDark]}>Sozlamalar</Text>
          <Text style={[styles.subtitle, isDarkMode && styles.subtitleDark]}>
            Profilingizni boshqaring
          </Text>
        </View>

        <View style={styles.profilePhotoContainer}>
          <View style={[styles.profilePhoto, isDarkMode && styles.profilePhotoDark]}>
            <Text style={styles.profilePhotoText}>👤</Text>
          </View>
          <TouchableOpacity style={styles.editPhotoButton}>
            <Text style={styles.editPhotoText}>Rasmni o'zgartirish</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.section, isDarkMode && styles.sectionDark]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
              Shaxsiy ma'lumotlar
            </Text>
            {!isEditing && (
              <TouchableOpacity onPress={() => setIsEditing(true)}>
                <Text style={styles.editButton}>Tahrirlash</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, isDarkMode && styles.labelDark]}>Ism</Text>
            <TextInput
              style={[styles.input, isDarkMode && styles.inputDark, !isEditing && styles.inputDisabled]}
              value={firstName}
              onChangeText={setFirstName}
              editable={isEditing}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, isDarkMode && styles.labelDark]}>Familya</Text>
            <TextInput
              style={[styles.input, isDarkMode && styles.inputDark, !isEditing && styles.inputDisabled]}
              value={lastName}
              onChangeText={setLastName}
              editable={isEditing}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, isDarkMode && styles.labelDark]}>Telefon raqam</Text>
            <View style={[styles.phoneInputWrapper, isDarkMode && styles.inputDark, !isEditing && styles.inputDisabled]}>
              <Text style={[styles.countryCode, isDarkMode && styles.textDark]}>+998</Text>
              <TextInput
                style={[styles.phoneInput, isDarkMode && styles.textDark]}
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="phone-pad"
                maxLength={9}
                editable={isEditing}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, isDarkMode && styles.labelDark]}>Email</Text>
            <TextInput
              style={[styles.input, isDarkMode && styles.inputDark, !isEditing && styles.inputDisabled]}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              editable={isEditing}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, isDarkMode && styles.labelDark]}>Tug'ulgan sana</Text>
            <TextInput
              style={[styles.input, isDarkMode && styles.inputDark, !isEditing && styles.inputDisabled]}
              value={birthDate}
              onChangeText={handleBirthDateChange}
              keyboardType="number-pad"
              maxLength={10}
              editable={isEditing}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, isDarkMode && styles.labelDark]}>Manzil</Text>
            <TextInput
              style={[styles.input, isDarkMode && styles.inputDark, !isEditing && styles.inputDisabled]}
              value={address}
              onChangeText={setAddress}
              multiline
              editable={isEditing}
            />
          </View>

          {isEditing && (
            <View style={styles.editActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setIsEditing(false)}
              >
                <Text style={styles.cancelButtonText}>Bekor qilish</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSaveProfile}
              >
                <Text style={styles.saveButtonText}>Saqlash</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={[styles.section, isDarkMode && styles.sectionDark]}>
          <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
            Ilovaning ko'rinishi
          </Text>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, isDarkMode && styles.textDark]}>
                Qorong'u rejim
              </Text>
              <Text style={[styles.settingDescription, isDarkMode && styles.labelDark]}>
                {isDarkMode ? 'Yoqilgan' : 'O\'chirilgan'}
              </Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={setIsDarkMode}
              trackColor={{ false: '#e0e0e0', true: '#007AFF' }}
              thumbColor="#fff"
            />
          </View>
        </View>

        <View style={[styles.section, isDarkMode && styles.sectionDark]}>
          <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
            Bildirishnomalar
          </Text>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, isDarkMode && styles.textDark]}>
                Push bildirishnomalar
              </Text>
              <Text style={[styles.settingDescription, isDarkMode && styles.labelDark]}>
                Yangi buyurtmalar haqida xabarnoma
              </Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#e0e0e0', true: '#007AFF' }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, isDarkMode && styles.textDark]}>
                SMS bildirishnomalar
              </Text>
              <Text style={[styles.settingDescription, isDarkMode && styles.labelDark]}>
                SMS orqali xabarnomalar
              </Text>
            </View>
            <Switch
              value={smsNotifications}
              onValueChange={setSmsNotifications}
              trackColor={{ false: '#e0e0e0', true: '#007AFF' }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, isDarkMode && styles.textDark]}>
                Email bildirishnomalar
              </Text>
              <Text style={[styles.settingDescription, isDarkMode && styles.labelDark]}>
                Emailga xabarnomalar yuborish
              </Text>
            </View>
            <Switch
              value={emailNotifications}
              onValueChange={setEmailNotifications}
              trackColor={{ false: '#e0e0e0', true: '#007AFF' }}
              thumbColor="#fff"
            />
          </View>
        </View>

        <View style={[styles.section, isDarkMode && styles.sectionDark]}>
          <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
            Boshqa
          </Text>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={[styles.menuItemText, isDarkMode && styles.textDark]}>
              📄 Maxfiylik siyosati
            </Text>
            <Text style={[styles.menuItemArrow, isDarkMode && styles.textDark]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={[styles.menuItemText, isDarkMode && styles.textDark]}>
              📋 Foydalanish shartlari
            </Text>
            <Text style={[styles.menuItemArrow, isDarkMode && styles.textDark]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={[styles.menuItemText, isDarkMode && styles.textDark]}>
              ℹ️ Ilova haqida
            </Text>
            <Text style={[styles.menuItemArrow, isDarkMode && styles.textDark]}>›</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutButtonText}>Chiqish</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDeleteAccount}
        >
          <Text style={styles.deleteButtonText}>Hisobni o'chirish</Text>
        </TouchableOpacity>

        <Text style={[styles.version, isDarkMode && styles.labelDark]}>
          Versiya 1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  containerDark: {
    backgroundColor: '#1a1a1a',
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
  textDark: {
    color: '#fff',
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
  subtitleDark: {
    color: '#999',
  },
  profilePhotoContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  profilePhoto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  profilePhotoDark: {
    backgroundColor: '#333',
  },
  profilePhotoText: {
    fontSize: 48,
  },
  editPhotoButton: {
    paddingVertical: 8,
  },
  editPhotoText: {
    fontSize: 14,
    color: '#007AFF',
  },
  section: {
    backgroundColor: '#f9f9f9',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  sectionDark: {
    backgroundColor: '#2a2a2a',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  editButton: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  labelDark: {
    color: '#999',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#1a1a1a',
    backgroundColor: '#fff',
  },
  inputDark: {
    backgroundColor: '#333',
    borderColor: '#444',
    color: '#fff',
  },
  inputDisabled: {
    backgroundColor: '#f0f0f0',
  },
  phoneInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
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
    paddingVertical: 10,
  },
  editActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  cancelButton: {
    flex: 1,
    height: 44,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    height: 44,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#007AFF',
  },
  saveButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 13,
    color: '#666',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  menuItemText: {
    fontSize: 16,
    color: '#1a1a1a',
  },
  menuItemArrow: {
    fontSize: 24,
    color: '#999',
  },
  logoutButton: {
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FF9500',
    marginBottom: 12,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  deleteButton: {
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FF3B30',
    marginBottom: 24,
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF3B30',
  },
  version: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});

export default SettingsScreen;