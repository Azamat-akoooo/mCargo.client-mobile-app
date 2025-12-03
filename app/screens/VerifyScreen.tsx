import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const VerifyScreen: React.FC = () => {
  const params = useLocalSearchParams();
  const phone = params.phone as string;
  const mockCode = params.mockCode as string;
  const [code, setCode] = useState("");

  const handleVerify = () => {
    if (code === mockCode) {
      alert("Kirish muvaffaqiyatli!");
    } else {
      alert("Kod noto'g'ri!");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tasdiqlash kodi yuborildi</Text>
      <Text style={styles.phone}>{phone}</Text>

      <TextInput
        style={styles.codeInput}
        placeholder="12345"
        keyboardType="number-pad"
        maxLength={5}
        value={code}
        onChangeText={setCode}
      />

      <TouchableOpacity style={styles.button} onPress={handleVerify}>
        <Text style={styles.buttonText}>Tasdiqlash</Text>
      </TouchableOpacity>
    </View>
  );
};

export default VerifyScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 22, fontWeight: "600", textAlign: "center" },
  phone: { fontSize: 18, textAlign: "center", marginBottom: 20, marginTop: 5, color: "#444" },
  codeInput: { padding: 15, borderWidth: 1, borderRadius: 10, fontSize: 24, textAlign: "center", letterSpacing: 10, marginBottom: 20 },
  button: { backgroundColor: "#007AFF", padding: 15, borderRadius: 10 },
  buttonText: { color: "#fff", fontSize: 18, textAlign: "center", fontWeight: "600" },
});