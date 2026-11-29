## 2. S — Single Responsibility Principle (SRP)

> *“Satu modul sebaiknya memiliki satu alasan utama untuk berubah.”*

### Teori

SRP menyatakan bahwa sebuah modul seharusnya bertanggung jawab kepada **satu actor**. *Actor* di sini bukan selalu berarti satu individu manusia; actor adalah kelompok orang, departemen, atau pemangku kepentingan (*stakeholders*) yang meminta perubahan karena kebutuhan yang sejenis. 

Sebagai contoh nyata dalam organisasi:
- **Departemen Keuangan (CFO)** berfokus pada aturan penggajian dan perhitungan kompensasi.
- **Tim Operasional SDM (COO)** berfokus pada format pelaporan jam kerja dan kehadiran.
- **Administrator Database / Arsitek TI (CTO)** berfokus pada skema penyimpanan dan persistensi data.

Ketiganya mewakili actor yang berbeda dengan alasan perubahan yang sama sekali independen.

Oleh karena itu, SRP **bukan** sekadar aturan kaku bahwa satu class hanya boleh memiliki satu method. Sebuah class diperbolehkan memiliki beberapa method selama method-method tersebut melayani tanggung jawab dan actor yang sama. Sebaliknya, sebuah class dapat melanggar SRP meskipun jumlah method-nya sedikit, jika method-method tersebut berubah karena alasan bisnis yang tidak berkaitan satu sama lain.

Robert C. Martin memberikan contoh klasik class `Employee` yang menggabungkan perhitungan gaji, pelaporan jam kerja, dan penyimpanan data ke database. Karena ketiganya melayani actor yang berbeda, perubahan format laporan dari tim operasional berisiko merusak logika penggajian keuangan [1, hlm. 65–70].

```mermaid
flowchart TD
    subgraph Pelanggaran["Monolithic Design (Violates SRP)"]
        direction TB
        Act1["Actor: Finance Dept (CFO)"] --> Emp["Class Employee<br/>• calculatePay()<br/>• createHoursReport()<br/>• saveToDatabase()"]
        Act2["Actor: HR Operations (COO)"] --> Emp
        Act3["Actor: Database Admin (CTO)"] --> Emp
    end

    subgraph Solusi["Actor-Segregated Modules (Follows SRP)"]
        direction TB
        ActA["Actor: Finance (CFO)"] --> M1["PayCalculator<br/>• calculate()"]
        ActB["Actor: Operations (COO)"] --> M2["HoursReportFormatter<br/>• format()"]
        ActC["Actor: DBA (CTO)"] --> M3["EmployeeRepository<br/>• save()"]
    end
```

---

### Praktik

Berikut adalah ilustrasi kode dalam bahasa Dart yang membandingkan desain bermasalah dengan desain yang menerapkan SRP.

#### Contoh yang Bermasalah: Mencampurkan Banyak Alasan Perubahan

Class `Employee` berikut menggabungkan tiga tanggung jawab sekaligus:

```dart
class Employee {
  double calculatePay(int hours, double hourlyRate) {
    return hours * hourlyRate;
  }

  String createHoursReport(int hours) {
    return 'Total logged hours: $hours';
  }

  Future<void> saveToDatabase(Map<String, Object> data) async {
    // Simulated database write logic
  }
}
```

Class `Employee` di atas memiliki tiga kelompok tanggung jawab: aturan perhitungan gaji, format laporan jam kerja, dan detail teknis penyimpanan. Jika tim operasional meminta penyesuaian format laporan, developer terpaksa mengedit class yang sama yang mengelola aturan finansial gaji dan database.

#### Desain yang Lebih Terpisah: Memisahkan Berdasarkan Actor

Dengan memisahkan modul berdasarkan actor peminta perubahan:

```dart
class PayCalculator {
  double calculate(int hours, double hourlyRate) {
    return hours * hourlyRate;
  }
}

class HoursReportFormatter {
  String format(int hours) {
    return 'Total logged hours: $hours';
  }
}

abstract class EmployeeRepository {
  Future<void> save(Map<String, Object> employee);
}
```

---

### Penjelasan

Pada desain kedua, setiap class memiliki batasan tanggung jawab yang jernih (*clear boundary*):
1. **Aturan perhitungan gaji** terisolasi di `PayCalculator` (melayani actor Keuangan).
2. **Penyajian format laporan** terisolasi di `HoursReportFormatter` (melayani actor Operasional).
3. **Kontrak penyimpanan data** didefinisikan melalui `EmployeeRepository` (melayani kebutuhan arsitektur persistensi).

Manfaat praktis dari pemisahan ini:
- Jika kebijakan penggajian berubah (misalnya ada lembur bertingkat), fokus perubahan hanya berada pada `PayCalculator`.
- Jika format laporan diubah (misalnya menambahkan satuan menit atau bahasa lain), perubahan hanya terjadi pada `HoursReportFormatter`.
- Jika mekanisme penyimpanan berganti dari SQLite ke Firestore atau REST API, implementasi repository yang menangani tanpa menyentuh logika kalkulasi gaji.

> **Batasan Penting**: Pemisahan ini tidak berarti setiap satu fungsi harus dibuatkan satu class tersendiri secara ekstrem. Pemisahan dilakukan ketika ada **alasan perubahan atau actor yang memang berbeda**. Pemecahan class tanpa kebutuhan nyata justru akan mempersulit navigasi kode (*over-engineering*).

> **Pertanyaan Saat Code Review**  
> *“Apakah bagian-bagian di dalam class ini berubah karena alasan yang berbeda atau diminta oleh pihak/actor yang berbeda? Jika ya, pertimbangkan untuk memisahkan tanggung jawabnya ke modul yang sesuai.”*

---
*Rujukan*: [1] *Clean Architecture*, Chapter 7, khususnya contoh Employee dan pembahasan actor, hlm. 64–75; [2] *Functional Design*, Chapter 12, hlm. 126–131.
