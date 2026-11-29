## 5. Creating Streams with async* and yield

### Theory

In Dart, the cleanest way to author an asynchronous event stream is by declaring an **asynchronous generator function** decorated with the `async*` modifier. 

Within this generator:
- **`yield value`**: Emits a single event into the stream and suspends execution until the event consumer is ready.
- **`yield* stream`**: Delegates to and forwards all events from another stream, acting like an event passthrough pipe.

> **Academic Citations**:
> - [[Dart Lang: Asynchronous Generators (D2)]](https://dart.dev/language/async)
> - [[Dart API: Stream<T> (D3)]](https://api.dart.dev/dart-async/Stream-class.html)

```mermaid
flowchart TD
    Start["Call countdown()"] --> Loop{"i >= 1?"}
    Loop -- Yes --> Delay["await Future.delayed(1s)"]
    Delay --> Yield["yield i (Pushes event to subscriber)"]
    Yield --> Decr["i--"]
    Decr --> Loop
    Loop -- No --> Done["Auto-emit onDone() & Close"]
```

---

### Practice: Asynchronous Countdown Generator

```dart
// Countdown generator producing integer ticks
Stream<int> countdown() async* {
  for (var i = 5; i >= 1; i--) {
    await Future.delayed(const Duration(seconds: 1));
    yield i; // Emits current number
  }
}

Future<void> main() async {
  print('Countdown initiated:');
  
  await for (final second in countdown()) {
    print('T-minus $second seconds...');
  }

  print('Liftoff! 🚀');
}
```

---

### Advanced Composition: Delegation with `yield*`

When decomposing complex streams into smaller modular functions, `yield*` forwards every event from another stream without manual looping:

```dart
Stream<int> preamble() async* {
  yield 1;
  yield 2;
}

Stream<int> fullSequence() async* {
  // Forwards all events emitted by preamble()
  yield* preamble();
  
  // Continues with local events
  yield 3;
  yield 4;
}

Future<void> main() async {
  await for (final val in fullSequence()) {
    print('Sequence value: $val'); // Prints 1, 2, 3, 4
  }
}
```

---

### Explanation

1. The `async*` generator manages the underlying stream controller automatically, handling backpressure and listener presence behind the scenes.
2. If a listener cancels its subscription while the generator is awaiting an asynchronous delay, Dart gracefully cancels the generator's execution frame without leaking resources.
