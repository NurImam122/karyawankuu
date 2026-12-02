import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { API_BASE_URL } from "@/constants/api";
import { useMobileAuth, type EmployeeSession } from "@/contexts/mobile-auth";

export function MobileLogin() {
  const { signIn } = useMobileAuth();
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function login() {
    if (!employeeId.trim() || !password || loading) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/mobile/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employee_id: Number(employeeId), password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.detail || "Login karyawan gagal.");
      signIn(result as EmployeeSession);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <View style={styles.logo}><Text style={styles.logoText}>SK</Text></View>
        <Text style={styles.eyebrow}>PORTAL KARYAWAN</Text>
        <Text style={styles.title}>Masuk untuk absensi</Text>
        <Text style={styles.description}>Masuk menggunakan ID karyawan dan password aplikasi.</Text>
        <TextInput
          accessibilityLabel="ID karyawan"
          value={employeeId}
          onChangeText={setEmployeeId}
          placeholder="ID karyawan"
          keyboardType="number-pad"
          autoCapitalize="none"
          style={styles.input}
        />
        <TextInput
          accessibilityLabel="Password aplikasi"
          value={password}
          onChangeText={setPassword}
          placeholder="Password aplikasi"
          autoCorrect={false}
          secureTextEntry
          style={styles.input}
        />
        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          onPress={() => void login()}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>Masuk</Text>}
        </Pressable>
        <Text style={styles.footer}>Minta ID karyawan dan password aplikasi kepada admin saat pertama kali.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#F4F7FB" },
  card: { padding: 24, borderRadius: 20, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E6EBF3" },
  logo: { width: 48, height: 48, borderRadius: 15, backgroundColor: "#315FEA", alignItems: "center", justifyContent: "center", marginBottom: 22 },
  logoText: { color: "#FFFFFF", fontSize: 18, fontWeight: "800" },
  eyebrow: { color: "#315FEA", fontSize: 10, fontWeight: "800", letterSpacing: 1.5, marginBottom: 8 },
  title: { color: "#17233B", fontSize: 23, fontWeight: "800", marginBottom: 8 },
  description: { color: "#738098", fontSize: 13, lineHeight: 20, marginBottom: 18 },
  input: { minHeight: 48, borderWidth: 1, borderColor: "#DCE3EF", borderRadius: 11, paddingHorizontal: 14, marginBottom: 11, color: "#24324B", backgroundColor: "#FFFFFF" },
  error: { color: "#B42318", fontSize: 12, lineHeight: 18, marginBottom: 12 },
  button: { minHeight: 48, borderRadius: 11, backgroundColor: "#315FEA", alignItems: "center", justifyContent: "center", marginTop: 4 },
  buttonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "800" },
  pressed: { opacity: 0.8 },
  footer: { color: "#8A96AA", fontSize: 11, textAlign: "center", lineHeight: 17, marginTop: 16 },
});
