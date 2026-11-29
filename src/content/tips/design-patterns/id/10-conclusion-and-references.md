## 10. Sintesis Arsitektur, Trade-Off & Referensi

### Matriks Keputusan Arsitektural

Pola desain bukanlah hukum mutlak yang harus dipaksakan ke setiap sudut kode, melainkan **alat rekayasa yang teruji**. Salah satu fase paling berbahaya dalam perjalanan seorang *software engineer* adalah sindrom *"Golden Hammer"*: begitu baru mempelajari pola desain, ia mencoba memaksakan setiap pola ke dalam setiap baris kode yang dibuatnya.

Setiap pola desain memperkenalkan lapisan abstraksi, *indirection*, dan file baru. Anda hanya perlu menerapkan pola desain saat kompleksitas masalah yang dihadapi benar-benar menuntut solusi tersebut.

### Matriks Pemilihan Pola Desain

| Gejala Masalah Arsitektur | Pola yang Disarankan | Sinergi Prinsip SOLID |
| :--- | :--- | :--- |
| Inisialisasi langsung (`new`) menghambat pengujian unit dan pergantian varian. | **Factory Method / Abstract Factory** | OCP, DIP |
| Constructor memiliki 10+ parameter dan validasi awal rawan terlewat. | **Builder** | SRP, Enkapsulasi |
| Antarmuka SDK pihak ketiga tidak kompatibel dengan kontrak domain Clean Architecture. | **Adapter** | DIP, Interface Segregation |
| Perlu menyematkan fitur logging, caching, atau retry tanpa mengubah class inti. | **Decorator** | OCP, SRP |
| Ingin menyederhanakan interaksi antarmuka dari banyak modul subsistem yang rumit. | **Facade** | ISP, Enkapsulasi |
| Percabangan `switch-case` raksasa untuk memilih variasi algoritma bisnis. | **Strategy** | OCP, DIP |
| Banyak modul terpisah harus bereaksi terhadap pembaruan data tanpa saling terkait. | **Observer** | OCP, Loose Coupling |
| Perlu mendukung operasi undo/redo, antrean perintah, atau pipeline penyaring HTTP. | **Command / Chain of Responsibility** | SRP, OCP |

---

### Rujukan & Sumber Resmi

1. **Refactoring.Guru — Katalog Pola Desain (Design Patterns)**
   Alexander Shvets. Referensi komprehensif pola Creational, Structural, dan Behavioral dengan visualisasi interaktif.
   URL: [https://refactoring.guru/design-patterns](https://refactoring.guru/design-patterns)
2. **Design Patterns: Elements of Reusable Object-Oriented Software**
   Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides (Gang of Four). Addison-Wesley Professional (1994).
3. **Clean Architecture: A Craftsman's Guide to Software Structure and Design**
   Robert C. Martin. Prentice Hall (2017).
4. **Functional Design: Principles, Patterns, and Practices**
   Robert C. Martin. Pearson (2024).
