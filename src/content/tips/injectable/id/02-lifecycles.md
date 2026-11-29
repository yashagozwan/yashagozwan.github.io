## 2. Konsep Inti & Siklus Hidup Dependensi (Dependency Lifecycles)

### Teori

Sebelum mengonfigurasi `injectable`, penting untuk memahami tiga siklus hidup (*lifecycle*) objek utama yang disediakan oleh *container* *dependency injection*.

| Anotasi | Nama Siklus Hidup | Perilaku (*Behavior*) | Kasus Penggunaan Ideal |
| :--- | :--- | :--- | :--- |
| `@injectable` | **Factory** | Instans baru dibuat setiap kali dependensi tersebut diminta. | Penyimpan *state*, BLoC, Cubit, Use Case, ViewModel yang memiliki *state* sementara. |
| `@lazySingleton` | **Lazy Singleton** | Instans tunggal dibuat **secara on-demand** saat pertama kali diminta oleh pemanggil mana pun. | Repository, DAO Database, API client, Auth service, Cache engine. |
| `@singleton` | **Eager Singleton** | Instans tunggal dibuat **langsung** saat `configureDependencies()` dieksekusi ketika aplikasi pertama kali dimulai. | Background logger, pendengar *socket* persisten, *analytics tracker*. |
| `@preResolve` | **Asynchronous Singleton** | Singleton yang membutuhkan penyelesaian `Future` sebelum aplikasi dimulai. | `SharedPreferences`, secure storage, inisialisasi file sistem lokal. |

### Praktik

```dart
import 'package:injectable/injectable.dart';

// Factory: New instance on every call
@injectable
class FetchUserProfileUseCase {
  final UserRepository repository;
  FetchUserProfileUseCase(this.repository);
}

// Lazy Singleton: Single instance created when first accessed
@lazySingleton
class UserCacheManager {
  final Map<String, dynamic> _memoryCache = {};
}

// Eager Singleton: Initialized at app startup
@singleton
class AppLifecycleObserver {
  AppLifecycleObserver() {
    print('Lifecycle observer initialized at boot');
  }
}
```

### Penjelasan

Memilih siklus hidup yang tepat mencegah *memory leak* dan kesalahan konkurensi:
- **Gunakan `@lazySingleton`** untuk layanan yang tidak menyimpan *state* sementara antarlayar atau layanan yang mengelola *cache* bersama (seperti *repository* dan *client* API). Karena bersifat *lazy*, inisialisasinya tidak memperlambat waktu buka aplikasi (*cold start*).
- **Gunakan `@injectable` (Factory)** untuk class manajemen *state* UI (seperti BLoC atau Controller) untuk menjamin bahwa setiap kali pengguna membuka layar baru, layar selalu mendapatkan *state* baru yang bersih dan terisolasi.
- **Hindari penggunaan eager `@singleton` secara berlebihan** kecuali ada tugas inisialisasi yang memang wajib berjalan sebelum antarmuka pengguna muncul.
