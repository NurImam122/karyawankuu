
import { useRouter } from "expo-router";
import { MobileLogin } from "@/components/mobile-login";
import { useMobileAuth } from "@/contexts/mobile-auth";
import {
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

const today = new Date().toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function showComingSoon(feature: string) {
  Alert.alert(
    feature,
    "Fitur ini akan diaktifkan setelah aplikasi terhubung ke backend."
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const { session, signOut } = useMobileAuth();

  if (!session) return <MobileLogin />;

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F7FB" />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>SK</Text>
          </View>

          <View>
            <Text style={styles.brand}>Semangat Karyawan</Text>
            <Text style={styles.brandSubtitle}>
              Aplikasi operasional karyawan
            </Text>
          </View>
        </View>

        {/* Sapaan */}
        <View style={styles.greeting}>
          <Text style={styles.eyebrow}>PORTAL KARYAWAN</Text>
            <Text style={styles.title}>Halo, {session.full_name} 👋</Text>
          <Text style={styles.description}>
            Kelola absensi dan laporan kerjamu di sini.
          </Text>
        </View>

        {/* Tanggal */}
        <View style={styles.dateCard}>
          <Text style={styles.dateIcon}>📅</Text>
          <View style={styles.dateContent}>
            <Text style={styles.dateLabel}>HARI INI</Text>
            <Text style={styles.dateValue}>{today}</Text>
          </View>
        </View>

        {/* Menu absensi */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Absensi harian</Text>
          <Text style={styles.sectionHint}>Pilih aktivitasmu</Text>
        </View>

        <View style={styles.actionRow}>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.actionCard,
              styles.primaryCard,
              pressed && styles.pressed,
            ]}
            onPress={() => router.push("/attendance?type=masuk")}
          >
            <Text style={styles.actionIcon}>🕘</Text>
            <Text style={styles.primaryTitle}>Absen Masuk</Text>
            <Text style={styles.primarySubtitle}>Mulai jam kerja</Text>

            <View style={styles.primaryPill}>
              <Text style={styles.primaryPillText}>Ambil foto →</Text>
            </View>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.actionCard,
              styles.secondaryCard,
              pressed && styles.pressed,
            ]}
            onPress={() => router.push("/attendance?type=pulang")}
          >
            <Text style={styles.actionIcon}>🏁</Text>
            <Text style={styles.secondaryTitle}>Absen Pulang</Text>
            <Text style={styles.secondarySubtitle}>Akhiri jam kerja</Text>

            <View style={styles.secondaryPill}>
              <Text style={styles.secondaryPillText}>Ambil foto →</Text>
            </View>
          </Pressable>
        </View>

        {/* Menu laporan listrik */}
        <Text style={styles.sectionTitle}>Pelaporan operasional</Text>

        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.electricityCard,
            pressed && styles.pressed,
          ]}
          onPress={() => showComingSoon("Laporan Listrik Mingguan")}
        >
          <View style={styles.electricityIcon}>
            <Text style={styles.electricityEmoji}>⚡</Text>
          </View>

          <View style={styles.electricityContent}>
            <Text style={styles.electricityTitle}>
              Laporan Listrik Mingguan
            </Text>
            <Text style={styles.electricitySubtitle}>
              Kirim foto meter dan angka pemakaian.
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </Pressable>

        {/* Informasi */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>📌 Informasi</Text>
          <Text style={styles.infoText}>
            Pastikan foto jelas dan data yang dikirim sesuai.
            Fitur pengiriman akan diaktifkan setelah aplikasi
            terhubung dengan server.
          </Text>
        </View>

        <Text style={styles.footer}>
          Semangat Karyawan · Versi pengembangan
        </Text>
        <Pressable accessibilityRole="button" onPress={signOut} style={styles.signOutButton}>
          <Text style={styles.signOutText}>Keluar dari akun</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F4F7FB",
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 32,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 32,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "#315FEA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  logoText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },
  brand: {
    color: "#17233B",
    fontSize: 17,
    fontWeight: "800",
  },
  brandSubtitle: {
    color: "#7C899E",
    fontSize: 11,
    marginTop: 4,
  },
  greeting: {
    marginBottom: 20,
  },
  eyebrow: {
    color: "#315FEA",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  title: {
    color: "#17233B",
    fontSize: 27,
    fontWeight: "800",
    marginBottom: 8,
  },
  description: {
    color: "#738098",
    fontSize: 13,
    lineHeight: 20,
  },
  dateCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E6EBF3",
    marginBottom: 26,
  },
  dateIcon: {
    fontSize: 25,
    marginRight: 13,
  },
  dateContent: {
    flex: 1,
  },
  dateLabel: {
    color: "#8793A7",
    fontSize: 10,
    fontWeight: "800",
    marginBottom: 5,
  },
  dateValue: {
    color: "#24324B",
    fontSize: 13,
    fontWeight: "700",
  },
  sectionHeader: {
    marginBottom: 13,
  },
  sectionTitle: {
    color: "#19263D",
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 5,
  },
  sectionHint: {
    color: "#8A96AA",
    fontSize: 11,
  },
  actionRow: {
    flexDirection: "row",
    marginBottom: 26,
  },
  actionCard: {
    flex: 1,
    minHeight: 174,
    borderRadius: 17,
    padding: 13,
    justifyContent: "flex-start",
  },
  primaryCard: {
    backgroundColor: "#315FEA",
    marginRight: 8,
  },
  secondaryCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F2",
    marginLeft: 8,
  },
  pressed: {
    opacity: 0.78,
  },
  actionIcon: {
    fontSize: 25,
    marginBottom: 14,
  },
  primaryTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  primarySubtitle: {
    color: "#DCE5FF",
    fontSize: 10,
    marginTop: 6,
  },
  secondaryTitle: {
    color: "#24324B",
    fontSize: 15,
    fontWeight: "800",
  },
  secondarySubtitle: {
    color: "#8591A5",
    fontSize: 10,
    marginTop: 6,
  },
  primaryPill: {
    alignSelf: "flex-start",
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 7,
    marginTop: 16,
  },
  primaryPillText: {
    color: "#315FEA",
    fontSize: 10,
    fontWeight: "800",
  },
  secondaryPill: {
    alignSelf: "flex-start",
    backgroundColor: "#EDF2FF",
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 7,
    marginTop: 16,
  },
  secondaryPillText: {
    color: "#315FEA",
    fontSize: 10,
    fontWeight: "800",
  },
  electricityCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    marginTop: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E6EBF3",
  },
  electricityIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#FFF2D9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  electricityEmoji: {
    fontSize: 23,
  },
  electricityContent: {
    flex: 1,
  },
  electricityTitle: {
    color: "#24324B",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 6,
  },
  electricitySubtitle: {
    color: "#8591A5",
    fontSize: 10,
    lineHeight: 16,
  },
  arrow: {
    color: "#315FEA",
    fontSize: 27,
    marginLeft: 8,
  },
  infoCard: {
    padding: 15,
    backgroundColor: "#EAF0FF",
    borderRadius: 13,
    marginTop: 20,
  },
  infoTitle: {
    color: "#294BAE",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 7,
  },
  infoText: {
    color: "#53688F",
    fontSize: 11,
    lineHeight: 18,
  },
  footer: {
    textAlign: "center",
    color: "#9AA5B5",
    fontSize: 10,
    marginTop: 25,
  },
  signOutButton: {
    alignSelf: "center",
    padding: 12,
    marginTop: 8,
  },
  signOutText: {
    color: "#7C899E",
    fontSize: 11,
    fontWeight: "700",
  },
});
