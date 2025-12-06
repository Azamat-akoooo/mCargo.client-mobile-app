import { useRouter } from 'expo-router';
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

interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  description: string;
}

const paymentMethods: PaymentMethod[] = [
  {
    id: 'card',
    name: 'Bank kartasi',
    icon: '💳',
    description: 'Visa, MasterCard, UzCard'
  },
  {
    id: 'uzum',
    name: 'Uzum Bank',
    icon: '🟣',
    description: 'Uzum ilovasi orqali'
  },
  {
    id: 'payme',
    name: 'Payme',
    icon: '💙',
    description: 'Payme ilovasi orqali'
  },
  {
    id: 'click',
    name: 'Click',
    icon: '🔵',
    description: 'Click ilovasi orqali'
  }
];

const quickAmounts = [10000, 25000, 50000, 100000, 200000, 500000];

const PaymentScreen = () => {
  const router = useRouter();
  const [balance] = useState(125000); // Mock balance
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('');

  const formatAmount = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    return cleaned;
  };

  const handleAmountChange = (value: string) => {
    const formatted = formatAmount(value);
    setAmount(formatted);
  };

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString());
  };

  const formatCurrency = (value: number) => {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };

  const handlePayment = () => {
    if (!amount || parseInt(amount) < 1000) {
      Alert.alert('Xato', 'Minimal to\'lov summasi 1,000 so\'m');
      return;
    }

    if (!selectedMethod) {
      Alert.alert('Xato', 'Iltimos, to\'lov usulini tanlang');
      return;
    }

    const paymentData = {
      amount: parseInt(amount),
      method: selectedMethod,
      timestamp: new Date().toISOString()
    };

    console.log('To\'lov ma\'lumotlari:', paymentData);

    Alert.alert(
      'To\'lov',
      `${formatCurrency(parseInt(amount))} so'm miqdorida to'lov amalga oshirilmoqda...`,
      [
        {
          text: 'OK',
          onPress: () => {
            // Bu yerda to'lov API integratsiyasi bo'ladi
            Alert.alert(
              'Muvaffaqiyat',
              'To\'lov muvaffaqiyatli amalga oshirildi!',
              [{ text: 'OK', onPress: () => router.back() }]
            );
          }
        }
      ]
    );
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
          <Text style={styles.title}>Balansni to'ldirish</Text>
          <Text style={styles.subtitle}>
            Hisobingizga pul qo'shing
          </Text>
        </View>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Joriy balans</Text>
          <Text style={styles.balanceAmount}>
            {formatCurrency(balance)} so'm
          </Text>
          <View style={styles.balanceIcon}>
            <Text style={styles.walletIcon}>💰</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>To'lov summasi *</Text>
          <View style={styles.amountInputContainer}>
            <TextInput
              style={styles.amountInput}
              placeholder="0"
              keyboardType="number-pad"
              value={amount}
              onChangeText={handleAmountChange}
            />
            <Text style={styles.currency}>so'm</Text>
          </View>
          
          <View style={styles.quickAmountsContainer}>
            {quickAmounts.map((quickAmount) => (
              <TouchableOpacity
                key={quickAmount}
                style={[
                  styles.quickAmountButton,
                  amount === quickAmount.toString() && styles.quickAmountButtonSelected
                ]}
                onPress={() => handleQuickAmount(quickAmount)}
              >
                <Text style={[
                  styles.quickAmountText,
                  amount === quickAmount.toString() && styles.quickAmountTextSelected
                ]}>
                  {formatCurrency(quickAmount)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>To'lov usulini tanlang *</Text>
          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentMethodCard,
                selectedMethod === method.id && styles.paymentMethodCardSelected
              ]}
              onPress={() => setSelectedMethod(method.id)}
            >
              <Text style={styles.methodIcon}>{method.icon}</Text>
              <View style={styles.methodInfo}>
                <Text style={styles.methodName}>{method.name}</Text>
                <Text style={styles.methodDescription}>{method.description}</Text>
              </View>
              <View style={styles.radioButton}>
                {selectedMethod === method.id && (
                  <View style={styles.radioButtonInner} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>ℹ️</Text>
          <Text style={styles.infoText}>
            To'lov xavfsiz tarzda amalga oshiriladi. Sizning karta ma'lumotlaringiz saqlanmaydi.
          </Text>
        </View>

        {amount && parseInt(amount) >= 1000 && (
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>To'lov summasi:</Text>
              <Text style={styles.summaryValue}>
                {formatCurrency(parseInt(amount))} so'm
              </Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabelTotal}>Yangi balans:</Text>
              <Text style={styles.summaryValueTotal}>
                {formatCurrency(balance + parseInt(amount))} so'm
              </Text>
            </View>
          </View>
        )}

        <TouchableOpacity
          style={[
            styles.payButton,
            (!amount || parseInt(amount) < 1000 || !selectedMethod) && styles.payButtonDisabled
          ]}
          onPress={handlePayment}
          disabled={!amount || parseInt(amount) < 1000 || !selectedMethod}
        >
          <Text style={styles.payButtonText}>
            {amount && parseInt(amount) >= 1000 
              ? `${formatCurrency(parseInt(amount))} so'm to'lash`
              : 'To\'lash'
            }
          </Text>
        </TouchableOpacity>

        <View style={styles.securityInfo}>
          <Text style={styles.securityIcon}>🔒</Text>
          <Text style={styles.securityText}>
            Barcha to'lovlar 256-bit SSL shifrlash orqali himoyalangan
          </Text>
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
  balanceCard: {
    backgroundColor: '#007AFF',
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
    position: 'relative',
    overflow: 'hidden',
  },
  balanceLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  balanceIcon: {
    position: 'absolute',
    right: 20,
    top: 20,
    opacity: 0.2,
  },
  walletIcon: {
    fontSize: 80,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#F0F9FF',
    marginBottom: 16,
  },
  amountInput: {
    flex: 1,
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  currency: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginLeft: 8,
  },
  quickAmountsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickAmountButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  quickAmountButtonSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  quickAmountText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  quickAmountTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  paymentMethodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  paymentMethodCardSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#F0F9FF',
  },
  methodIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  methodInfo: {
    flex: 1,
  },
  methodName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  methodDescription: {
    fontSize: 13,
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
  summaryCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 8,
  },
  summaryLabel: {
    fontSize: 15,
    color: '#666',
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 12,
  },
  summaryLabelTotal: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  summaryValueTotal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  payButton: {
    backgroundColor: '#007AFF',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  payButtonDisabled: {
    backgroundColor: '#ccc',
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  securityInfo: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  securityIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  securityText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});

export default PaymentScreen;