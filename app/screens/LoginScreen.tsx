import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const LoginScreen: React.FC = () => {
  const router = useRouter();
  const [phone, setPhone] = useState("");

  const handleSendCode = () => {
    if (phone.trim().length < 9) {
      alert("Iltimos, to'g'ri telefon raqami kiriting");
      return;
    }
    router.push({
      pathname: "/screens/VerifyScreen",
      params: { phone, mockCode: "12345" }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Telefon raqamingizni kiriting</Text>
      <TextInput
        style={styles.input}
        placeholder="+998 90 123 45 67"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />
      <TouchableOpacity style={styles.button} onPress={handleSendCode}>
        <Text style={styles.buttonText}>Tasdiqlash kodini yuborish</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 22, fontWeight: "600", marginBottom: 20, textAlign: "center" },
  input: { padding: 15, borderWidth: 1, borderRadius: 10, marginBottom: 20, fontSize: 18 },
  button: { backgroundColor: "#007AFF", padding: 15, borderRadius: 10 },
  buttonText: { color: "#fff", fontSize: 18, textAlign: "center", fontWeight: "600" },
});