## 8. Observer Pattern

### Teori

**Observer Pattern** adalah pola desain perilaku yang memungkinkan suatu objek (disebut **Subject** atau **Publisher**) untuk memberitahukan objek-objek lain (disebut **Observer** atau **Subscriber**) tentang perubahan status atau peristiwa yang terjadi padanya, tanpa mengikat publisher ke tipe konkret pelanggan.

Dalam ekosistem Flutter dan pemrograman reaktif di Dart, pola Observer merupakan fondasi utama di balik:
- Dart `Stream` dan `StreamController`
- Flutter `ValueNotifier` dan `ChangeNotifier`
- Solusi manajemen state modern seperti **BLoC** (Business Logic Component) dan **Riverpod**

```mermaid
flowchart LR
    Publisher["<b>Subject / Publisher</b><br/>AuthStateNotifier"]
    
    subgraph Observers["<b>Subscribed Observers</b>"]
        direction TB
        Obs1["DashboardWidget"]
        Obs2["AnalyticsTracker"]
        Obs3["LocalStorageSync"]
    end

    Publisher -->|notify| Obs1
    Publisher -->|notify| Obs2
    Publisher -->|notify| Obs3
```

### Praktik

```dart
// 1. Observer Interface
abstract class AuthObserver {
  void onAuthStateChanged(String? userId, bool isAuthenticated);
}

// 2. Subject / Publisher
class AuthenticationStateNotifier {
  final List<AuthObserver> _observers = [];
  String? _currentUserId;

  void subscribe(AuthObserver observer) {
    _observers.add(observer);
  }

  void unsubscribe(AuthObserver observer) {
    _observers.remove(observer);
  }

  void logIn(String userId) {
    _currentUserId = userId;
    _notifyAll(true);
  }

  void logOut() {
    _currentUserId = null;
    _notifyAll(false);
  }

  void _notifyAll(bool isAuthenticated) {
    for (final observer in List.of(_observers)) {
      observer.onAuthStateChanged(_currentUserId, isAuthenticated);
    }
  }
}

// 3. Concrete Observer A: Analytics Tracker
class AnalyticsSessionObserver implements AuthObserver {
  @override
  void onAuthStateChanged(String? userId, bool isAuthenticated) {
    if (isAuthenticated) {
      print('[ANALYTICS] Started tracking session for user: $userId');
    } else {
      print('[ANALYTICS] Ended user session and flushed events');
    }
  }
}

// 4. Concrete Observer B: User Preferences Manager
class PreferencesCacheObserver implements AuthObserver {
  @override
  void onAuthStateChanged(String? userId, bool isAuthenticated) {
    if (!isAuthenticated) {
      print('[CACHE] Cleared in-memory preferences for logged-out user');
    }
  }
}
```

### Penjelasan

1. **Kopling yang Longgar (*Loose Coupling*)**: Class `AuthenticationStateNotifier` tidak memiliki dependensi terhadap modul Analytics, Cache, maupun Widget UI. Class ini hanya menyiarkan pembaruan status ke objek apa pun yang mematuhi kontrak `AuthObserver`.
2. **Keterbukaan untuk Ekstensi**: Anda dapat menambahkan modul pendengar baru (misalnya Crashlytics, sinkronisasi notifikasi push, pembaruan badge aplikasi) tanpa mengubah satu baris pun kode autentikasi.
3. **Pencegahan Kebocoran Memori**: Selalu hapus langganan (*unsubscribe*) saat objek widget atau controller dihapus untuk mencegah kebocoran memori (*memory leak*).
