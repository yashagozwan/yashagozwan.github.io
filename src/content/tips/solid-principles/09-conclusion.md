## 9. Kesimpulan

SOLID pada hakikatnya adalah pedoman untuk **mengelola perubahan perangkat lunak**. Kelima prinsip ini membimbing kita untuk:
- Memisahkan tanggung jawab yang berubah karena alasan berbeda (**SRP**).
- Menyediakan titik ekstensi untuk perilaku baru (**OCP**).
- Menjaga integritas kontrak perilaku objek (**LSP**).
- Membatasi ketergantungan klien hanya pada operasi yang dibutuhkan (**ISP**).
- Mengarahkan alur keterikatan kode ke arah abstraksi (**DIP**).

### Penerapan dalam Ekosistem Dart & Flutter

Dalam bahasa pemrograman **Dart**, prinsip-prinsip ini dapat diwujudkan secara alami memanfaatkan fitur-fitur bahasa modern:
- `class` dan pustaka modular untuk isolasi tanggung jawab.
- `abstract class` atau `interface class` untuk mendefinisikan kontrak yang kokoh.
- Mekanisme `implements` untuk komposisi antarmuka berganda.
- *Polymorphism* dan *First-Class Functions* untuk variasi perilaku.
- *Constructor Injection* untuk memasok dependensi secara eksplisit dan aman bagi pengujian.

Namun penting diingat: **sintaksis bahasa pemrograman hanyalah instrumen fisik**. Kualitas desain software yang sesungguhnya ditentukan oleh pemahaman arsitektural kita mengenai domain bisnis: bagaimana kita mengenali apa yang sering berubah, siapa yang meminta perubahan, kontrak apa yang diperlukan, dan bagian mana yang seharusnya terlindungi dari detail teknis pihak lain.

> **Pegangan Sederhana**: Jangan mengejar kuantitas class atau interface demi terlihat canggih. Kenali kebutuhan perubahan, rancang kontrak yang jernih, dan jaga agar modul-modul sistem Anda tetap fleksibel menghadapi masa depan.
