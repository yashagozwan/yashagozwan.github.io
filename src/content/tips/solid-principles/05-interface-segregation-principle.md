## 5. I — Interface Segregation Principle (ISP)

> *“Klien sebaiknya hanya bergantung pada operasi yang benar-benar dibutuhkannya.”*

### Teori

ISP menyarankan agar sebuah interface atau kontrak modul tidak memaksa penggunanya bergantung pada method-method yang sama sekali tidak mereka gunakan. Kontrak antarmuka yang terlalu besar dan serbabisa (*fat interface*) menyebabkan perubahan pada satu operasi dapat berdampak buruk dan memaksa kompilasi ulang pada klien yang sebenarnya tidak berkepentingan dengan operasi tersebut.

Dalam *Functional Design*, Robert C. Martin menjelaskan bahwa kata *"interface"* di sini tidak terbatas hanya pada keyword `interface` pada bahasa pemrograman tertentu. Secara konsep arsitektur, interface adalah **kumpulan titik akses atau operasi yang ditawarkan oleh sebuah modul kepada pihak luar**.

Prinsip dasar ISP dapat dirangkum menjadi tiga pedoman desain [2, hlm. 147–151]:
1. Kumpulkan hal-hal yang selalu digunakan bersama-sama.
2. Pisahkan hal-hal yang digunakan secara independen atau terpisah.
3. Jangan pernah memaksa modul klien bergantung pada kemampuan yang tidak dibutuhkannya.

```mermaid
flowchart TD
    subgraph Fat["Fat Interface (Violates ISP)"]
        direction TB
        C1["Text Document Client"] --> FatI["OfficeMachine<br/>• printDocument()<br/>• scanDocument()<br/>• sendFax()"]
        FatI -.-> BP["BasicPrinter<br/>(Forced to throw Error on scan & fax)"]
    end

    subgraph Segregated["Segregated Role Interfaces (Follows ISP)"]
        direction TB
        KlienPrint["Print Client"] --> I1["abstract class Printer<br/>• printDocument()"]
        KlienScan["Scan Client"] --> I2["abstract class Scanner<br/>• scanDocument()"]
        KlienFax["Fax Client"] --> I3["abstract class Fax<br/>• sendFax()"]

        I1 -.-> BP2["BasicPrinter<br/>(Only implements Printer)"]
        I1 -.-> MFP["MultiFunctionPrinter<br/>(implements Printer, Scanner, Fax)"]
        I2 -.-> MFP
        I3 -.-> MFP
    end
```

---

### Praktik

Bayangkan sebuah kontrak antarmuka perangkat kantor yang menyediakan operasi pencetakan, pemindaian (*scan*), dan pengiriman fax. Sebuah printer meja standar yang hanya mampu mencetak tidak seharusnya dipaksa mengetahui dan mengimplementasikan operasi scan dan fax.

#### Contoh Interface Terlalu Besar (Fat Interface)

```dart
abstract class OfficeMachine {
  void printDocument(String document);
  void scanDocument();
  void sendFax(String document);
}

class BasicPrinter implements OfficeMachine {
  @override
  void printDocument(String document) {
    print('Printing: $document');
  }

  @override
  void scanDocument() {
    throw UnimplementedError('Scanner hardware not available');
  }

  @override
  void sendFax(String document) {
    throw UnimplementedError('Fax modem not available');
  }
}
```

`BasicPrinter` terpaksa menyediakan method kosong atau melempar `UnimplementedError` hanya untuk memuaskan kontrak `OfficeMachine`. Klien yang menggunakan `OfficeMachine` rentan mengalami error waktu berjalan (*runtime error*) jika tidak sengaja memanggil `scanDocument()` pada `BasicPrinter`.

#### Kontrak yang Dipisahkan Berdasarkan Peran (Role Interfaces)

```dart
abstract class Printer {
  void printDocument(String document);
}

abstract class Scanner {
  void scanDocument();
}

abstract class Fax {
  void sendFax(String document);
}

class BasicPrinter implements Printer {
  @override
  void printDocument(String document) {
    print('Printing: $document');
  }
}

class MultiFunctionPrinter implements Printer, Scanner, Fax {
  @override
  void printDocument(String document) {
    print('Printing: $document');
  }

  @override
  void scanDocument() {
    print('Scanning document to digital file');
  }

  @override
  void sendFax(String document) {
    print('Transmitting fax over telephone line: $document');
  }
}
```

---

### Penjelasan

Dengan memisahkan kontrak berdasarkan kapabilitas:
1. **Klien pencetakan** cukup meminta dependensi bertipe `Printer`.
2. **Klien pemindaian** cukup meminta dependensi bertipe `Scanner`.
3. Perangkat multifungsi seperti `MultiFunctionPrinter` dapat menggabungkan beberapa interface sekaligus menggunakan klausa `implements Printer, Scanner, Fax` dalam Dart.
4. `BasicPrinter` bersih dari implementasi palsu atau kode yang melempar error.

> **Catatan Arsitektural**: ISP tidak berarti setiap satu fungsi harus selalu memiliki satu interface sendiri secara membabi buta. Pemisahan dilakukan berdasarkan **kelompok operasi yang digunakan oleh klien yang berbeda**. Jika sekumpulan operasi memang selalu digunakan bersama oleh seluruh pemanggil, mempertahankan satu kontrak yang utuh tetap merupakan keputusan desain yang masuk akal.

> **Pertanyaan Saat Code Review**  
> *“Apakah ada class yang dipaksa mengimplementasikan method kosong, melempar UnsupportedError/UnimplementedError, atau terpaksa mengetahui operasi yang sama sekali tidak ia dukung?”*

---
*Rujukan*: [1] *Clean Architecture*, Chapter 10, hlm. 117–126; [2] *Functional Design*, Chapter 12, hlm. 147–151 (khususnya studi kasus antarmuka ATM dan perumusan batas ISP).
