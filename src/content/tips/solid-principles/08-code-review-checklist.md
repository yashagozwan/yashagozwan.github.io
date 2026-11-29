## 8. Checklist Praktis Saat Meninjau Kode

Gunakan daftar pertanyaan praktis berikut sebagai panduan diskusi ketika Anda melakukan *Code Review*, merancang modul baru, atau merefaktor kode bersama tim:

### 1. Single Responsibility Principle (SRP)
- [ ] Apakah class ini hanya memiliki **satu alasan perubahan yang jelas**?
- [ ] Apakah method-method di dalam class ini melayani **actor atau kelompok pemangku kepentingan yang sama**?
- [ ] Jika departemen bisnis meminta perubahan format laporan, apakah ada risiko logika kalkulasi data ikut terganggu?

### 2. Open-Closed Principle (OCP)
- [ ] Ketika variasi perilaku atau algoritma baru dibutuhkan, apakah kita dapat menambahkannya **tanpa mengubah kode yang sudah berjalan**?
- [ ] Apakah logika percabangan (*if-else / switch*) yang sering bertambah sudah dialihkan ke titik ekstensi berbasis polimorfisme atau strategi?

### 3. Liskov Substitution Principle (LSP)
- [ ] Apakah seluruh implementasi turunan benar-benar dapat menggantikan tipe dasarnya **tanpa menimbulkan efek samping atau error tak terduga**?
- [ ] Apakah ada class turunan yang menolak method dasar dengan melempar `UnsupportedError` atau mengosongkan fungsinya?
- [ ] Apakah fungsi pemanggil dipaksa melakukan pengecekan tipe menggunakan `if (obj is SubType)`?

### 4. Interface Segregation Principle (ISP)
- [ ] Apakah interface yang dibuat **hanya memuat method yang benar-benar digunakan** oleh modul pemanggil?
- [ ] Apakah ada class yang dipaksa menyediakan fungsi kosong hanya untuk memenuhi signature interface yang terlalu besar?
- [ ] Dapatkah interface besar dipecah menjadi beberapa antarmuka berbasis peran (*role-based interfaces*)?

### 5. Dependency Inversion Principle (DIP)
- [ ] Apakah modul use case / domain inti **hanya bergantung pada abstraksi**, bukan pada class konkret seperti SQLite, Dio, atau SDK pihak ketiga?
- [ ] Apakah dependensi disuplai dari luar (misalnya via *constructor injection*), sehingga modul bisnis mudah diuji dengan mock/fake data?
- [ ] Apakah detail teknis yang menyesuaikan diri dengan aturan bisnis, bukan aturan bisnis yang menyesuaikan diri dengan framework?

---

> **Peringatan: Jangan Menerapkan Secara Mekanis!**  
> - Tidak setiap class harus memiliki interface pendamping.  
> - Tidak setiap percabangan *if-else* adalah pelanggaran OCP.  
> - Tidak setiap class yang memiliki banyak baris otomatis melanggar SRP.  
> 
> Selalu nilai rancangan software berdasarkan **kebutuhan nyata perubahan**, **kontrak perilaku**, dan **dampak keterikatan antarmodul**. Arsitektur terbaik adalah yang memecahkan masalah tanpa menambah kerumitan yang sia-sia.
