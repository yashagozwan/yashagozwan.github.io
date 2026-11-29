## 4. Adapter Pattern

### Teori

**Adapter Pattern** adalah pola desain struktural yang memungkinkan objek-objek dengan antarmuka (*interface*) yang tidak kompatibel untuk dapat bekerja sama secara harmonis.

Dalam pengembangan aplikasi nyata, Anda jarang membangun seluruh sistem dari nol. Anda sering kali harus mengintegrasikan SDK pembayaran pihak ketiga (Stripe, Midtrans), SDK analitik (Firebase Analytics, Mixpanel), atau basis data *legacy*.

Jika logika domain inti memanggil class SDK eksternal secara langsung, kode aplikasi Anda akan terkunci pada pihak ketiga tersebut. Ketika vendor memperbarui SDK dengan *breaking changes*, seluruh kode domain Anda berisiko rusak.

Adapter bertindak sebagai **penerjemah (*translator*)**: ia mengimplementasikan antarmuka domain yang Anda inginkan sembari membungkus class vendor eksternal di baliknya.

```mermaid
flowchart LR
    Client["<b>CheckoutUseCase</b><br/>(Domain Layer)"]
    Gateway["<b>PaymentGateway</b><br/><i>abstract interface</i>"]
    Adapter["<b>StripePaymentAdapter</b><br/><i>implements PaymentGateway</i>"]
    VendorSdk["<b>StripeSdkV3</b><br/>(External Vendor Library)"]

    Client -->|Calls| Gateway
    Gateway -.->|Implemented by| Adapter
    Adapter -->|Translates to| VendorSdk
```

### Praktik

```dart
// 1. Domain Target Interface (What your application needs)
abstract class PaymentGateway {
  Future<bool> processPayment({
    required String orderId,
    required double amountInUsd,
  });
}

// 2. Incompatible Third-Party Vendor SDK (What the vendor provides)
class ThirdPartyStripeSdk {
  void initSession(String apiKey) {}

  Map<String, dynamic> executeCharge({
    required int amountInCents,
    required String referenceNumber,
  }) {
    print('Executing Stripe raw charge: $amountInCents cents for $referenceNumber');
    return {'status': 200, 'transaction_id': 'ch_9921_stripe'};
  }
}

// 3. Adapter: Wraps Vendor SDK and implements Domain Target Interface
class StripePaymentAdapter implements PaymentGateway {
  final ThirdPartyStripeSdk _stripeSdk;

  StripePaymentAdapter(this._stripeSdk);

  @override
  Future<bool> processPayment({
    required String orderId,
    required double amountInUsd,
  }) async {
    // Translates domain currency (USD double) to vendor unit (cents int)
    final amountInCents = (amountInUsd * 100).toInt();

    final result = _stripeSdk.executeCharge(
      amountInCents: amountInCents,
      referenceNumber: orderId,
    );

    return result['status'] == 200;
  }
}
```

### Penjelasan

1. **Kemandirian dari Vendor Eksternal**: Jika di masa mendatang perusahaan beralih dari Stripe ke PayPal atau Midtrans, lapisan domain (`CheckoutUseCase`) tidak perlu diubah sama sekali. Anda cukup menulis class `PayPalPaymentAdapter` baru.
2. **Batas Arsitektur Bersih**: Adapter adalah fondasi lingkaran **Interface Adapters** dalam Clean Architecture untuk menjaga kemurnian lapisan bisnis.
3. **Kemudahan Pengujian**: Pada pengujian unit, use case dapat diuji dengan menyuntikkan *mock* `PaymentGateway` tanpa perlu mengimpor atau menginisialisasi SDK native dari vendor.
