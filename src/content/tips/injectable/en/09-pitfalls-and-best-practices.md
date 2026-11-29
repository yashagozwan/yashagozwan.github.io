## 9. Common Pitfalls & Best Practices

### The Service Locator Anti-Pattern vs. True Dependency Injection

One of the most frequent mistakes in Flutter apps using `get_it` and `injectable` is treating the container as a global service locator inside business classes:

#### Anti-Pattern: Direct Container Access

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

#### Best Practice: Strict Constructor Injection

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

### Best Practice Checklist

1. **Reserve `getIt<T>()` strictly for Composition Roots**:
   Only call `getIt<T>()` at the outermost edge of your architecture (e.g., in UI routes, `main.dart`, or when providing a BLoC to a Flutter `BlocProvider(create: (_) => getIt<UserBloc>())`). Never call `getIt` inside repositories, use cases, or business services.
2. **Always inject abstractions, not concretions**:
   In constructor parameters, always declare `final UserRepository repo` rather than `final SqlUserRepository repo`.
3. **Unit Tests need NO `build_runner`**:
   Because your classes use pure constructor injection, in your unit tests you do **not** need `get_it` or `injectable` at all! Simply pass your mock directly:
   `final usecase = GoodCheckoutUseCase(MockPaymentGateway());`
4. **Use `@disposeMethod` for Cleanup**:
   If a singleton manages streams or database connections, annotate a cleanup method with `@disposeMethod` to let `getIt.reset()` close connections cleanly.
