## 2. What is a Stream?

### Theory

A **Stream** is an asynchronous pipeline of data and events. Unlike a `Future`—which represents a single promise that delivers exactly one value and then terminates—a `Stream` can emit **zero, one, or multiple discrete events over time**, eventually closing with a completion event or an error.

To understand this conceptually, contrast a downloaded video file with a live broadcast:
- A **Future** is like downloading an entire MP4 video file: nothing is ready until the whole download finishes.
- A **Stream** is like watching a live video stream: data arrives frame by frame (event by event), and your player renders each chunk immediately as it arrives.

> **Academic Citations**:
> - [[Dart API: Stream<T> (D3)]](https://api.dart.dev/dart-async/Stream-class.html) — Formal contract of the asynchronous event channel in Dart core.

| Real-World Use Case | Architectural Reason for Choosing Stream |
| :--- | :--- |
| **GPS Geolocation** | Device coordinates continuously update as the user moves physically. |
| **Network Connectivity** | Connectivity status dynamically alternates between Online, Wi-Fi, Cellular, and Offline. |
| **WebSocket / Chat** | Incoming chat messages arrive sporadically throughout an active socket lifecycle. |
| **Search Autocomplete** | Keyboard debounce streams produce new query events on every keystroke. |
| **Periodic Tickers / Timers** | System clock ticks emit pulses at predictable intervals. |

```mermaid
flowchart LR
    subgraph StreamTimeline["Temporal Event Emission"]
        E1["Event: 1<br/><i>t = 0s</i>"] -->|1s delay| E2["Event: 2<br/><i>t = 1s</i>"]
        E2 -->|1s delay| E3["Event: 3<br/><i>t = 2s</i>"]
        E3 -->|Closes| EDone["<b>Done</b><br/><i>Stream Completed</i>"]
    end
```

---

### Practice

```dart
// Creating a simple asynchronous integer generator stream
Stream<int> getNumbers() async* {
  yield 1;
  yield 2;
  yield 3;
}

Future<void> main() async {
  print('Listening to stream events:');
  
  // Consuming the stream sequentially using await for
  await for (final number in getNumbers()) {
    print('Received event: $number');
  }
  
  print('Stream finished.');
}
```

---

### Explanation

- `Stream<int>` denotes a typed event channel that yields integer payloads.
- The `async*` modifier designates this function as an **asynchronous generator**, enabling the use of `yield` to push events into the stream.
- The `yield` statement injects a discrete value into the output channel and suspends until the consumer is ready to process the next value.
- When all `yield` statements finish and the function returns, Dart automatically sends a **done notification** and disposes of the internal generator state.

**Expected Console Output**:
```text
Listening to stream events:
Received event: 1
Received event: 2
Received event: 3
Stream finished.
```

---

### Hands-On Exercise

Implement a function `getNames()` that emits three developer names sequentially using `yield`. Listen to the stream using an `await for` loop and print each name with a prefix.
