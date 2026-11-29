## 8. Running Code Generation with `build_runner`

### Practice

Whenever you create a new class, add an annotation, or change constructor parameters, you must execute `build_runner` to regenerate `injection.config.dart`.

#### Option A: One-Time Build

Run this command in your project terminal:

```bash
dart run build_runner build --delete-conflicting-outputs
```

*(In older Flutter versions, `flutter pub run build_runner build --delete-conflicting-outputs`)*

#### Option B: Active File Watcher

While actively developing features, run the watcher to automatically regenerate files on every file save:

```bash
dart run build_runner watch --delete-conflicting-outputs
```

---

### Explanation of the Generated File (`injection.config.dart`)

`injectable` generates a helper class called `GetItHelper` (`gh`). Here is an excerpt of what the generated code looks like:

```dart
// GENERATED CODE - DO NOT MODIFY BY HAND
extension GetItInjectableX on _i1.GetIt {
  Future<_i1.GetIt> init({
    String? environment,
    _i2.EnvironmentFilter? environmentFilter,
  }) async {
    final gh = _i2.GetItHelper(this, environment, environmentFilter);
    final registerModule = _$RegisterModule();

    // 1. Asynchronous pre-resolved dependencies
    await gh.factoryAsync<_i3.SharedPreferences>(
      () => registerModule.sharedPreferences,
      preResolve: true,
    );

    // 2. Singletons & Modules
    gh.lazySingleton<_i4.Dio>(() => registerModule.dio);
    gh.lazySingleton<_i5.UserRepository>(() => _i6.SqlUserRepository());

    // 3. Injected factories with topological parameter wiring
    gh.factory<_i7.RegisterUserUseCase>(
      () => _i7.RegisterUserUseCase(gh<_i5.UserRepository>()),
    );

    return this;
  }
}
```

Notice that `injectable` ordered the dependencies in perfect sequence:
1. `SharedPreferences` is awaited first.
2. `UserRepository` is registered next.
3. `RegisterUserUseCase` is wired last, passing `gh<UserRepository>()` into its constructor.
Order errors and circular dependency bugs are eliminated at compile time!
