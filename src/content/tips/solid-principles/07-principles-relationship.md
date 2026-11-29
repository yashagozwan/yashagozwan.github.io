## 7. Bagaimana Kelima Prinsip Saling Berhubungan

SOLID menjadi jauh lebih bermakna dan mudah diterapkan jika dipandang sebagai **sekumpulan prinsip yang bekerja bersama saling mendukung**, bukan sebagai lima daftar periksa (*checklist*) yang terpisah dan berdiri sendiri.

| Prinsip | Peran & Kontribusi Utama terhadap Desain |
| :--- | :--- |
| **SRP** | Memisahkan hal-hal yang berubah karena alasan atau actor yang berbeda, menjaga agar batasan modul tetap fokus dan kohesif. |
| **OCP** | Membantu menambahkan variasi perilaku baru tanpa harus memodifikasi modul inti yang sudah stabil. |
| **LSP** | Memastikan bahwa setiap implementasi pengganti benar-benar mematuhi kontrak perilaku dasarnya, sehingga titik ekstensi OCP aman digunakan. |
| **ISP** | Menjaga agar kontrak antarmuka tetap spesifik dan ramping, sehingga klien tidak terbebani oleh operasi yang tidak digunakannya. |
| **DIP** | Mengatur arah dependensi source code agar kebijakan inti tingkat tinggi tidak terkunci pada detail implementasi tingkat rendah. |

### Pandangan Robert C. Martin tentang Sinergi SOLID

Dalam buku *Functional Design*, Robert C. Martin menggambarkan relasi unik kelima prinsip ini dengan metafora arsitektur yang mendalam [2, hlm. 152]:
- **OCP adalah jantung moral dari desain**: tujuan akhir arsitektur adalah sistem yang dapat berkembang tanpa kerapuhan.
- **SRP adalah kekuatan pengorganisasi**: ia memandu kita mengelompokkan kode berdasarkan aktor dan alasan perubahan.
- **LSP dan ISP adalah tanda peringatan (*warning flags*)**: LSP mengingatkan bahwa abstraksi harus konsisten dalam perilaku, sedangkan ISP mengingatkan agar abstraksi tidak menjadi beban gemuk.
- **DIP adalah mekanisme fundamental**: pembalikan dependensi adalah alat rekayasa utama yang memungkinkan OCP, LSP, dan ISP terwujud dalam struktur kode nyata.

```mermaid
flowchart TD
    SRP["1. SRP: Partition Responsibilities<br/>(Isolate business rules from persistence details)"]
    DIP["2. DIP: Invert Dependency Direction<br/>(Use cases depend on domain contracts, not SQL)"]
    ISP["3. ISP: Segregate Lean Interfaces<br/>(Contracts expose only operations actually consumed)"]
    LSP["4. LSP: Honor Behavioral Contracts<br/>(Repository implementations guarantee reliable semantics)"]
    OCP["5. OCP: System Open for Extension<br/>(New storage adapters plug in without altering use cases)"]

    SRP --> DIP
    DIP --> ISP
    ISP --> LSP
    LSP --> OCP

    classDef step fill:#18181b,stroke:#27272a,stroke-width:2px,color:#fafafa;
    class SRP,DIP,ISP,LSP,OCP step;
```

### Contoh Alur Berpikir Terpadu

Ketika merancang fitur baru, kelima prinsip ini saling mengalir:
1. **Identifikasi Actor (SRP)**: Pisahkan logika aturan bisnis dari mekanisme penyimpanan data.
2. **Definisikan Kontrak (DIP)**: Tentukan abstraksi repository yang dibutuhkan use case, bukan yang disediakan oleh database.
3. **Segregasikan Operasi (ISP)**: Pastikan kontrak repository tidak dicemari oleh operasi administrasi database yang tidak relevan bagi use case.
4. **Jamin Kesesuaian (LSP)**: Pastikan implementasi konkret repository (misalnya `SqlUserRepository` atau `InMemoryUserRepository`) mematuhi kontrak tanpa melempar eksepsi mendadak.
5. **Dapatkan Titik Ekstensi (OCP)**: Ketika sistem perlu berpindah ke penyimpanan cloud baru, tambahkan implementasi baru tanpa menyentuh satu baris pun kode use case inti.

---
*Rujukan*: [1] *Clean Architecture*, Chapter 7–11; [2] *Functional Design*, Chapter 12, hlm. 152–155.
