## 6. Dependensi Asinkron & `@preResolve`

### Teori

Beberapa dependensi penting tidak dapat dibuat secara sinkron. Contoh paling umum dalam ekosistem Flutter adalah `SharedPreferences`:
`final prefs = await SharedPreferences.getInstance();`

Jika dependensi asinkron didaftarkan secara manual tanpa penanganan tepat, pemanggilan `getIt<SharedPreferences>()` secara sinkron akan gagal kecuali pemanggil menunggu *future* tersebut selesai.

`injectable` menyelesaikan masalah ini dengan anotasi `@preResolve`. Ketika suatu dependensi atau *getter* modul diberi tanda `@preResolve`, `injectable` akan menunggu (*await*) `Future` tersebut hingga selesai di dalam `init()` **sebelum dependensi lain yang membutuhkannya mulai didaftarkan**.

### Praktik

```dart
// lib/core/di/register_module.dart
import 'package:injectable/injectable.dart';
import 'package:shared_preferences/shared_preferences.dart';

@module
abstract class RegisterModule {
  // @preResolve awaits SharedPreferences.getInstance() at startup
  @preResolve
  Future<SharedPreferences> get sharedPreferences => SharedPreferences.getInstance();
}
```

Mengonsumsi `SharedPreferences` secara sinkron pada data source:

```dart
// lib/data/datasources/auth_local_datasource.dart
import 'package:injectable/injectable.dart';
import 'package:shared_preferences/shared_preferences.dart';

@lazySingleton
class AuthLocalDataSource {
  final SharedPreferences _prefs;

  // Notice SharedPreferences is NOT a Future here; it is fully resolved!
  AuthLocalDataSource(this._prefs);

  String? getToken() => _prefs.getString('auth_token');

  Future<void> saveToken(String token) async {
    await _prefs.setString('auth_token', token);
  }
}
```

---

### Penjelasan

1. `@preResolve` mengubah fungsi `getIt.init()` menjadi fungsi asinkron yang mengembalikan `Future<GetIt>`.
2. Di dalam `main.dart`, pemanggilan `await configureDependencies()` memastikan bahwa `SharedPreferences` telah 100% termuat di memori sebelum *widget* antarmuka pertama kali dirender.
3. Class repository dan data source dapat langsung menerima `SharedPreferences` secara sinkron di *constructor* mereka tanpa perlu menulis `await` di dalam *constructor*.
