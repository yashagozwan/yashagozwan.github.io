## 2. Factory Method & Abstract Factory Patterns

### Teori

Dalam Pemrograman Berorientasi Objek, inisialisasi langsung menggunakan pemanggilan *constructor* konkret mengikat kode pemanggil (*client*) secara kaku pada implementasi teknis tertentu. Hal ini melanggar **Open-Closed Principle (OCP)** dan **Dependency Inversion Principle (DIP)**: setiap kali varian class baru ditambahkan, seluruh pemanggil yang membuat objek tersebut terpaksa diubah.

- **Factory Method**: Mendefinisikan antarmuka (*interface*) untuk membuat objek, namun menyerahkan keputusan pembuatan class konkret kepada subclass. Pola ini menunda inisialisasi dari pemanggil ke *creator method* khusus.
- **Abstract Factory**: Menyediakan antarmuka untuk menciptakan sekumpulan keluarga objek yang saling terkait atau saling bergantung tanpa menentukan class konkretnya secara langsung (contoh: membuat komponen UI keluarga Material dan Cupertino).

### Praktik

Berikut adalah implementasi dalam bahasa Dart yang mendemonstrasikan bagaimana `NotificationFactory` memungkinkan penambahan saluran notifikasi baru tanpa mengubah kode *dispatcher* bisnis inti:

```dart
// 1. Common Product Abstraction
abstract class NotificationService {
  Future<void> send(String recipient, String message);
}

// 2. Concrete Product Implementations
class EmailNotificationService implements NotificationService {
  @override
  Future<void> send(String recipient, String message) async {
    print('Sending Email to $recipient: $message');
  }
}

class PushNotificationService implements NotificationService {
  @override
  Future<void> send(String recipient, String message) async {
    print('Dispatching FCM Push to device $recipient: $message');
  }
}

class SmsNotificationService implements NotificationService {
  @override
  Future<void> send(String recipient, String message) async {
    print('Sending SMS via Twilio to $recipient: $message');
  }
}

// 3. Creator / Factory Abstraction
abstract class NotificationDialogFactory {
  NotificationService createService();

  Future<void> notifyUser(String recipient, String message) async {
    final service = createService();
    await service.send(recipient, message);
  }
}

// 4. Concrete Creators
class EmailAlertFactory extends NotificationDialogFactory {
  @override
  NotificationService createService() => EmailNotificationService();
}

class PushAlertFactory extends NotificationDialogFactory {
  @override
  NotificationService createService() => PushNotificationService();
}
```

### Penjelasan

1. **Pemisahan Pembuatan dari Penggunaan**: Fungsi pemanggil `notifyUser()` hanya berinteraksi dengan kontrak `NotificationService`. Fungsi tersebut tidak perlu mengetahui apakah pesan dikirim via SMTP, Firebase Cloud Messaging, atau gateway SMS.
2. **Kepatuhan OCP**: Saat tim bisnis meminta integrasi saluran WhatsApp, developer cukup menulis `WhatsAppNotificationService` dan `WhatsAppAlertFactory` baru. Tidak ada satu pun baris kode lama yang perlu dimodifikasi.
3. **Kaitan dengan `injectable`**: Dalam aplikasi Flutter modern, pustaka `injectable` mengotomatisasi konsep ini: melalui anotasi `@injectable` dan binding abstraksi (`@LazySingleton(as: NotificationService)`), generator kode otomatis menyusun fungsi pabrik (*factory method*) di balik layar.
