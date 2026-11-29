## 3. O — Open-Closed Principle (OCP)

> *“Perilaku software sebaiknya dapat diperluas tanpa harus terus memodifikasi modul yang sudah stabil.”*

### Teori

OCP sering diringkas dengan ungkapan: **software harus terbuka untuk ekstensi (*open for extension*), namun tertutup untuk modifikasi (*closed for modification*)**. 

Maksudnya, ketika kebutuhan bisnis baru muncul, arsitektur yang baik memungkinkan kita menambahkan variasi perilaku baru melalui titik ekstensi (*extension points*) yang sudah disiapkan, tanpa harus mengubah atau membongkar modul inti yang sudah teruji dan stabil.

Ini bukan berarti kode program tidak boleh pernah diubah sama sekali. Perubahan tetap wajar dan diperlukan saat memperbaiki bug atau merefaktor arsitektur. Inti dari OCP adalah **meminimalkan kebutuhan menyentuh modul yang sudah ada setiap kali variasi fitur baru diperkenalkan**.

Dalam *Functional Design*, Robert C. Martin mencontohkan program `copy`: kebijakan menyalin karakter dari input ke output dapat dibuat tetap konstan, sementara sumber pembacaan (*keyboard*, file, *network stream*) dan tujuan penulisan (*printer*, layar, database) dapat diganti secara dinamis. Abstraksi membuat kebijakan tingkat tinggi tidak terikat pada detail perangkat keras tertentu [2, hlm. 131–138].

```mermaid
flowchart TD
    Client["Client / ShippingCostCalculator<br/>(Stable, Closed for Modification)"] --> Abstr["abstract class ShippingStrategy<br/>(Abstraction Extension Point)"]
    Abstr -.-> Impl1["RegularShipping<br/>(weight * 5000)"]
    Abstr -.-> Impl2["ExpressShipping<br/>(weight * 9000)"]
    Abstr -.-> Impl3["SameDayShipping<br/>(weight * 15000)"]

    classDef stable fill:#f4f4f5,stroke:#27272a,stroke-width:2px,color:#09090b;
    classDef iface fill:#18181b,stroke:#27272a,stroke-width:2px,color:#fafafa;
    classDef ext fill:#fafafa,stroke:#71717a,stroke-width:1px,stroke-dasharray: 5,color:#09090b;

    class Client stable;
    class Abstr iface;
    class Impl1,Impl2,Impl3 ext;
```

---

### Praktik

Misalkan sebuah aplikasi e-commerce perlu menghitung ongkos kirim. Awalnya hanya ada layanan reguler, kemudian bisnis berkembang dengan menambahkan layanan ekspres dan *same-day*.

#### Contoh yang Sulit Diperluas

```dart
class ShippingCostCalculator {
  double calculate(String type, double weight) {
    if (type == 'regular') {
      return weight * 5000;
    } else if (type == 'express') {
      return weight * 9000;
    } else if (type == 'same_day') {
      return weight * 15000;
    }

    throw ArgumentError('Unknown shipping type: $type');
  }
}
```

Pada contoh di atas, setiap penambahan jenis ekspedisi baru (misalnya *cargo*, *instant bike*, atau *international*) mengharuskan developer mengubah isi method `calculate()`. Seiring bertambahnya variasi, percabangan *if-else* menjadi semakin panjang dan memperbesar risiko merusak perhitungan jenis pengiriman yang sebelumnya sudah benar.

#### Desain dengan Titik Ekstensi

```dart
abstract class ShippingStrategy {
  double calculate(double weight);
}

class RegularShipping implements ShippingStrategy {
  @override
  double calculate(double weight) => weight * 5000;
}

class ExpressShipping implements ShippingStrategy {
  @override
  double calculate(double weight) => weight * 9000;
}

class SameDayShipping implements ShippingStrategy {
  @override
  double calculate(double weight) => weight * 15000;
}

class ShippingCostCalculator {
  double calculate(
    ShippingStrategy strategy,
    double weight,
  ) {
    return strategy.calculate(weight);
  }
}
```

Contoh pemakaian dalam Dart:

```dart
void main() {
  final calculator = ShippingCostCalculator();

  final cost = calculator.calculate(
    ExpressShipping(),
    2.0,
  );

  print(cost); // 18000.0
}
```

---

### Penjelasan

Pada desain kedua:
1. `ShippingCostCalculator` tidak perlu mengetahui rincian seluruh jenis ekspedisi yang ada di dunia. Ia hanya mengetahui kontrak `ShippingStrategy`.
2. Ketika jenis pengiriman baru (seperti `CargoShipping`) diperlukan, developer cukup membuat class baru yang mengimplementasikan `ShippingStrategy`.
3. `ShippingCostCalculator` tetap tertutup dari modifikasi, tetapi perilakunya terbuka untuk diperluas (*open for extension*).

Contoh di atas menerapkan OCP melalui prinsip **polymorphism** dan **strategy pattern**. Namun, OCP tidak mengharuskan seluruh sistem selalu menggunakan pola pewarisan atau pattern tertentu. Bentuk abstraksi harus dipilih secara realistis berdasarkan variasi bisnis yang memang diperkirakan akan berkembang.

> **Pertanyaan Saat Code Review**  
> *“Jika satu variasi perilaku baru ditambahkan, apakah kita terpaksa membuka dan mengedit banyak kondisi percabangan di modul inti? Dapatkah variasi tersebut disuntikkan sebagai implementasi baru dari sebuah kontrak abstraksi?”*

---
*Rujukan*: [1] *Clean Architecture*, Chapter 8, hlm. 97–108; [2] *Functional Design*, Chapter 12, hlm. 131–138 (abstraksi melalui fungsi, vtable, dan multi-method).
