## 10. Error Handling & Stream Completion

### Theory

A production-ready stream pipeline must manage three distinct types of notifications throughout its lifecycle:
1. **Data Events**: Normal payloads emitted via `yield` or `sink.add()`.
2. **Error Events**: Exceptions emitted via `sink.addError()` or unhandled throws in an `async*` generator.
3. **Completion (Done) Signal**: Emitted when the source terminates via `controller.close()` or generator return.

Crucially in Dart, **emitting an error event does not inherently close the stream**. A producer can emit an error, recover, and subsequently emit valid data events—unless `cancelOnError: true` is configured on the subscription.

> **Academic Citations**:
> - [[Dart API: Stream (D3)]](https://api.dart.dev/dart-async/Stream-class.html)
> - [[Dart API: StreamController (D4)]](https://api.dart.dev/dart-async/StreamController-class.html)

```mermaid
sequenceDiagram
    autonumber
    participant Producer as Stream Producer
    participant Bus as Stream Pipeline
    participant Consumer as Listener Callback

    Producer->>Bus: add(100)
    Bus->>Consumer: onData(100)
    Producer->>Bus: addError(NetworkException)
    Bus->>Consumer: onError(NetworkException)
    Note over Bus,Consumer: Stream remains open!
    Producer->>Bus: add(200)
    Bus->>Consumer: onData(200)
    Producer->>Bus: close()
    Bus->>Consumer: onDone()
```

---

### Practice

```dart
import 'dart:async';

Future<void> main() async {
  final controller = StreamController<int>();

  final subscription = controller.stream.listen(
    (value) => print('Data received: $value'),
    onError: (error) => print('Handled Error: $error'),
    onDone: () => print('Stream has safely completed.'),
    cancelOnError: false, // Allows stream to stay open after errors
  );

  controller.add(1);
  controller.addError(Exception('Transient socket timeout'));
  controller.add(2);

  await controller.close();
  await subscription.cancel();
}
```

---

### Production Error Strategies

In real Flutter applications:
1. Never leave stream errors unhandled: an unhandled stream error bubbles up as an uncaught asynchronous error in Dart, which can crash the isolate.
2. In Flutter UI, translate raw exceptions into human-friendly domain states (e.g., displaying a retry banner instead of a raw stack trace).
3. Use the `.handleError()` stream transformer to intercept and swallow or map errors before they reach the UI widget layer:

```dart
final sanitizedStream = rawStream.handleError((error) {
  logErrorToCrashlytics(error);
  // Transform or suppress error as appropriate
});
```
