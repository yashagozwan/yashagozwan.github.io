## 6. Facade Pattern

### Teori

**Facade Pattern** adalah pola desain struktural yang menyediakan antarmuka (*interface*) tingkat tinggi yang sederhana dan terpadu untuk mengakses serangkaian subsistem, pustaka, atau framework yang kompleks.

Aplikasi modern senantiasa berinteraksi dengan subsistem rumit. Sebagai contoh, untuk memutar video terenkripsi dalam aplikasi media player, dibutuhkan koordinasi antara:
1. Inisialisasi decoder audio
2. Konfigurasi rendering permukaan video
3. Jabat tangan kunci enkripsi DRM
4. Pengaturan alokasi buffer dan bandwidth
5. Pengiriman analitik status pemutaran ke server

Jika widget UI harus mengoordinasikan kelima class tersebut secara langsung, kode antarmuka akan menjadi sangat gemuk dan rentan rusak. Pola Facade membungkus seluruh orkestrasi tersebut ke dalam satu fungsi sederhana: `mediaPlayerFacade.play(mediaUrl)`.

```mermaid
flowchart LR
    Client["<b>Client / UI Controller</b>"]
    Facade["<b>MediaPlaybackFacade</b><br/><i>Unified Simple API</i>"]
    
    subgraph Subsystems["<b>Complex Subsystems</b>"]
        direction TB
        S1["AudioCodecDecoder"]
        S2["VideoSurfaceRenderer"]
        S3["DrmKeyExchange"]
    end

    Client -->|play / pause| Facade
    Facade --> S1
    Facade --> S2
    Facade --> S3
```

### Praktik

```dart
// Subsystem 1: Audio Engine
class AudioEngine {
  void initHardware() => print('Audio hardware ready');
  void setMasterVolume(double vol) => print('Volume set to $vol');
}

// Subsystem 2: Video Decoder
class VideoDecoder {
  void loadCodec() => print('H.264 / AV1 Codec loaded');
  void attachSurface() => print('Hardware accelerated surface attached');
}

// Subsystem 3: DRM Key Manager
class DrmManager {
  Future<bool> verifyLicense(String contentId) async {
    print('DRM token verified for $contentId');
    return true;
  }
}

// The Facade: Hides complex choreography behind one simple API
class VideoPlayerFacade {
  final AudioEngine _audio;
  final VideoDecoder _video;
  final DrmManager _drm;

  VideoPlayerFacade({
    AudioEngine? audio,
    VideoDecoder? video,
    DrmManager? drm,
  })  : _audio = audio ?? AudioEngine(),
        _video = video ?? VideoDecoder(),
        _drm = drm ?? DrmManager();

  Future<void> playMovie(String contentId) async {
    print('--- Initializing Playback for $contentId ---');
    final isAuthorized = await _drm.verifyLicense(contentId);
    if (!isAuthorized) throw Exception('DRM validation failed');

    _audio.initHardware();
    _audio.setMasterVolume(1.0);
    _video.loadCodec();
    _video.attachSurface();
    print('--- Movie Streaming Started ---');
  }
}
```

### Penjelasan

1. **Mengurangi Beban Kognitif Pengembang**: Pemanggil hanya perlu mengingat method `playMovie()`, tanpa harus memikirkan urutan inisialisasi 4 modul teknis tingkat rendah.
2. **Enkapsulasi Perubahan Subsistem**: Jika protokol validasi lisensi DRM diubah dari berbasis token ke biometrik, hanya class `VideoPlayerFacade` yang diperbarui. Kode pemanggil tidak tersentuh sama sekali.
3. **Perbedaan dengan Adapter**: Pola Adapter mengubah antarmuka yang ada agar cocok dengan antarmuka yang diharapkan. Sedangkan Facade mendefinisikan antarmuka baru yang jauh lebih ringkas di atas subsistem yang kompleks.
