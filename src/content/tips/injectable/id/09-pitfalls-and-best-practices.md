## 9. Jebakan Umum & Praktik Terbaik (Best Practices)

### Jebakan Service Locator Anti-Pattern vs. Dependency Injection Murni

Salah satu kesalahan paling lazim pada proyek Flutter yang menggunakan `get_it` dan `injectable` adalah memperlakukan container sebagai *Service Locator* global di dalam class aturan bisnis:

#### Anti-Pattern: Akses Container Langsung di Dalam Use Case

```dart
// BAD: Hides dependencies, impossible to mock cleanly in unit tests
@injectable
class BadCheckoutUseCase {
  Future<void> execute() async {
    // Hidden dependency! The class secretly depends on global GetIt!
    final payment = getIt<PaymentGateway>();
    await payment.processPayment(100.0);
  }
}
```

#### Praktik Terbaik: Constructor Injection Murni

```dart
// GOOD: Explicit dependencies, 100% testable in pure Dart unit tests
@injectable
class GoodCheckoutUseCase {
  final PaymentGateway _payment;

  GoodCheckoutUseCase(this._payment);

  Future<void> execute() async {
    await _payment.processPayment(100.0);
  }
}
```

### Checklist Praktik Terbaik

1. **Batasi pemanggilan `getIt<T>()` hanya pada Composition Root**:
   Hanya panggil `getIt<T>()` pada batas terluar arsitektur (misalnya pada inisialisasi rute UI, `main.dart`, atau saat memasok BLoC ke dalam widget `BlocProvider(create: (_) => getIt<UserBloc>())`). Jangan pernah memanggil `getIt` di dalam *use case* atau *repository*.
2. **Selalu suntikkan abstraksi, bukan class konkret**:
   Pada parameter *constructor*, selalu deklarasikan `final UserRepository repo` daripada `final SqlUserRepository repo`.
3. **Unit Test Tidak Memerlukan `build_runner`**:
   Karena class Anda menggunakan *constructor injection* murni, pada pengujian unit (*unit testing*) Anda **tidak memerlukan** `get_it` atau `injectable` sama sekali! Anda cukup memasukkan instans *mock* langsung ke dalam *constructor*:
   `final usecase = GoodCheckoutUseCase(MockPaymentGateway());`
4. **Gunakan `@disposeMethod` untuk Pembersihan**:
   Jika suatu singleton mengelola *stream* atau koneksi database lokal, beri tanda pada metode pembersihan dengan `@disposeMethod` agar `getIt.reset()` dapat menutup koneksi dengan aman.
