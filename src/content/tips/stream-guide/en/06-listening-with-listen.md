## 6. Listening to Streams with listen() & Subscription Management

### Theory

The `.listen()` method is the standard low-level programmatic API for attaching observers to a `Stream`. It accepts three vital callbacks:
1. `onData`: Executed on every newly emitted data payload.
2. `onError`: Executed if an unhandled exception or error event is pushed into the stream.
3. `onDone`: Executed when the stream concludes and will emit no further events.

> **Academic Citations**:
> - [[Dart API: Stream.listen (D3)]](https://api.dart.dev/dart-async/Stream-class.html)
> - [[Dart API: StreamSubscription (D5)]](https://api.dart.dev/dart-async/StreamSubscription-class.html)

```mermaid
stateDiagram-v2
    [*] --> Subscribed: stream.listen()
    Subscribed --> DataReceived: onData(payload)
    DataReceived --> Subscribed: Next event
    Subscribed --> ErrorHandled: onError(exception)
    ErrorHandled --> Subscribed: If cancelOnError is false
    Subscribed --> Completed: onDone()
    Completed --> [*]
```

---

### Practice

```dart
import 'dart:async';

Stream<int> produceMetrics() async* {
  yield 10;
  yield 20;
  yield 30;
}

void main() {
  // Explicitly capturing the StreamSubscription handle
  final StreamSubscription<int> subscription = produceMetrics().listen(
    (value) {
      print('[DATA RECEIVED]: $value');
    },
    onError: (error) {
      print('[ERROR OCCURRED]: $error');
    },
    onDone: () {
      print('[STREAM COMPLETE]: No further events.');
    },
    cancelOnError: false, // Default is false
  );

  print('Listener registered successfully.');
}
```

---

### Subscription Cancellation: Preventing Memory Leaks

In Flutter applications, retaining an active `StreamSubscription` after a widget is unmounted leads to severe memory leaks and attempts to mutate detached state. Always cancel subscriptions when their lifecycle expires:

```dart
// Manually canceling a subscription
Future<void> cleanUp(StreamSubscription<dynamic> sub) async {
  // Await ensures all tear-down handlers complete cleanly
  await sub.cancel();
  print('Subscription torn down cleanly.');
}
```

---

### Explanation

- `listen()` registers non-blocking callbacks; the calling thread proceeds immediately to the next statement.
- The `cancelOnError` parameter determines whether the subscription should automatically self-terminate upon encountering the first error event. By default, it is `false`.
