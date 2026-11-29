## 7. Dukungan Multi-Environment (Dev, Prod, Test)

### Teori

Aplikasi skala besar umumnya berjalan di beberapa lingkungan (*environment*):
- **`dev`**: terhubung ke server *staging* dengan simulasi pembayaran dan *logging* mendalam.
- **`prod`**: terhubung ke API *production* langsung yang aman.
- **`test`**: menggunakan repositori tiruan (*in-memory fake/mock*) untuk pengujian otomatis yang cepat.

`injectable` menyediakan mekanisme pemisahan lingkungan bawaan menggunakan anotasi `@Environment` serta jalan pintas praktis:
- `@dev` (setara dengan `@Environment('dev')`)
- `@prod` (setara dengan `@Environment('prod')`)
- `@test` (setara dengan `@Environment('test')`)

### Praktik

```dart
// lib/domain/repositories/payment_gateway.dart
abstract class PaymentGateway {
  Future<bool> processPayment(double amount);
}

// Development / Testing Mock: Always succeeds without charging credit cards
@dev
@LazySingleton(as: PaymentGateway)
class SandboxPaymentGateway implements PaymentGateway {
  @override
  Future<bool> processPayment(double amount) async {
    print('Processing SANDBOX payment of \$$amount: SUCCESS');
    return true;
  }
}

// Production Implementation: Connects to live Stripe / PayPal
@prod
@LazySingleton(as: PaymentGateway)
class StripePaymentGateway implements PaymentGateway {
  @override
  Future<bool> processPayment(double amount) async {
    print('Processing LIVE STRIPE payment of \$$amount: CHARGED');
    // Actual Stripe SDK API call
    return true;
  }
}
```

Mengonfigurasi lingkungan aktif:

```dart
// lib/injection.dart
import 'package:get_it/get_it.dart';
import 'package:injectable/injectable.dart';
import 'injection.config.dart';

final GetIt getIt = GetIt.instance;

@InjectableInit()
Future<void> configureDependencies({String? environment}) async {
  await getIt.init(environment: environment);
}

// Di file main_dev.dart:
// await configureDependencies(environment: Environment.dev);

// Di file main_prod.dart:
// await configureDependencies(environment: Environment.prod);
```

---

### Penjelasan

Ketika Anda memasukkan `environment: Environment.dev` ke dalam `getIt.init()`:
1. `injectable` hanya akan meregistrasikan class yang ditandai dengan `@dev` atau class tanpa anotasi lingkungan (dependensi bersama).
2. Class bertanda `@prod` akan diabaikan sepenuhnya, sehingga risiko transaksi riil terpanggil saat pengembangan atau pengujian otomatis dapat dicegah 100%.
3. Ini adalah penerapan nyata **Open-Closed Principle (OCP)**: Anda dapat menambah implementasi untuk lingkungan baru tanpa mengubah alur logika bisnis atau use case yang sudah berjalan.
