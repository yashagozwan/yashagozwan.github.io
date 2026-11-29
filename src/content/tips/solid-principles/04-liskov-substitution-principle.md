## 4. L — Liskov Substitution Principle (LSP)

> *“Implementasi pengganti harus tetap memenuhi perilaku yang dijanjikan oleh tipe dasarnya.”*

### Teori

LSP menyatakan bahwa sebuah **subtype** harus dapat digunakan sebagai pengganti **base type** pada bagian program yang menggunakan base type tersebut, tanpa menyebabkan program salah berperilaku atau menghasilkan efek samping yang tidak terduga (*substitutability*).

Yang diuji pada LSP **bukan sekadar** apakah sebuah class dapat mewarisi class lain secara sintaksis, atau apakah method-method-nya memiliki nama dan tipe parameter yang sama. Yang jauh lebih penting adalah **kesesuaian perilaku dan kontrak semantiknya**.

Dalam *Functional Design*, Robert C. Martin menekankan bahwa setiap implementasi turunan harus mematuhi seluruh ekspektasi fungsi pemanggil. Contoh `Employee` dalam buku menunjukkan bahwa implementasi pengganti yang mengembalikan nilai boolean di luar ekspektasi kontrak dapat menyebabkan fungsi kalkulasi penggajian bekerja keliru secara diam-diam [2, hlm. 138–142].

Buku tersebut juga membahas contoh klasik hubungan geometri antara **Persegi (*Square*)** dan **Persegi Panjang (*Rectangle*)**: di dunia nyata dan matematika, persegi adalah persegi panjang (*"a square is-a rectangle"*). Namun dalam perangkat lunak berorientasi objek, jika method `setWidth()` pada objek persegi secara otomatis ikut mengubah `height`, fungsi pemanggil yang mengasumsikan lebar dan tinggi dapat diubah secara independen akan rusak. Representasi software harus dinilai berdasarkan **perilaku yang dibutuhkan oleh program**, bukan semata-mata kemiripan bahasa di dunia nyata [2, hlm. 142–147].

```mermaid
flowchart TD
    Client["Caller: notifyUser(Notifier notifier, String message)"] --> Contract["abstract class Notifier<br/>• send(message): Future(void)"]
    
    Contract -.-> OK1["EmailNotifier<br/>(Delivers actual email: Fulfills Contract)"]
    Contract -.-> OK2["PushNotifier<br/>(Delivers push notice: Fulfills Contract)"]
    Contract -.-> Fail["DisabledNotifier<br/>(Throws UnsupportedError: Violates LSP!)"]

    classDef iface fill:#18181b,stroke:#27272a,stroke-width:2px,color:#fafafa;
    classDef valid fill:#f4f4f5,stroke:#16a34a,stroke-width:2px,color:#09090b;
    classDef invalid fill:#fef2f2,stroke:#dc2626,stroke-width:2px,color:#991b1b;

    class Contract iface;
    class OK1,OK2 valid;
    class Fail invalid;
```

---

### Praktik

Misalkan sistem memiliki kontrak untuk mengirimkan notifikasi. Setiap implementasi harus benar-benar mengirimkan pesan sesuai kontrak, dan tidak boleh diam-diam mengubah makna dasar operasi.

#### Kontrak dan Implementasi yang Sesuai (LSP Dipenuhi)

```dart
abstract class Notifier {
  Future<void> send(String message);
}

class EmailNotifier implements Notifier {
  @override
  Future<void> send(String message) async {
    print('Sending email: $message');
  }
}

class PushNotifier implements Notifier {
  @override
  Future<void> send(String message) async {
    print('Sending push notification: $message');
  }
}

Future<void> notifyUser(
  Notifier notifier,
  String message,
) async {
  await notifier.send(message);
}
```

`EmailNotifier` dan `PushNotifier` dapat saling menggantikan pada pemanggilan fungsi `notifyUser()` tanpa mengubah ekspektasi pemanggil, karena keduanya benar-benar menjalankan operasi pengiriman pesan secara asynchronous sesuai janji kontrak.

#### Implementasi yang Melanggar Kontrak (LSP Dilanggar)

```dart
class DisabledNotifier implements Notifier {
  @override
  Future<void> send(String message) async {
    throw UnsupportedError('Notification dispatch is disabled');
  }
}
```

Jika `DisabledNotifier` diberikan kepada fungsi yang mengandalkan kontrak pengiriman notifikasi, program akan mengalami *crash* mendadak. Secara teknis, `DisabledNotifier` memenuhi *signature method* tipe data Dart, namun **melanggar ekspektasi perilaku** dari kontrak `Notifier`.

---

### Penjelasan

LSP mengajarkan bahwa kesesuaian tipe data tidak cukup diukur hanya dari validasi *compiler*. Pengembang harus memahami apa yang dijanjikan oleh kontrak:
1. **Pre-conditions tidak boleh diperketat**: Subtype tidak boleh menuntut persyaratan input yang lebih ketat daripada tipe dasarnya.
2. **Post-conditions tidak boleh diperlemah**: Subtype tidak boleh menghasilkan nilai atau efek yang melanggar janji tipe dasarnya.
3. **Invariants harus dijaga**: Keadaan internal yang dijanjikan oleh base class harus tetap konsisten pada subtype.
4. Jangan membuat relasi warisan (*inheritance/subtyping*) hanya karena dua entitas memiliki relasi *"is-a"* secara tata bahasa dunia nyata.

Pada contoh ini, jika suatu skenario memang tidak ingin mengirim pesan, solusi yang tepat adalah tidak memaksakannya mengimplementasikan `Notifier`, atau membuat representasi kontrak yang secara eksplisit mencerminkan fitur yang dapat dinonaktifkan (*Null Object Pattern* yang tidak melempar eksepsi mengejutkan).

> **Pertanyaan Saat Code Review**  
> *“Apakah semua implementasi dari abstraksi ini benar-benar dapat menggantikan satu sama lain tanpa membuat fungsi pemanggil perlu mengecek tipe konkretnya menggunakan `is` atau `as`?”*

---
*Rujukan*: [1] *Clean Architecture*, Chapter 9, hlm. 109–116; [2] *Functional Design*, Chapter 12, hlm. 138–147.
