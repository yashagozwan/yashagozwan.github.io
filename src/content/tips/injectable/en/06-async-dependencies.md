## 6. Asynchronous Dependencies & `@preResolve`

### Theory

Certain essential dependencies cannot be constructed synchronously. The most common example in Flutter is `SharedPreferences`:
`final prefs = await SharedPreferences.getInstance();`

If you register an asynchronous dependency manually, calling `getIt<SharedPreferences>()` synchronously will fail unless you wait for it to complete.

`injectable` solves this elegantly with the `@preResolve` annotation. When a dependency or module getter is marked with `@preResolve`, `injectable` awaits the `Future` inside `init()` **before the rest of the application dependencies are registered**.

### Practice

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

Consuming `SharedPreferences` synchronously:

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

### Explanation

1. `@preResolve` transforms `getIt.init()` into an asynchronous function returning a `Future<GetIt>`.
2. In `main.dart`, `await configureDependencies()` ensures that `SharedPreferences` is 100% loaded and ready in memory before any Flutter widgets render.
3. Consuming repositories and data sources can receive `SharedPreferences` synchronously in their constructors without messy `await` calls inside constructors.
