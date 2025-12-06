import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Linking,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

type OrderStatus = 'searching' | 'accepted' | 'pickup' | 'delivering' | 'delivered';

interface StatusInfo {
  status: OrderStatus;
  title: string;
  description: string;
  icon: string;
}

const statusInfo: Record<OrderStatus, StatusInfo> = {
  searching: {
    status: 'searching',
    title: 'Kuryer izlanmoqda...',
    description: 'Sizning buyurtmangiz uchun kuryer topilmoqda',
    icon: '🔍'
  },
  accepted: {
    status: 'accepted',
    title: 'Kuryer topildi!',
    description: 'Kuryer buyurtmangizni qabul qildi',
    icon: '✅'
  },
  pickup: {
    status: 'pickup',
    title: 'Kuryer yo\'lda',
    description: 'Kuryer yukni olish uchun kelmoqda',
    icon: '🚗'
  },
  delivering: {
    status: 'delivering',
    title: 'Yetkazilmoqda',
    description: 'Yukingiz yetkazilish manzilga yo\'lda',
    icon: '📦'
  },
  delivered: {
    status: 'delivered',
    title: 'Yetkazib berildi',
    description: 'Yukingiz manzilga yetkazildi',
    icon: '🎉'
  }
};

const TrackCourierScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>('searching');
  const [courierInfo] = useState({
    name: 'Alisher Tursunov',
    phone: '+998901234567',
    rating: 4.8,
    vehicle: 'Chevrolet Spark • 01A123BC',
    photo: '👤'
  });

  useEffect(() => {
    // Mock: statusni avtomatik o'zgartirish
    const statusSequence: OrderStatus[] = ['searching', 'accepted', 'pickup', 'delivering', 'delivered'];
    let currentIndex = 0;

    const interval = setInterval(() => {
      currentIndex++;
      if (currentIndex < statusSequence.length) {
        setCurrentStatus(statusSequence[currentIndex]);
      } else {
        clearInterval(interval);
      }
    }, 5000); // Har 5 sekundda status o'zgaradi

    return () => clearInterval(interval);
  }, []);

  const handleCall = () => {
    Linking.openURL(`tel:${courierInfo.phone}`);
  };

  const handleCancel = () => {
    Alert.alert(
      'Buyurtmani bekor qilish',
      'Buyurtmani bekor qilmoqchimisiz?',
      [
        {
          text: 'Yo\'q',
          style: 'cancel'
        },
        {
          text: 'Ha, bekor qilish',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Bekor qilindi', 'Buyurtmangiz bekor qilindi');
            router.back();
          }
        }
      ]
    );
  };

  const handleComplete = () => {
    if (currentStatus === 'delivered') {
      router.push('/screens/order/RateCourierScreen');
    }
  };

  const status = statusInfo[currentStatus];
  const showCourierInfo = currentStatus !== 'searching';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.orderId}>Buyurtma #12345</Text>
        </View>

        <View style={styles.statusCard}>
          <Text style={styles.statusIcon}>{status.icon}</Text>
          <Text style={styles.statusTitle}>{status.title}</Text>
          <Text style={styles.statusDescription}>{status.description}</Text>
        </View>

        <View style={styles.progressContainer}>
          {Object.entries(statusInfo).map(([key, info], index) => {
            const isActive = Object.keys(statusInfo).indexOf(currentStatus) >= index;
            const isCurrent = currentStatus === key;
            
            return (
              <View key={key} style={styles.progressStep}>
                <View style={styles.progressLine}>
                  {index > 0 && (
                    <View style={[
                      styles.progressLineBar,
                      isActive && styles.progressLineBarActive
                    ]} />
                  )}
                </View>
                <View style={[
                  styles.progressDot,
                  isActive && styles.progressDotActive,
                  isCurrent && styles.progressDotCurrent
                ]}>
                  {isActive && <View style={styles.progressDotInner} />}
                </View>
                <Text style={[
                  styles.progressLabel,
                  isActive && styles.progressLabelActive
                ]}>
                  {info.title.split(' ')[0]}
                </Text>
              </View>
            );
          })}
        </View>

        {showCourierInfo && (
          <View style={styles.courierCard}>
            <View style={styles.courierHeader}>
              <Text style={styles.courierTitle}>Kuryer ma'lumotlari</Text>
            </View>

            <View style={styles.courierInfo}>
              <Text style={styles.courierPhoto}>{courierInfo.photo}</Text>
              <View style={styles.courierDetails}>
                <Text style={styles.courierName}>{courierInfo.name}</Text>
                <Text style={styles.courierVehicle}>{courierInfo.vehicle}</Text>
                <View style={styles.ratingContainer}>
                  <Text style={styles.ratingStar}>⭐</Text>
                  <Text style={styles.ratingText}>{courierInfo.rating}</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.callButton}
                onPress={handleCall}
              >
                <Text style={styles.callIcon}>📞</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapIcon}>🗺️</Text>
          <Text style={styles.mapText}>Xarita bu yerda ko'rsatiladi</Text>
          <Text style={styles.mapSubtext}>
            Real loyihada Google Maps yoki Yandex Maps integratsiya qilinadi
          </Text>
        </View>

        <View style={styles.actions}>
          {currentStatus === 'delivered' ? (
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleComplete}
            >
              <Text style={styles.primaryButtonText}>Baholash</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={handleCancel}
            >
              <Text style={styles.cancelButtonText}>Buyurtmani bekor qilish</Text>
            </TouchableOpacity>
          )}
        </View>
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
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  closeButton: {
    fontSize: 28,
    color: '#666',
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  statusCard: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
    marginHorizontal: 24,
    backgroundColor: '#F0F9FF',
    borderRadius: 16,
    marginBottom: 24,
  },
  statusIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  statusTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  statusDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  progressStep: {
    flex: 1,
    alignItems: 'center',
  },
  progressLine: {
    position: 'absolute',
    top: 12,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#e0e0e0',
  },
  progressLineBar: {
    height: 2,
    backgroundColor: '#e0e0e0',
  },
  progressLineBarActive: {
    backgroundColor: '#007AFF',
  },
  progressDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    zIndex: 1,
  },
  progressDotActive: {
    backgroundColor: '#007AFF',
  },
  progressDotCurrent: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  progressDotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
  },
  progressLabel: {
    fontSize: 11,
    color: '#999',
    textAlign: 'center',
  },
  progressLabelActive: {
    color: '#1a1a1a',
    fontWeight: '600',
  },
  courierCard: {
    marginHorizontal: 24,
    backgroundColor: '#f9f9f9',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  courierHeader: {
    marginBottom: 16,
  },
  courierTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  courierInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  courierPhoto: {
    fontSize: 48,
    marginRight: 16,
  },
  courierDetails: {
    flex: 1,
  },
  courierName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  courierVehicle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingStar: {
    fontSize: 16,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  callButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  callIcon: {
    fontSize: 24,
  },
  mapPlaceholder: {
    marginHorizontal: 24,
    height: 200,
    backgroundColor: '#f0f0f0',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  mapIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  mapText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
  },
  mapSubtext: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  actions: {
    paddingHorizontal: 24,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: '#fff',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FF3B30',
  },
  cancelButtonText: {
    color: '#FF3B30',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default TrackCourierScreen;