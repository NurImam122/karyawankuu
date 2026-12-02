
import { CameraView, useCameraPermissions } from "expo-camera";
import { useIsFocused, useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRef, useState } from "react";
import {
    ActivityIndicator,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
    Alert,
} from "react-native";

import { MobileLogin } from "@/components/mobile-login";
import { API_BASE_URL } from "@/constants/api";
import { useMobileAuth } from "@/contexts/mobile-auth";

export default function AttendanceScreen() {
  const router = useRouter();
  const isFocused = useIsFocused();
  const { session } = useMobileAuth();
  const params = useLocalSearchParams<{ type?: string }>();
  const type = params.type === "pulang" ? "pulang" : "masuk";

  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [takingPhoto, setTakingPhoto] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function takePhoto() {
    if (!cameraRef.current || !cameraReady || takingPhoto) return;

    try {
      setTakingPhoto(true);
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.7,
      });

      if (photo?.uri) {
        setCameraReady(false);
        setPhotoUri(photo.uri);
      }
    } catch (error) {
      Alert.alert(
        "Foto gagal diambil",
        error instanceof Error
          ? error.message
          : "Silakan coba kembali setelah kamera siap."
      );
    } finally {
      setTakingPhoto(false);
    }
  }

  async function confirmPhoto() {
    if (!session || !photoUri || submitting) return;
    setSubmitting(true);
    try {
      const body = new FormData();
      body.append("attendance_type", type);
      body.append(
        "photo",
        {
          uri: photoUri,
          name: `absensi-${type}.jpg`,
          type: "image/jpeg",
        } as unknown as Blob
      );
      const response = await fetch(`${API_BASE_URL}/api/mobile/attendance`, {
        method: "POST",
        headers: { Authorization: `Bearer ${session.access_token}` },
        body,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.detail || "Absensi gagal dikirim.");
      Alert.alert(
        "Absensi terkirim",
        `Absensi ${type} atas nama ${result.employee_name} berhasil tersimpan di web admin.`,
        [{ text: "OK", onPress: () => router.back() }]
      );
    } catch (error) {
      Alert.alert(
        "Absensi gagal dikirim",
        error instanceof Error
          ? error.message
          : "Periksa koneksi internet dan alamat server, lalu coba kembali."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (!session) return <MobileLogin />;

  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#315FEA" />
        <Text style={styles.info}>Memeriksa izin kamera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.icon}>📷</Text>
        <Text style={styles.title}>Izin Kamera</Text>
        <Text style={styles.info}>
          Kamera diperlukan untuk mengambil foto bukti absensi.
        </Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Izinkan Kamera</Text>
        </Pressable>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>Kembali</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>‹ Kembali</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Absensi Karyawan</Text>
      </View>

      <View style={styles.heading}>
        <Text style={styles.title}>
          {type === "masuk" ? "Absen Masuk" : "Absen Pulang"}
        </Text>
        <Text style={styles.info}>
          {cameraError
            ? cameraError
            : photoUri
            ? "Periksa foto sebelum melanjutkan."
            : cameraReady
              ? "Pastikan wajah dan lingkungan terlihat jelas."
              : "Menyiapkan kamera..."}
        </Text>
      </View>

      <View style={styles.cameraFrame}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.camera} resizeMode="cover" />
        ) : isFocused ? (
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing="front"
            mode="picture"
            onCameraReady={() => {
              setCameraReady(true);
              setCameraError(null);
            }}
            onMountError={({ message }) => {
              setCameraReady(false);
              setCameraError(`Kamera tidak dapat dibuka: ${message}`);
            }}
          />
        ) : (
          <View style={styles.camera} />
        )}

        {photoUri ? (
          <View style={styles.previewOverlay}>
            <Text style={styles.previewText}>Foto berhasil diambil</Text>
          </View>
        ) : null}
      </View>

      {photoUri ? (
        <View style={styles.actions}>
          <Pressable
            style={styles.secondaryButton}
            onPress={() => {
              setCameraReady(false);
              setCameraError(null);
              setPhotoUri(null);
            }}
          >
            <Text style={styles.secondaryText}>Ambil Ulang</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => void confirmPhoto()} disabled={submitting}>
            <Text style={styles.buttonText}>{submitting ? "Mengirim Absensi..." : "Kirim Absensi"}</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable
          style={styles.button}
          onPress={takePhoto}
          disabled={takingPhoto || !cameraReady}
        >
          <Text style={styles.buttonText}>
            {takingPhoto
              ? "Mengambil Foto..."
              : cameraReady
                ? "📸 Ambil Foto"
                : "Menyiapkan Kamera..."}
          </Text>
        </Pressable>
      )}

      <Text style={styles.footer}>
        Foto dan waktu absensi akan disimpan oleh server setelah dikirim.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F4F7FB",
    paddingHorizontal: 18,
  },
  center: {
    flex: 1,
    backgroundColor: "#F4F7FB",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
  },
  headerTitle: {
    color: "#24324B",
    fontWeight: "800",
    fontSize: 14,
  },
  heading: {
    marginTop: 14,
    marginBottom: 18,
  },
  title: {
    color: "#19263D",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 8,
  },
  info: {
    color: "#7C899E",
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
  },
  icon: {
    fontSize: 42,
    marginBottom: 14,
  },
  cameraFrame: {
    flex: 1,
    maxHeight: 490,
    minHeight: 280,
    overflow: "hidden",
    borderRadius: 20,
    backgroundColor: "#17233B",
    marginBottom: 20,
  },
  camera: {
    flex: 1,
  },
  previewOverlay: {
    position: "absolute",
    bottom: 16,
    alignSelf: "center",
    backgroundColor: "#17233B",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
  },
  previewText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  button: {
    backgroundColor: "#315FEA",
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 18,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  actions: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 8,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#DCE3EF",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 18,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  secondaryText: {
    color: "#344766",
    fontSize: 13,
    fontWeight: "700",
  },
  backButton: {
    padding: 14,
    marginTop: 8,
  },
  backText: {
    color: "#315FEA",
    fontSize: 13,
    fontWeight: "700",
  },
  footer: {
    textAlign: "center",
    color: "#9AA5B5",
    fontSize: 10,
    paddingVertical: 16,
  },
});
