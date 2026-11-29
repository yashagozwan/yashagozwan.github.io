## 5. Decorator & Proxy Patterns

### Theory

Both **Decorator** and **Proxy** wrap an underlying object and share the exact same interface, but they serve distinct architectural purposes:

- **Decorator Pattern**: Dynamically attaches new responsibilities and behaviors to an object at runtime. It provides a flexible alternative to subclassing for extending functionality (preventing class explosion). Common use cases: caching, logging, compressing, and metric tracking.
- **Proxy Pattern**: Provides a surrogate or placeholder for another object to control access to it. Common use cases: lazy loading (virtual proxy), authentication/authorization guards (protection proxy), and remote communication.

### Practice

Here is a practical Dart example showing how a base `UserRepository` is decorated with transparent **Logging** and **In-Memory Caching** layers:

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

### Composition at the Composition Root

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

### Explanation

1. **Single Responsibility Principle (SRP)**: `RemoteUserRepository` focuses solely on network communication. `CachedUserRepository` focuses strictly on cache invalidation. `LoggingUserRepository` focuses purely on telemetry.
2. **Open-Closed Principle (OCP)**: You add caching and logging without touching a single line of `RemoteUserRepository`.
3. **Stackability**: Decorators can be added, removed, or re-ordered dynamically at startup based on build flavors (e.g., enable verbose logging only in debug builds).
