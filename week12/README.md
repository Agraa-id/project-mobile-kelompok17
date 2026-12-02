# Week 12: State Management & App Lifecycle

Implementasi tugas Week 12 terintegrasi dengan aplikasi utama:

1. **Global state:** `ProfileContext.js` membagikan profil akun ke layar aplikasi.
2. **Persistence:** `profileStorage.js` menyimpan nama profil ke metadata Supabase dan cache AsyncStorage, lalu memulihkannya saat sesi dibuka kembali.
3. **App lifecycle:** `useAppLifecycle.js` menangani perubahan AppState, memicu pemuatan ulang data saat aplikasi aktif kembali, dan menyediakan status untuk menjeda sensor di background.

Integrasi UI berada pada `HomeScreen.js`, sedangkan `App.js`, `SensorScreen.js`, dan `TaskScreen.js` menghubungkan state serta lifecycle ke perilaku aplikasi. Jalankan aplikasi dari root proyek seperti biasa dengan `npx expo start`.
