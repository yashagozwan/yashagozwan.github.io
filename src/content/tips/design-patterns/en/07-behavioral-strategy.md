## 7. Strategy Pattern

### Theory

The **Strategy Pattern** is a behavioral design pattern that lets you define a family of algorithms, put each of them into a separate class, and make their objects interchangeable at runtime.

The Strategy pattern directly implements the **Open-Closed Principle (OCP)** and the **Dependency Inversion Principle (DIP)**. Instead of having a single monolithic class containing an ever-growing `switch` or `if-else` statement to handle varying behaviors, each algorithm is extracted into its own class implementing a shared Strategy interface.

### Practice

Here is an architectural example of an e-commerce checkout engine with interchangeable **Tax Calculation** and **Discount Strategies**:

```dart
// 1. Strategy Interface
abstract class DiscountStrategy {
  double applyDiscount(double originalAmount);
}

// 2. Concrete Strategy A: No Discount
class RegularDiscountStrategy implements DiscountStrategy {
  @override
  double applyDiscount(double originalAmount) => originalAmount;
}

// 3. Concrete Strategy B: Percentage VIP Discount
class VipMemberDiscountStrategy implements DiscountStrategy {
  final double percentage; // e.g., 0.20 for 20%
  VipMemberDiscountStrategy(this.percentage);

  @override
  double applyDiscount(double originalAmount) {
    return originalAmount * (1.0 - percentage);
  }
}

// 4. Concrete Strategy C: Black Friday Threshold Discount
class TieredThresholdDiscountStrategy implements DiscountStrategy {
  @override
  double applyDiscount(double originalAmount) {
    if (originalAmount > 500) {
      return originalAmount - 100; // Flat $100 off orders over $500
    }
    return originalAmount * 0.95;
  }
}

// 5. Context Class: Uses Strategy through Abstraction
class OrderCheckoutProcessor {
  DiscountStrategy _strategy;

  OrderCheckoutProcessor(this._strategy);

  // Dynamic Strategy Swapping at Runtime
  void setDiscountStrategy(DiscountStrategy strategy) {
    _strategy = strategy;
  }

  double calculateFinalBill(double rawCartTotal) {
    final finalPrice = _strategy.applyDiscount(rawCartTotal);
    print('Order processed with ${_strategy.runtimeType}: Final = \$$finalPrice');
    return finalPrice;
  }
}
```

### Explanation

1. **Elimination of Conditional Complexity**: Without Strategy, `calculateFinalBill` would contain cascading `if (user.isVip) ... else if (isHoliday) ... else ...`. Each new promotion would require editing and re-testing the core checkout function.
2. **Runtime Flexibility**: The context can switch strategies on the fly (e.g., when the user enters a voucher code or their membership tier is detected).
3. **Testability**: You can unit test each discount calculation algorithm in complete isolation without instantiating mock databases or shopping carts.
