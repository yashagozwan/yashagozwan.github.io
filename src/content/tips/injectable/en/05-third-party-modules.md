## 5. Handling Third-Party Libraries with `@module`

### Theory

You will frequently need to inject dependencies from third-party packages that you do not own and cannot annotate directly—such as `Dio`, `http.Client`, `FirebaseAuth`, or `SharedPreferences`.

To register third-party classes into your dependency tree, `injectable` provides the `@module` annotation. An `@module` is an abstract class with getters or methods annotated with lifecycle tags like `@lazySingleton` or `@preResolve`.

### Practice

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

Now, any class in your application that requires `Dio` simply requests it through constructor injection:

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

### Explanation

The `@module` construct acts as an **Object Factory**:
- You can execute custom setup code (such as attaching interceptors, setting default timeouts, or configuring logging) inside the getter or method.
- The return type determines the registration type inside `get_it`.
- You can define parameters in your module methods, and `injectable` will automatically resolve those parameters from the container before calling the method.
