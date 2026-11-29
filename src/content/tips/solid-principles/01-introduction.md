## 1. Pengantar: Apa Itu SOLID?

**SOLID** adalah kumpulan lima prinsip desain perangkat lunak yang membantu developer menyusun modul, class, dan dependensi agar perubahan pada sistem lebih terkendali. Kelima prinsip ini bukan aturan sintaks bahasa pemrograman dan bukan pula kewajiban untuk membuat sebanyak mungkin class atau interface.

Dalam *Clean Architecture*, Robert C. Martin menjelaskan bahwa prinsip-prinsip ini berada pada tingkat **desain modul**. Prinsip tersebut membantu membentuk struktur software yang lebih mudah diubah. Buku itu merangkum kelima prinsip sebagai berikut [1, hlm. 62–63]:

| Huruf | Nama Prinsip | Gagasan Utama |
| :--- | :--- | :--- |
| **S** | **Single Responsibility Principle** | Satu modul bertanggung jawab kepada satu *actor*. |
| **O** | **Open-Closed Principle** | Perilaku dapat diperluas tanpa terus mengubah kode yang sudah ada. |
| **L** | **Liskov Substitution Principle** | Implementasi pengganti harus tetap memenuhi kontrak tipe yang digantikannya. |
| **I** | **Interface Segregation Principle** | Jangan membuat klien bergantung pada hal yang tidak digunakannya. |
| **D** | **Dependency Inversion Principle** | Kebijakan tingkat tinggi tidak bergantung langsung pada detail tingkat rendah; keduanya mengarah pada abstraksi. |

### Mengapa SOLID Penting?

Software terus berubah karena kebutuhan bisnis, aturan regulasi, ekspektasi pengguna, dan perkembangan teknologi ikut berubah. Jika bagian-bagian yang berubah karena alasan berbeda saling terikat terlalu erat, perubahan kecil dapat memaksa developer mengubah dan menguji ulang banyak bagian lain (*fragility* dan *rigidity*). SOLID membantu mengelola hubungan antarmodul tersebut agar dampak perubahan terlokalisasi dengan aman.

> **Pahami Tujuan, Bukan Hafalan**  
> Tujuan SOLID bukan membuat kode tampak rumit, berlapis-lapis tanpa alasan, atau penuh abstraksi berlebihan. Tujuannya adalah menjaga agar software tetap mudah dipahami, mudah diuji (*testable*), dan aman diubah ketika kebutuhan domain berkembang.

### Catatan Penting tentang SRP

Istilah *"single responsibility"* sering kali disalahartikan sebagai *"setiap class hanya boleh melakukan satu hal kecil"*. Dalam *Clean Architecture*, Robert C. Martin menekankan bahwa SRP lebih tepat dipahami sebagai **satu alasan untuk berubah** atau **satu actor** yang menjadi pihak yang dilayani oleh modul tersebut [1, hlm. 64–66].

---
*Rujukan*: [1] *Clean Architecture*, bagian pengantar Design Principles dan Chapter 7; [2] *Functional Design*, Chapter 12.
