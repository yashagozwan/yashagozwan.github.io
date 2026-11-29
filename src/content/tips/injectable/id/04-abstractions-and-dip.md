## 4. Mendaftarkan Abstraksi untuk Clean Architecture (Penerapan DIP)

### Teori

Berdasarkan **Dependency Inversion Principle (DIP)** dari prinsip SOLID:
> *Kebijakan tingkat tinggi tidak boleh bergantung langsung pada detail implementasi tingkat rendah; keduanya harus bergantung pada abstraksi.*

Dalam Clean Architecture, Use Case pada lapisan Domain hanya boleh mengetahui kontrak abstrak repository (misalnya `UserRepository`). Implementasi database konkret (seperti `SqlUserRepository` atau `FirebaseUserRepository`) berada pada lapisan Data.

Dengan `injectable`, kita dapat mendaftarkan class konkret **sebagai interface abstraksinya** menggunakan parameter `as:`:
`@LazySingleton(as: UserRepository)`

### Praktik

#### 1. Lapisan Domain: Kontrak Murni & Use Case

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

#### 2. Lapisan Data: Implementasi Konkret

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

### Penjelasan

Saat `build_runner` dijalankan:
1. Generator memindai `SqlUserRepository` dan mendeteksi `@LazySingleton(as: UserRepository)`.
2. Generator meregistrasikan `SqlUserRepository` di dalam container `get_it` di bawah tipe abstraksi `UserRepository`:
   `gh.lazySingleton<UserRepository>(() => SqlUserRepository())`.
3. Ketika `RegisterUserUseCase` membutuhkan parameter `UserRepository`, `injectable` secara otomatis menyalurkan instans `SqlUserRepository` ke dalam *constructor*.
4. Jika di masa depan Anda mengganti database SQLite ke Firebase, Anda cukup memindahkan anotasi `@LazySingleton(as: UserRepository)` ke class repository baru. **Lapisan Use Case dan Domain tidak perlu diubah sama sekali.**
