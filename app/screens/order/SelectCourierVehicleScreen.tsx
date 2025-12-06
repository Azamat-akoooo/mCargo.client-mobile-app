import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

interface VehicleType {
  id: string;
  name: string;
  icon: string;
  description: string;
  price: number;
  capacity: string;
  estimatedTime: string;
}

const vehicleTypes: VehicleType[] = [
  {
    id: 'bike',
    name: 'Mototsikl',
    icon: '🏍️',
    description: 'Kichik buyurtmalar uchun',
    price: 15000,
    capacity: 'Gacha 5 kg',
    estimatedTime: '15-20 daqiqa'
  },
  {
    id: 'car',
    name: 'Yengil mashina',
    icon: '🚗',
    description: 'O\'rta hajmdagi yuklar uchun',
    price: 25000,
    capacity: 'Gacha 50 kg',
    estimatedTime: '20-30 daqiqa'
  },
  {
    id: 'van',
    name: 'Furgon',
    icon: '🚐',
    description: 'Katta hajmdagi yuklar uchun',
    price: 45000,
    capacity: 'Gacha 200 kg',
    estimatedTime: '30-40 daqiqa'
  },
  {
    id: 'truck',
    name: 'Yuk mashinasi',
    icon: '🚚',
    description: 'Juda katta yuklar uchun',
    price: 75000,
    capacity: 'Gacha 1000 kg',
    estimatedTime: '40-60 daqiqa'
  }
];

const SelectCourierVehicleScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [selectedVehicle, setSelectedVehicle] = useState<string>('');

  const formatPrice = (price: number) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };

  const handleContinue = () => {
    if (!selectedVehicle) {
      Alert.alert('Xato', 'Iltimos, transport turini tanlang');
      return;
    }

    const vehicle = vehicleTypes.find(v => v.id === selectedVehicle);
    
    if (!vehicle) return;

    console.log('Tanlangan transport:', vehicle);
    
    // TrackCourierScreen ga o'tish
    router.push({
      pathname: '/screens/order/TrackCourierScreen',
      params: {
        startLocation: params.startLocation as string,
        endLocation: params.endLocation as string,
        vehicle: JSON.stringify(vehicle)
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
          <Text style={styles.title}>Transport turini tanlang</Text>
          <Text style={styles.subtitle}>
            Yukingiz hajmiga mos transport tanlang
          </Text>
        </View>

        <View style={styles.vehicleList}>
          {vehicleTypes.map((vehicle) => (
            <TouchableOpacity
              key={vehicle.id}
              style={[
                styles.vehicleCard,
                selectedVehicle === vehicle.id && styles.vehicleCardSelected
              ]}
              onPress={() => setSelectedVehicle(vehicle.id)}
            >
              <View style={styles.vehicleHeader}>
                <Text style={styles.vehicleIcon}>{vehicle.icon}</Text>
                <View style={styles.vehicleInfo}>
                  <Text style={styles.vehicleName}>{vehicle.name}</Text>
                  <Text style={styles.vehicleDescription}>
                    {vehicle.description}
                  </Text>
                </View>
                <View style={styles.radioButton}>
                  {selectedVehicle === vehicle.id && (
                    <View style={styles.radioButtonInner} />
                  )}
                </View>
              </View>

              <View style={styles.vehicleDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailIcon}>📦</Text>
                  <Text style={styles.detailText}>{vehicle.capacity}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailIcon}>⏱️</Text>
                  <Text style={styles.detailText}>{vehicle.estimatedTime}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailIcon}>💰</Text>
                  <Text style={styles.detailText}>
                    {formatPrice(vehicle.price)} so'm
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>ℹ️</Text>
          <Text style={styles.infoText}>
            Narx taxminiy hisoblanadi. Yakuniy narx masofa va vaqtga qarab o'zgarishi mumkin.
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            !selectedVehicle && styles.buttonDisabled
          ]}
          onPress={handleContinue}
          disabled={!selectedVehicle}
        >
          <Text style={styles.buttonText}>Buyurtma berish</Text>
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
  vehicleList: {
    marginBottom: 20,
  },
  vehicleCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  vehicleCardSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#F0F9FF',
  },
  vehicleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  vehicleIcon: {
    fontSize: 40,
    marginRight: 16,
  },
  vehicleInfo: {
    flex: 1,
  },
  vehicleName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  vehicleDescription: {
    fontSize: 14,
    color: '#666',
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#007AFF',
  },
  vehicleDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  detailText: {
    fontSize: 13,
    color: '#666',
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#90CAF9',
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#1565C0',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SelectCourierVehicleScreen;