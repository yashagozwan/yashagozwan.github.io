## 4. Registering Abstractions for Clean Architecture (DIP in Practice)

### Theory

According to the **Dependency Inversion Principle (DIP)** from SOLID:
> *High-level business policies must not depend directly on low-level implementation details. Both should depend on abstractions.*

In Clean Architecture, a Use Case in the domain layer must only depend on an abstract repository contract (e.g., `UserRepository`). The concrete implementation (e.g., `SqlUserRepository` or `FirebaseUserRepository`) lives in the data/infrastructure layer.

When using `injectable`, you can register a concrete class **as its abstract interface** using the `as:` parameter:
`@LazySingleton(as: UserRepository)`

### Practice

#### 1. Domain Layer: Pure Contract & Use Case

```dart
// lib/domain/repositories/user_repository.dart
abstract class UserRepository {
  Future<void> saveUser(String name, String email);
  Future<String?> getUserName();
}

// lib/domain/usecases/register_user_usecase.dart
import 'package:injectable/injectable.dart';
import '../repositories/user_repository.dart';

@injectable
class RegisterUserUseCase {
  final UserRepository _repository;

  // Constructor Injection: injectable automatically resolves UserRepository
  RegisterUserUseCase(this._repository);

  Future<void> execute(String name, String email) async {
    if (name.isEmpty || email.isEmpty) {
      throw ArgumentError('Name and email cannot be empty');
    }
    await _repository.saveUser(name, email);
  }
}
```

#### 2. Data Layer: Concrete Implementation

```dart
// lib/data/repositories/sql_user_repository.dart
import 'package:injectable/injectable.dart';
import '../../domain/repositories/user_repository.dart';

// Register this implementation as the UserRepository abstraction!
@LazySingleton(as: UserRepository)
class SqlUserRepository implements UserRepository {
  @override
  Future<void> saveUser(String name, String email) async {
    print('Saving user $name ($email) into local SQLite database...');
  }

  @override
  Future<String?> getUserName() async {
    return 'Yasha Gozwan Shuhada';
  }
}
```

---

### Explanation

When `build_runner` executes:
1. It inspects `SqlUserRepository` and detects `@LazySingleton(as: UserRepository)`.
2. It registers `SqlUserRepository` in `get_it` under the `UserRepository` interface type:
   `gh.lazySingleton<UserRepository>(() => SqlUserRepository())`.
3. When `RegisterUserUseCase` requires a `UserRepository`, `injectable` automatically passes the registered `SqlUserRepository` into its constructor.
4. If you ever need to replace SQLite with a remote REST API or Firebase, you simply change the `@LazySingleton(as: UserRepository)` annotation to your new repository class. **The Use Case and Domain layer remain 100% untouched.**
