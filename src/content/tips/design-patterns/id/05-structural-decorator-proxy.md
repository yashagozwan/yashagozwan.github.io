## 5. Decorator & Proxy Patterns

### Teori

Pola **Decorator** dan **Proxy** sama-sama membungkus objek dasar dan berbagi antarmuka (*interface*) yang identik, namun keduanya memiliki motivasi arsitektural yang berbeda:

- **Decorator Pattern**: Menambahkan tanggung jawab dan perilaku baru pada objek secara dinamis saat runtime. Pola ini menyediakan alternatif fleksibel terhadap pewarisan (*subclassing*) untuk memperluas fungsionalitas tanpa memicu ledakan jumlah subclass. Kasus umum: *caching*, *logging*, kompresi data, dan pelaporan metrik.
- **Proxy Pattern**: Menyediakan objek pengganti (*surrogate*) untuk mengontrol hak akses ke objek asli. Kasus umum: pemuatan lambat (*lazy loading / virtual proxy*), pemeriksaan autentikasi (*protection proxy*), dan komunikasi jaringan remote.

### Praktik

Berikut adalah contoh praktis dalam bahasa Dart yang memperlihatkan bagaimana `UserRepository` dibungkus secara bertingkat dengan lapisan **Logging** dan **In-Memory Caching**:

```dart
// 1. Component Interface
abstract class UserRepository {
  Future<String> fetchUserData(String userId);
}

// 2. Concrete Core Component (Actual network call)
class RemoteUserRepository implements UserRepository {
  @override
  Future<String> fetchUserData(String userId) async {
    // Simulating remote HTTP delay
    await Future.delayed(const Duration(milliseconds: 300));
    return 'UserProfile(id: $userId, name: Alex)';
  }
}

// 3. Decorator 1: Transparent In-Memory Cache
class CachedUserRepository implements UserRepository {
  final UserRepository _inner;
  final Map<String, String> _cache = {};

  CachedUserRepository(this._inner);

  @override
  Future<String> fetchUserData(String userId) async {
    if (_cache.containsKey(userId)) {
      print('[CACHE HIT] Returning data for $userId without network call');
      return _cache[userId]!;
    }
    final freshData = await _inner.fetchUserData(userId);
    _cache[userId] = freshData;
    return freshData;
  }
}

// 4. Decorator 2: Structured Telemetry / Logging
class LoggingUserRepository implements UserRepository {
  final UserRepository _inner;

  LoggingUserRepository(this._inner);

  @override
  Future<String> fetchUserData(String userId) async {
    final stopwatch = Stopwatch()..start();
    print('[AUDIT] Fetching user: $userId');
    try {
      final result = await _inner.fetchUserData(userId);
      stopwatch.stop();
      print('[AUDIT] Success in ${stopwatch.elapsedMilliseconds}ms');
      return result;
    } catch (e) {
      print('[AUDIT] Error fetching user $userId: $e');
      rethrow;
    }
  }
}
```

### Perakitan Komponen pada Titik Masuk (Composition Root)

```dart
void main() async {
  // Composing decorators like Russian nesting dolls
  final UserRepository repository = LoggingUserRepository(
    CachedUserRepository(
      RemoteUserRepository(),
    ),
  );

  // First call: Logs + Network fetch + Stores in Cache
  await repository.fetchUserData('user_101');

  // Second call: Logs + Cache hit (no network call)
  await repository.fetchUserData('user_101');
}
```

### Penjelasan

1. **Kepatuhan Single Responsibility Principle (SRP)**: `RemoteUserRepository` berfokus murni pada panggilan jaringan. `CachedUserRepository` berfokus pada manajemen memori cache. `LoggingUserRepository` berfokus murni pada telemetri.
2. **Kepatuhan Open-Closed Principle (OCP)**: Fitur caching dan logging ditambahkan tanpa mengubah satu baris pun kode di dalam `RemoteUserRepository`.
3. **Fleksibilitas Susunan (*Stackability*)**: Setiap decorator dapat ditambahkan, dilepas, atau diubah urutannya sesuai kebutuhan lingkungan (misalnya fitur logging hanya diaktifkan pada build *debug*).
