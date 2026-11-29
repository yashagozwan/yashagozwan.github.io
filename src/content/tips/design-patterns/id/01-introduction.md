## 1. Pengantar: Apa Itu Design Patterns & Mengapa Kita Membutuhkannya?

### Teori

Dalam rekayasa perangkat lunak, **Design Patterns** (Pola Desain) adalah solusi khas dan telah teruji untuk masalah-masalah yang berulang kali muncul dalam perancangan arsitektur software. Pola desain bukan merupakan pustaka siap pakai atau potongan algoritma yang bisa langsung disalin-tempel ke dalam program, melainkan **cetak biru arsitektural (*architectural blueprint*)** yang menjelaskan cara menstrukturkan class dan objek guna mengatasi tantangan rekayasa tertentu.

Sebagaimana dikatalogkan oleh Alexander Shvets di [Refactoring.Guru](https://refactoring.guru/design-patterns) dan diformalkan pertama kali oleh "Gang of Four" (Erich Gamma, Richard Helm, Ralph Johnson, dan John Vlissides), pola desain dibagi ke dalam tiga rumpun utama:

1. **Creational Patterns (Pola Kreasi)**: Menyediakan mekanisme pembuatan objek yang meningkatkan fleksibilitas dan penggunaan ulang kode yang ada (contoh: Factory Method, Abstract Factory, Builder, Prototype, Singleton).
2. **Structural Patterns (Pola Struktural)**: Menjelaskan cara merakit objek dan class ke dalam struktur yang lebih besar namun tetap fleksibel, efisien, dan tidak saling mengunci (*decoupled*) (contoh: Adapter, Decorator, Facade, Proxy, Composite).
3. **Behavioral Patterns (Pola Perilaku)**: Menangani komunikasi yang efektif dan pembagian tanggung jawab antar objek yang berbeda (contoh: Strategy, Observer, Command, Chain of Responsibility, State).

### Sinergi: SOLID, Design Patterns, dan Dependency Injection

Kekeliruan umum di kalangan *developer* adalah menganggap prinsip SOLID, Design Patterns, dan Dependency Injection (DI) sebagai konsep yang berdiri sendiri atau saling bersaing. Faktanya, ketiganya membentuk **trilogi keahlian rekayasa software**:

- **Prinsip SOLID** menentukan **tujuan arsitektural (*the architectural goals*)** (contoh: modul harus terbuka untuk ekstensi namun tertutup untuk modifikasi; bergantunglah pada abstraksi, bukan detail konkret).
- **Design Patterns** menyediakan **cetak biru teruji (*the proven blueprints*)** untuk mewujudkan tujuan tersebut (contoh: pola Strategy mengimplementasikan OCP dan DIP; pola Decorator mengimplementasikan OCP tanpa ledakan jumlah subclass).
- **Dependency Injection (Injectable)** menyediakan **mekanisme perakitan otomatis (*the automated wiring engine*)** untuk menyusun pola-pola tersebut saat runtime tanpa penulisan keyword `new` manual.

```mermaid
flowchart LR
    A["<b>1. Architectural Principles</b><br/>SOLID (The Goals)<br/><i>SRP • OCP • LSP • ISP • DIP</i>"]
    B["<b>2. Design Patterns</b><br/>Proven Blueprints<br/><i>Creational • Structural • Behavioral</i>"]
    C["<b>3. Automated Wiring</b><br/>IoC Container<br/><i>Injectable & get_it</i>"]

    A -->|Guides| B
    B -->|Assembled by| C
```

### Penjelasan

Tanpa pemahaman pola desain, developer cenderung menciptakan solusi ad-hoc yang rapuh—berujung pada *God class* raksasa, hierarki pewarisan yang kaku, serta percabangan `switch-case` yang sulit dirawat.

Dengan mempelajari pola desain melalui kacamata Dart dan Flutter modern, Anda tidak hanya memahami struktur diagram kelasnya, melainkan juga menguasai pertimbangan *trade-off* arsitektur dan cara menghindari jebakan *over-engineering*.
