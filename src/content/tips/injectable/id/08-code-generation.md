## 8. Menjalankan Code Generation dengan `build_runner`

### Praktik

Setiap kali Anda membuat class baru, menambahkan anotasi, atau mengubah parameter *constructor*, Anda perlu menjalankan `build_runner` untuk memperbarui file `injection.config.dart`.

#### Opsi A: Sekali Eksekusi (One-Time Build)

Jalankan perintah ini pada terminal proyek Anda:

```bash
dart run build_runner build --delete-conflicting-outputs
```

*(Pada versi Flutter lama, gunakan `flutter pub run build_runner build --delete-conflicting-outputs`)*

#### Opsi B: Mode Pemantau Aktif (File Watcher)

Saat aktif mengembangkan fitur, jalankan *watcher* agar generator secara otomatis memperbarui kode setiap kali file disimpan:

```bash
dart run build_runner watch --delete-conflicting-outputs
```

---

### Penjelasan File yang Dihasilkan (`injection.config.dart`)

`injectable` menghasilkan class pembantu bernama `GetItHelper` (`gh`). Berikut adalah cuplikan kode yang dibuat oleh generator:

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

Perhatikan bahwa `injectable` menyusun dependensi dalam urutan yang sempurna:
1. `SharedPreferences` ditunggu terlebih dahulu.
2. `UserRepository` didaftarkan berikutnya.
3. `RegisterUserUseCase` didaftarkan terakhir dengan menyuntikkan `gh<UserRepository>()` ke dalam *constructor*.
Kesalahan urutan registrasi dan masalah dependensi sirkular tereliminasi sejak fase kompilasi!
