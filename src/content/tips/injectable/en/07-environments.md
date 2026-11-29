## 7. Multi-Environment Support (Dev, Prod, Test)

### Theory

Enterprise applications typically run across multiple environments:
- **`dev`**: points to staging servers with mock logging and verbose analytics.
- **`prod`**: points to secure production APIs.
- **`test`**: uses in-memory fake repositories and mock network clients for fast automated testing.

`injectable` provides built-in environment filtering via the `@Environment` annotation, along with pre-defined shortcuts:
- `@dev` (equivalent to `@Environment('dev')`)
- `@prod` (equivalent to `@Environment('prod')`)
- `@test` (equivalent to `@Environment('test')`)

### Practice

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

Configuring the active environment:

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

// In main_dev.dart:
// await configureDependencies(environment: Environment.dev);

// In main_prod.dart:
// await configureDependencies(environment: Environment.prod);
```

---

### Explanation

When you pass `environment: Environment.dev` into `getIt.init()`:
1. `injectable` registers only the classes tagged with `@dev` or with no environment tag (shared dependencies).
2. It completely ignores `@prod` classes, preventing accidental live API calls during development or QA testing.
3. This is the **Open-Closed Principle (OCP)** in action: you add new environment adapters without altering existing business logic or use cases.
