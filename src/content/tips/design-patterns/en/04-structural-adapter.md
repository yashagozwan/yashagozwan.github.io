## 4. Adapter Pattern

### Theory

The **Adapter Pattern** is a structural pattern that allows objects with incompatible interfaces to collaborate.

In real-world mobile development, you rarely build everything from scratch. You integrate third-party payment gateways (Stripe, Midtrans), analytics SDKs (Firebase Analytics, Mixpanel), or legacy database engines. 

If your core domain logic calls third-party SDK classes directly, your application becomes tightly coupled to external vendor code. When the vendor updates their SDK with breaking changes, your entire codebase breaks.

The Adapter acts as a **translator**: it implements your domain interface while wrapping the foreign vendor class under the hood.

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

### Practice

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

### Explanation

1. **Vendor Independence**: If tomorrow your company switches from Stripe to Adyen or PayPal, your domain layer (`CheckoutUseCase`) remains 100% untouched. You only write a new `PayPalPaymentAdapter`.
2. **Architectural Boundary**: Adapter is the cornerstone of Clean Architecture's **Interface Adapters** ring. It preserves domain purity.
3. **Testing Ease**: In unit tests, you test the use case by passing a mock `PaymentGateway` without ever importing or initializing the vendor's native SDK.
