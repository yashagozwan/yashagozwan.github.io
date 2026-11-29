## 5. Menangani Library Pihak Ketiga Menggunakan `@module`

### Teori

Dalam aplikasi riil, Anda sering kali perlu menyuntikkan dependensi dari *package* pihak ketiga yang kodenya tidak Anda miliki dan tidak dapat diberi anotasi langsung—seperti `Dio`, `http.Client`, `FirebaseAuth`, atau `SharedPreferences`.

Untuk mendaftarkan class eksternal ke dalam pohon dependensi, `injectable` menyediakan anotasi `@module`. Sebuah `@module` adalah *abstract class* yang memuat *getter* atau metode yang ditandai dengan anotasi siklus hidup seperti `@lazySingleton` atau `@preResolve`.

### Praktik

```dart
// lib/core/di/register_module.dart
import 'package:dio/dio.dart';
import 'package:injectable/injectable.dart';

@module
abstract class RegisterModule {
  // Register Dio as a Lazy Singleton
  @lazySingleton
  Dio get dio {
    final options = BaseOptions(
      baseUrl: 'https://api.example.com/v1',
      connectTimeout: const Duration(seconds: 10),
      receiveTimeout: const Duration(seconds: 10),
      headers: {
        'Accept': 'application/json',
      },
    );
    return Dio(options);
  }
}
```

Sekarang, class mana pun di proyek Anda yang memerlukan `Dio` dapat langsung menerimanya melalui *constructor injection*:

```dart
// lib/data/datasources/user_remote_datasource.dart
import 'package:dio/dio.dart';
import 'package:injectable/injectable.dart';

@lazySingleton
class UserRemoteDataSource {
  final Dio _dio;

  // Dio is automatically injected from RegisterModule!
  UserRemoteDataSource(this._dio);

  Future<Map<String, dynamic>> fetchProfile() async {
    final response = await _dio.get('/profile');
    return response.data as Map<String, dynamic>;
  }
}
```

---

### Penjelasan

Anotasi `@module` berfungsi sebagai **Pabrik Objek (*Object Factory*)**:
- Anda dapat menyisipkan logika konfigurasi awal (seperti menambahkan *interceptor*, mengatur *timeout*, atau mengaktifkan *logging*) di dalam badan *getter* atau metode.
- Tipe kembalian (*return type*) menentukan tipe pendaftaran di dalam `get_it`.
- Anda juga dapat menyertakan parameter pada metode modul, dan `injectable` akan otomatis mencari dan menyuntikkan parameter tersebut dari dalam container sebelum mengeksekusi metode.
