## 6. Dependency Inversion Principle (DIP)

> *“High-level policies should not depend on low-level details. Both should depend on abstractions.”*

### Theory

DIP states that high-level modules containing core business policies should not depend directly on low-level modules containing implementation details. Both must depend on abstractions. Implementation details then adapt themselves to those abstractions.

Low-level details include databases (SQL, MongoDB), HTTP network clients, file systems, or third-party SDKs. High-level policies are domain use cases determining what the application actually does. When a use case directly instantiates a specific database driver, the business rule becomes rigidly bound to that technical detail.

In *Functional Design*, Martin summarizes a key perspective on DIP: **direct source code dependencies toward abstractions whenever possible**. Dependency inversion allows user interfaces (UI) and databases to become plug-ins that can be swapped or unit-tested in complete isolation without ever altering core domain policies [2, pp. 152–155].

```mermaid
flowchart TD
    subgraph DirectDep["Direct Dependency (Tight Coupling / No DIP)"]
        direction LR
        UC1["RegisterUserUseCase<br/>(High-Level Policy)"] -->|Direct Dependency| SQL1["SqlUserRepository<br/>(Low-Level Detail)"]
    end

    subgraph InvertedDep["Dependency Inversion (DIP / Clean Architecture)"]
        direction LR
        UC2["RegisterUserUseCase<br/>(High-Level Policy)"] -->|Calls Abstraction| RepoAbs["abstract class UserRepository<br/>(Domain Abstraction)"]
        SQL2["SqlUserRepository<br/>(Implementation Detail)"] -.->|Implements Contract| RepoAbs
    end
```

---

### Practice

Suppose an application contains a use case for registering new users.

#### Problematic Code: Bound to Concrete Details

```dart
class SqlUserRepository {
  Future<void> save(String name) async {
    print('Persisting $name to SQL database');
  }
}

class RegisterUserUseCase {
  final SqlUserRepository repository = SqlUserRepository();

  Future<void> execute(String name) async {
    await repository.save(name);
  }
}
```

`RegisterUserUseCase` directly constructs `SqlUserRepository`. As a result, the use case is rigidly coupled to SQL and cannot easily be tested with a fast in-memory mock.

#### Clean Design: Depending on Abstractions with Inversion

```dart
abstract class UserRepository {
  Future<void> save(String name);
}

class SqlUserRepository implements UserRepository {
  @override
  Future<void> save(String name) async {
    print('Persisting $name to SQL database');
  }
}

class RegisterUserUseCase {
  final UserRepository repository;

  RegisterUserUseCase(this.repository);

  Future<void> execute(String name) async {
    await repository.save(name);
  }
}
```

Providing dependencies from the outside during composition:

```dart
final repository = SqlUserRepository();
final registerUser = RegisterUserUseCase(repository);

await registerUser.execute('Yasha');
```

---

### Explanation

`RegisterUserUseCase` now only knows the `UserRepository` domain contract. It does not know or care whether data is stored in SQL, local JSON files, or a remote cloud service. The concrete implementation is chosen and supplied at composition time.

- The use case holds core application policy and depends solely on contracts.
- The concrete repository fulfills the contract required by the use case.
- Dependency Injection (DI) is a common mechanism to supply implementations from outside; DI itself is a technique, whereas DIP is the underlying architectural principle governing dependency direction.

> **Code Review Question**
> *Does core business logic directly import or instantiate database drivers, network clients, UI widgets, or external third-party SDKs? Can those details instead depend on domain abstractions?*

*References*: [2] *Functional Design*, pp. 152–155 and Video Store case study, pp. 165–179; [1] *Clean Architecture*, Chapter 11.
