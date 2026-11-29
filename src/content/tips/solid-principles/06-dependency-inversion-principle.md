## 6. D — Dependency Inversion Principle (DIP)

> *“Kebijakan inti tidak seharusnya bergantung langsung pada detail teknis.”*

### Teori

DIP menyatakan dua aturan fundamental dalam penyusunan arsitektur:
1. **Modul tingkat tinggi (*high-level modules*)** yang memuat kebijakan bisnis atau aturan inti tidak boleh bergantung langsung pada **modul tingkat rendah (*low-level modules*)** yang memuat detail implementasi teknis. Keduanya harus bergantung pada **abstraksi**.
2. **Abstraksi tidak boleh bergantung pada detail**. Sebaliknya, detail implementasi harus menyesuaikan dan tunduk pada abstraksi.

Contoh detail tingkat rendah meliputi: sistem database (PostgreSQL, SQLite, MongoDB), HTTP client (Dio, HttpClient), *file system*, atau library pihak ketiga. Sedangkan modul tingkat tinggi adalah *Use Cases* atau aturan bisnis domain yang mengatur alur logika aplikasi.

Jika sebuah Use Case langsung membuat dan mengimpor class database konkret, maka aturan bisnis inti terkunci (*locked-in*) pada teknologi database tersebut. 

Dalam *Functional Design*, Robert C. Martin merumuskan cara pandang DIP: **arahkan dependensi source code selalu mengarah kepada abstraksi**. Dengan membalikkan arah dependensi (*inversion of dependency*), antarmuka pengguna (UI), database, dan framework eksternal berubah status menjadi sekadar **plug-in** yang dapat diganti atau diuji secara terisolasi tanpa pernah mengubah aturan bisnis inti [2, hlm. 152–155].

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

### Praktik

Misalkan aplikasi memiliki use case untuk mendaftarkan akun pengguna baru ke dalam sistem.

#### Contoh yang Terikat pada Detail Konkret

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

Pada kode di atas, `RegisterUserUseCase` secara langsung membuat instansiasi `SqlUserRepository()`. Akibatnya, Use Case tersebut terikat erat pada database SQL. Kita tidak bisa menjalankan *unit test* di memori tanpa database SQL sungguhan, dan kita tidak bisa mengganti penyimpanan ke REST API atau Firebase tanpa membongkar Use Case.

#### Desain yang Bergantung pada Abstraksi

```dart
abstract class UserRepository {
  Future<void> save(String name);
}

class SqlUserRepository implements UserRepository {
  @override
  Future<void> save(String name) async {
    print('Menyimpan $name ke SQL database');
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

Contoh pemakaian dan injeksi dependensi:

```dart
void main() async {
  // Komposisi dependensi dilakukan di tingkat perakitan aplikasi
  final UserRepository repository = SqlUserRepository();
  final registerUser = RegisterUserUseCase(repository);

  await registerUser.execute('Yasha');
}
```

---

### Penjelasan

Pada desain kedua:
1. `RegisterUserUseCase` kini hanya bergantung pada kontrak `UserRepository`. Ia tidak mengetahui dan tidak peduli apakah data disimpan ke SQLite, Postgres, Memory Fake, atau cloud remote.
2. Implementasi konkret `SqlUserRepository` diberikan dari luar melalui *constructor injection*.
3. Pada saat pengujian unit (*testing*), developer dapat dengan mudah membuat `FakeUserRepository` tanpa membutuhkan koneksi database fisik.

> **Perbedaan Krusial: DIP vs Dependency Injection (DI)**  
> **DIP adalah prinsip arsitektural** mengenai arah dependensi source code (mengarah ke abstraksi, bukan detail).  
> Sedangkan **Dependency Injection (DI)** adalah **teknik atau mekanisme** untuk menyuplai instansiasi objek dari luar (misalnya via konstruktor atau Service Locator). Menggunakan dependency injection saja belum tentu memenuhi DIP jika Use Case tetap menerima tipe data konkret.

> **Pertanyaan Saat Code Review**  
> *“Apakah aturan bisnis inti mengimpor, menginstansiasi, atau mengetahui detail database, jaringan HTTP, library framework, atau layanan eksternal secara langsung? Dapatkah detail tersebut dibuat bergantung pada kontrak abstraksi yang ditentukan oleh kebutuhan use case?”*

---
*Rujukan*: [1] *Clean Architecture*, Chapter 11, hlm. 127–136; [2] *Functional Design*, Chapter 12, hlm. 152–179 (khususnya studi kasus komprehensif Video Store).
