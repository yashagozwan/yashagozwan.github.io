## 9. Single-Subscription vs. Broadcast Streams

### Theory

In Dart, all streams belong to one of two structural categories based on their subscription cardinality:

| Stream Architecture | Listener Limit | Event Buffering Behavior | Typical Use Cases |
| :--- | :--- | :--- | :--- |
| **Single-Subscription** (Default) | Strictly **1** listener allowed. Attempting a second `.listen()` throws a `StateError`. | Buffers events until a listener registers, ensuring no event is missed. | Reading disk files, downloading HTTP bodies, query streams. |
| **Broadcast** (`.broadcast()`) | **Multiple** concurrent listeners allowed ($N \ge 0$). | Does **not** buffer past events. Late subscribers only receive events emitted *after* they attach. | Sensor events, user touch streams, global connectivity updates. |

> **Academic Citations**:
> - [[Dart API: Stream<T> (D3)]](https://api.dart.dev/dart-async/Stream-class.html)
> - [[Dart API: StreamController.broadcast (D4)]](https://api.dart.dev/dart-async/StreamController-class.html)

```mermaid
flowchart TD
    subgraph SingleSub["1. Single-Subscription Stream"]
        Src1["File Stream / HTTP"] -->|"Sole Listener"| L1["Consumer 1"]
        Src1 -.->|"Throws StateError: Bad State"| L2["Consumer 2 (Illegal!)"]
    end

    subgraph BroadcastSub["2. Broadcast Stream"]
        Src2["Sensors / State Bus"] -->|"Multicast Event"| BA["UI Widget A"]
        Src2 -->|"Multicast Event"| BB["UI Widget B"]
        Src2 -->|"Multicast Event"| BC["Analytics Logger"]
    end
```

---

### Practice: Multicasting with a Broadcast Controller

```dart
import 'dart:async';

Future<void> main() async {
  // Creating a broadcast controller
  final controller = StreamController<String>.broadcast();

  // Consumer A attaches
  final subA = controller.stream.listen((val) {
    print('Listener A received: $val');
  });

  // Consumer B attaches
  final subB = controller.stream.listen((val) {
    print('Listener B received: $val');
  });

  // Emit event to all active listeners simultaneously
  controller.add('Event: Network Status changed to Online');

  // Clean-up
  await controller.close();
  await subA.cancel();
  await subB.cancel();
}
```

---

### Critical Architectural Nuance: Broadcast Does Not Replay

A common trap for Flutter beginners is assuming a broadcast stream works like a state container (such as a `BehaviorSubject` in RxDart). **Standard Dart broadcast streams do not replay historical values.** If a widget mounts and subscribes after an event was emitted, it will not receive that past event. To retain state across screen transitions, maintain the latest value in a separate repository or state object.
