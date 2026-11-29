## 11. Reactive Flutter UI with StreamBuilder

### Theory

Flutter provides the canonical `StreamBuilder<T>` widget to connect reactive stream pipelines directly into the declarative widget tree. 

Whenever the upstream `Stream` emits a new data payload, error, or completion signal, `StreamBuilder` schedules a rebuild of its builder closure, passing an **`AsyncSnapshot<T>`** that encapsulates the current connection state and event data.

> **Academic Citations**:
> - [[Flutter API: StreamBuilder<T> (F1)]](https://api.flutter.dev/flutter/widgets/StreamBuilder-class.html) — Canonical widget documentation and snapshot states.
> - [[Dart API: Stream<T> (D3)]](https://api.dart.dev/dart-async/Stream-class.html)

| `AsyncSnapshot` State | Meaning & Condition | Recommended UI Presentation |
| :--- | :--- | :--- |
| `ConnectionState.waiting` | The subscription is established, but the producer has not emitted its first event yet. | Show a `CircularProgressIndicator` or skeleton loader. |
| `snapshot.hasError` | An error was emitted by the stream. | Show an error banner or retry prompt with `snapshot.error`. |
| `snapshot.hasData` | At least one valid data payload has arrived. | Render the active UI with `snapshot.data`. |
| `ConnectionState.done` | The stream has concluded (`onDone`). | Show final summary state, checkmark, or disable active controls. |

```mermaid
stateDiagram-v2
    [*] --> ConnectionStateWaiting: Mount StreamBuilder
    ConnectionStateWaiting --> HasData: Event arrives (snapshot.hasData == true)
    ConnectionStateWaiting --> HasError: Error arrives (snapshot.hasError == true)
    HasData --> HasData: New event arrives
    HasData --> ConnectionStateDone: Stream closes
    HasError --> ConnectionStateDone: Stream closes
    ConnectionStateDone --> [*]: Widget unmounts
```

---

### Practice: Periodic Ticker in Flutter

```dart
import 'dart:async';
import 'package:flutter/material.dart';

class StreamCounterPage extends StatefulWidget {
  const StreamCounterPage({super.key});

  @override
  State<StreamCounterPage> createState() => _StreamCounterPageState();
}

class _StreamCounterPageState extends State<StreamCounterPage> {
  // Store the stream instance in State to avoid recreating it on every build()
  late final Stream<int> _tickerStream;

  @override
  void initState() {
    super.initState();
    // Produces an incrementing tick event every 1 second
    _tickerStream = Stream<int>.periodic(
      const Duration(seconds: 1),
      (count) => count + 1,
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Reactive Stream Counter')),
      body: Center(
        child: StreamBuilder<int>(
          stream: _tickerStream,
          builder: (context, snapshot) {
            // 1. Handle error state
            if (snapshot.hasError) {
              return Text(
                'Error: ${snapshot.error}',
                style: const TextStyle(color: Colors.red),
              );
            }

            // 2. Handle waiting/loading state
            if (!snapshot.hasData) {
              return const CircularProgressIndicator();
            }

            // 3. Render active data
            return Text(
              'Tick Count: ${snapshot.data}',
              style: const TextStyle(fontSize: 32, fontWeight: FontWeight.bold),
            );
          },
        ),
      ),
    );
  }
}
```

---

### Critical Cardinal Rule: Never Create Streams Inside `build()`

A catastrophic anti-pattern is creating a new stream directly within Flutter's `build()` method:

```dart
// ❌ WRONG: Creates a new stream and subscription on every frame rebuild!
StreamBuilder<int>(
  stream: Stream.periodic(Duration(seconds: 1), (i) => i), // BAD!
  builder: (context, snapshot) => ...,
)
```

Because `build()` can execute 60 to 120 times per second during animations or ancestor rebuilds, putting stream instantiation inside `build()` repeatedly cancels and re-establishes subscriptions, resulting in event loss, jank, and visual flicker. **Always instantiate streams in `initState()`, a ViewModel, or an injected BLoC/Repository.**
