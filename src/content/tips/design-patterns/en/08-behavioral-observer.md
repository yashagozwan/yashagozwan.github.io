## 8. Observer Pattern

### Theory

The **Observer Pattern** is a behavioral design pattern that allows an object (the **Subject** or **Publisher**) to notify other objects (the **Observers** or **Subscribers**) about any events or state changes that happen to it, without coupling the publisher to the concrete subscriber types.

In Flutter and reactive Dart programming, the Observer pattern is the underlying foundation for:
- Dart `Stream` and `StreamController`
- Flutter `ValueNotifier` and `ChangeNotifier`
- State management solutions like **BLoC** (Business Logic Component) and **Riverpod**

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

### Practice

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

### Explanation

1. **Loose Coupling**: `AuthenticationStateNotifier` has zero direct knowledge of Analytics, Cache, or UI widgets. It simply broadcasts an event to any object implementing `AuthObserver`.
2. **Open for Extension**: You can attach 10 additional listeners (e.g., Crashlytics, Push Notifications, Badge updates) without altering a single line of authentication code.
3. **Memory Leak Caution**: Always unsubscribe observers when widgets or controllers are disposed to prevent memory retention of stale listeners.
