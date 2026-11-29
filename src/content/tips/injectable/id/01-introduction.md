## 1. Pengantar: Apa Itu Injectable & Mengapa Kita Membutuhkannya?

### Teori

Dalam rekayasa perangkat lunak modern, terutama saat menerapkan **Clean Architecture** dan **Dependency Inversion Principle (DIP)**, modul tingkat tinggi (seperti Use Cases dan BLoC/Cubit) harus bergantung pada abstraksi (*interface*), bukan pada detail implementasi konkret teknis.

Dalam ekosistem Dart dan Flutter, alat yang paling populer dan teruji untuk mengelola dependensi adalah [`get_it`](https://pub.dev/packages/get_it). `get_it` adalah **Service Locator** berkinerja tinggi yang memungkinkan kita mendaftarkan dan mengambil dependensi dari mana saja tanpa perlu bergantung pada *context widget tree*.

Namun, seiring aplikasi berkembang menjadi skala produksi enterprise (memiliki puluhan *repository*, *use case*, *data source*, *client API*, dan *analytics*), mengonfigurasi `get_it` secara manual memunculkan masalah besar:
1. **Boilerplate Manual Berulang**: Developer harus menulis puluhan baris registrasi manual: `getIt.registerLazySingleton<UserRepository>(() => UserRepositoryImpl(getIt<ApiClient>(), getIt<LocalDatabase>()))`.
2. **Jebakan Urutan Registrasi (*Registration Order Pitfalls*)**: Jika class `A` membutuhkan class `B`, tetapi secara tidak sengaja class `A` didaftarkan sebelum class `B`, aplikasi akan mengalami *crash* saat dijalankan (*runtime error*) karena dependensi belum terdaftar.
3. **Pembaruan Parameter Manual**: Setiap kali Anda menambahkan parameter baru pada *constructor* suatu *repository* atau *use case*, Anda terpaksa memperbarui baris registrasi `get_it` terkait di seluruh proyek.

### Solusi: `injectable`

[`injectable`](https://github.com/Milad-Akarie/injectable) adalah pustaka *code generator* berbasis anotasi yang dikembangkan oleh **Milad Akarie** dan berjalan di atas `get_it`.

Alih-alih menulis registrasi manual yang rentan salah, Anda cukup menandai class Dart Anda dengan anotasi deklaratif seperti `@injectable` atau `@lazySingleton`. Saat proses *build* dijalankan, [`build_runner`](https://pub.dev/packages/build_runner) akan memindai proyek dan secara otomatis menghasilkan fungsi inisialisasi yang terurut secara topologis dan terverifikasi pada saat kompilasi (`injection.config.dart`).

```mermaid
flowchart LR
    A["<b>1. Declarative Annotations</b><br/>@lazySingleton<br/>@injectable"]
    B["<b>2. build_runner</b><br/>injectable_generator<br/><i>Topological Sort</i>"]
    C["<b>3. injection.config.dart</b><br/>Generated wiring code<br/><i>Compile-time verified</i>"]

    A -->|Analyzes AST| B
    B -->|Generates Container| C
```

> **Gagasan Arsitektur Utama**
> `injectable` tidak menggantikan `get_it`, melainkan mengotomatiskan `get_it`. Anda memperoleh seluruh kecepatan pencarian instans `get_it` dengan nol *overhead* penulisan manual dan jaminan urutan dependensi yang bebas *crash*.
