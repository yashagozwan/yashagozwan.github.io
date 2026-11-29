## 6. Facade Pattern

### Theory

The **Facade Pattern** is a structural design pattern that provides a simplified, unified interface to a library, a framework, or any other complex set of classes.

Modern applications constantly interact with complex sub-systems. For instance, in a media player app, playing an encrypted video requires:
1. Audio codec initialization
2. Video surface rendering configuration
3. DRM security key handshake
4. Bitrate throttling and buffer allocation
5. Analytics ping to media servers

If client widgets have to coordinate all five classes, client code becomes bloated and brittle. A Facade bundles these interactions into a single, straightforward method call: `mediaPlayerFacade.play(mediaUrl)`.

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

### Practice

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

### Explanation

1. **Minimizing Cognitive Load**: Callers only need to remember `playMovie()`, rather than managing the temporal coupling of 4 separate low-level services.
2. **Encapsulation of Subsystems**: If the DRM handshake protocol changes from token verification to biometric attestation, only `VideoPlayerFacade` changes. The caller remains untouched.
3. **Difference from Adapter**: Adapter converts an existing incompatible interface into another expected interface. Facade creates a brand new, simplified interface over an entire subsystem.
