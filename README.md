# Semangat Karyawan Mobile

Aplikasi mobile karyawan berbasis Expo dan React Native. Android APK uji coba dapat dipasang langsung di perangkat dan tidak memerlukan Expo Go.

## Membuat APK lewat GitHub Actions

Workflow **Android APK** berjalan otomatis setiap ada push ke branch `main` atau `master`. Workflow juga dapat dijalankan manual dari tab **Actions**.

Setelah workflow selesai:

1. Buka run **Android APK** di tab **Actions**.
2. Unduh artifact `employee-mobile-debug-apk`.
3. Ekstrak ZIP, lalu pasang `app-debug.apk` di perangkat Android. Jika diminta, izinkan pemasangan aplikasi dari sumber tersebut.

APK ini ditandatangani dengan debug key untuk uji coba, bukan untuk rilis Play Store.

## Alamat API

Atur repository variable `EXPO_PUBLIC_API_BASE_URL` di **Settings → Secrets and variables → Actions → Variables** ke alamat API yang dapat dijangkau perangkat, misalnya `http://192.168.1.20:8001`. Pastikan perangkat dan server berada pada jaringan yang dapat saling mengakses. Tanpa variable tersebut, aplikasi memakai alamat cadangan yang ditentukan di `src/constants/api.ts`.

## Build lokal

Pastikan Node.js, Java 17, Android SDK, dan Android platform tools sudah terpasang. Jalankan:

```sh
npm ci
npx expo prebuild --platform android --no-install
cd android
./gradlew assembleDebug
```

Hasil APK ada di `android/app/build/outputs/apk/debug/app-debug.apk`. Folder `android/` dibuat oleh Expo Prebuild dan tidak perlu disimpan di Git.

## Mode pengembangan

Untuk mencoba perubahan JavaScript secara langsung, gunakan development build yang terpasang di perangkat, bukan Expo Go. Untuk APK uji coba mandiri, unduh artifact Actions seperti langkah di atas.
