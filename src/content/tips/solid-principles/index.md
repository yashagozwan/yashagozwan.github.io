---
title: "Panduan Dasar SOLID Principles dalam Desain Perangkat Lunak"
subtitle: "Teori • Praktik • Penjelasan menggunakan Bahasa Pemrograman Dart"
category: "Software Architecture"
readTime: "25 min read"
publishedAt: "2026-11-28"
author: "Yasha Gozwan Shuhada"
sources:
  - "Robert C. Martin — Clean Architecture (2017)"
  - "Robert C. Martin — Functional Design (2024)"
sections:
  - id: "pengantar-apa-itu-solid"
    title: "1. Pengantar: Apa Itu SOLID?"
  - id: "s-single-responsibility-principle"
    title: "2. S — Single Responsibility Principle (SRP)"
  - id: "o-open-closed-principle"
    title: "3. O — Open-Closed Principle (OCP)"
  - id: "l-liskov-substitution-principle"
    title: "4. L — Liskov Substitution Principle (LSP)"
  - id: "i-interface-segregation-principle"
    title: "5. I — Interface Segregation Principle (ISP)"
  - id: "d-dependency-inversion-principle"
    title: "6. D — Dependency Inversion Principle (DIP)"
  - id: "bagaimana-kelima-prinsip-saling-berhubungan"
    title: "7. Bagaimana Kelima Prinsip Saling Berhubungan"
  - id: "checklist-praktis-saat-meninjau-kode"
    title: "8. Checklist Praktis Saat Meninjau Kode"
  - id: "kesimpulan"
    title: "9. Kesimpulan"
  - id: "referensi"
    title: "10. Referensi"
---
# Panduan Dasar SOLID Principles dalam Desain Perangkat Lunak

> **Catatan Sumber**: Pembahasan konsep dan argumentasi utama dalam panduan ini disarikan langsung dari karya Robert C. Martin (*Clean Architecture* 2017 & *Functional Design* 2024). Seluruh contoh implementasi ditulis ulang dalam bahasa pemrograman **Dart** sebagai ilustrasi pedagogis; contoh kode tersebut bukan kutipan kode dari buku.
