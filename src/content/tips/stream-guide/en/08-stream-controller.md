## 8. Event Management with StreamController

### Theory

While `async*` is ideal when event generation can be expressed as a linear generator, real-world systems often receive events from disparate, asynchronous sources: button clicks, WebSocket socket packets, platform channel events, or native callbacks.

`StreamController<T>` is the foundational object in `dart:async` that bridges the gap between imperative event generation and reactive stream consumption. It exposes two distinct interfaces:
1. **`sink`**: The write interface used by producers to inject data payloads (`.add()`), errors (`.addError()`), or completion signals (`.close()`).
2. **`stream`**: The read interface consumed by listeners.

> **Academic Citations**:
> - [[Dart API: StreamController<T> (D4)]](https://api.dart.dev/dart-async/StreamController-class.html) — Core controller interface and event buffering mechanics.

```mermaid
flowchart LR
    subgraph Controller["StreamController&lt;T&gt;"]
        direction LR
        Sink["<b>Event Sink</b><br/><code>sink.add(data)</code><br/><code>sink.addError(e)</code>"]
        Buffer["Internal Event Queue / Buffer"]
        StreamOut["<b>Stream Interface</b><br/><code>controller.stream</code>"]
        
        Sink --> Buffer --> StreamOut
    end

    Producer["External Producer / User Tap"] -->|Pushes Payload| Sink
    StreamOut -->|Delivers Event| Consumer["Consumer / StreamBuilder"]
```

---

### Practice

```dart
import 'dart:async';

Future<void> main() async {
  // 1. Instantiate the controller
  final controller = StreamController<String>();

  // 2. Attach listener to the controller's stream
  final subscription = controller.stream.listen(
    (event) => print('[RECEIVER]: $event'),
    onError: (err) => print('[ERROR]: $err'),
    onDone: () => print('[CONTROLLER CLOSED]: Done.'),
  );

  // 3. Imperatively push events through the sink
  controller.add('Payload 1: User Logged In');
  controller.add('Payload 2: Synced Cloud Records');
  controller.add('Payload 3: Session Active');

  // 4. Properly terminate the stream and cancel the subscription
  await controller.close();
  await subscription.cancel();
}
```

---

### Explanation

- `StreamController<T>()` creates a **single-subscription** controller by default.
- Always invoke `controller.close()` when the producer has finished generating events. Leaving a controller open prevents listeners from knowing the stream has ended and leaks memory.
- **Architectural Rule**: Do not create a `StreamController` if an existing API already provides a `Stream`. Wrapping an existing stream inside a new controller without transformation is an anti-pattern known as *Controller Hoarding*.
