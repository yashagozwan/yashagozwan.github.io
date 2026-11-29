## 2. Core Concepts & Dependency Lifecycles

### Theory

Before configuring `injectable`, it is crucial to understand the three primary object lifecycles provided by dependency injection containers.

| Annotation | Lifecycle Name | Behavior | Ideal Use Cases |
| :--- | :--- | :--- | :--- |
| `@injectable` | **Factory** | A brand new instance is instantiated every time the dependency is requested. | State holders, BLoCs, Cubits, Use Cases, ViewModels that maintain temporary state. |
| `@lazySingleton` | **Lazy Singleton** | A single shared instance is created **on-demand** the very first time it is requested by any caller. | Repositories, Database DAOs, API clients, Auth services, Cache engines. |
| `@singleton` | **Eager Singleton** | A single shared instance is created **immediately** when `configureDependencies()` runs at application boot. | Background loggers, persistent socket listeners, analytics trackers. |
| `@preResolve` | **Asynchronous Singleton** | A singleton that requires an asynchronous `Future` to initialize before the app starts. | `SharedPreferences`, secure storage, local file system initialization. |

### Practice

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

### Explanation

Choosing the correct lifecycle prevents subtle memory leaks and concurrency bugs:
- **Use `@lazySingleton`** for stateless services or services that cache persistent data (such as repositories and API clients). Because they are lazy, they do not delay application startup time.
- **Use `@injectable` (Factory)** for state management classes (like BLoCs or ViewModels) to guarantee that navigating to a screen always provides a clean, independent state that is disposed when the screen closes.
- **Avoid overusing eager `@singleton`** unless initialization side-effects must occur immediately at boot time, as heavy initialization can slow down app launch time.
