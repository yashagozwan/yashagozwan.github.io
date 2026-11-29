## 3. Panduan Langkah Demi Langkah & Titik Masuk Konfigurasi

### Praktik

#### Langkah 1: Menambahkan Dependensi ke `pubspec.yaml`

Tambahkan `get_it` dan `injectable` ke dalam `dependencies`, serta `injectable_generator` dan `build_runner` ke dalam `dev_dependencies`:

```yaml
dependencies:
  flutter:
    sdk: flutter
  get_it: ^7.7.0
  injectable: ^2.5.0

dev_dependencies:
  build_runner: ^2.4.13
  injectable_generator: ^2.6.2
```

#### Langkah 2: Membuat File Konfigurasi Injeksi Global (`injection.dart`)

Buat file bernama `lib/injection.dart` (atau `lib/core/di/injection.dart`). File ini mendeklarasikan instans global `GetIt` dan fungsi inisialisasi utama:

```dart
import 'package:get_it/get_it.dart';
import 'package:injectable/injectable.dart';

// Import file hasil generasi kode (nama harus sesuai)
import 'injection.config.dart';

final GetIt getIt = GetIt.instance;

@InjectableInit(
  initializerName: 'init', // default is 'init'
  preferRelativeImports: true,
  asExtension: true, // menghasilkan extension getIt.init()
)
Future<void> configureDependencies() async {
  await getIt.init();
}
```

#### Langkah 3: Inisialisasi pada `main.dart`

Pada fungsi `main()` aplikasi, panggil `configureDependencies()` sebelum menjalankan widget aplikasi:

```dart
import 'package:flutter/material.dart';
import 'injection.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Inisialisasi seluruh dependensi sebelum UI berjalan
  await configureDependencies();
  
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      home: Scaffold(
        body: Center(child: Text('Dependencies Configured Successfully!')),
      ),
    );
  }
}
```

---

### Penjelasan

- `@InjectableInit()` memberi tahu `injectable_generator` untuk memindai seluruh class beranotasi di dalam proyek Anda.
- Mengatur `asExtension: true` menghasilkan metode ekstensi yang bersih: `getIt.init()`.
- Jika salah satu dependensi Anda menggunakan `@preResolve` (seperti `SharedPreferences`), `getIt.init()` akan mengembalikan `Future`, sehingga fungsi `configureDependencies()` dan `main()` harus bertipe `async`.
