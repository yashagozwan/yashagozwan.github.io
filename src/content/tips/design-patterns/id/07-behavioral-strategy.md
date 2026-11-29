## 7. Strategy Pattern

### Teori

**Strategy Pattern** adalah pola desain perilaku (*behavioral*) yang memungkinkan Anda mendefinisikan sekelompok algoritma, menempatkan masing-masing algoritma ke dalam class terpisah, dan membuat objek-objek algoritma tersebut dapat saling dipertukarkan saat runtime.

Pola Strategy adalah manifestasi langsung dari **Open-Closed Principle (OCP)** dan **Dependency Inversion Principle (DIP)**. Alih-alih memiliki satu class monolitik yang memuat percabangan `if-else` atau `switch` yang terus membengkak setiap kali ada variasi logika baru, setiap algoritma diekstrak ke dalam class mandiri yang mengimplementasikan antarmuka Strategy yang sama.

### Praktik

Berikut adalah contoh arsitektural sistem checkout e-commerce dengan strategi diskon yang dapat diubah secara dinamis:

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

### Penjelasan

1. **Eliminasi Kompleksitas Kondisional**: Tanpa pola Strategy, method `calculateFinalBill` akan dipenuhi logika bersarang `if (user.isVip) ... else if (isHoliday) ...`. Setiap kali ada promo baru, kode inti kasir berisiko rusak karena harus diedit ulang.
2. **Fleksibilitas Saat Runtime**: Objek konteks dapat berganti strategi kalkulasi kapan pun pengguna memasukkan kupon atau saat terdeteksi kenaikan status keanggotaan pengguna.
3. **Kemudahan Pengujian**: Setiap class algoritma diskon dapat diuji secara terisolasi tanpa memerlukan dependensi basis data atau keranjang belanja.
