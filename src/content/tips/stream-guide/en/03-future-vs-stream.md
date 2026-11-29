## 3. Future vs. Stream: Architectural Comparison

### Theory

While both `Future` and `Stream` are asynchronous abstractions in Dart, their design intentions and lifecycle behaviors diverge fundamentally:
- **`Future`** represents a **unary** asynchronous operation (one result or one error).
- **`Stream`** represents an **n-ary** sequence of asynchronous events (zero to infinite events, followed by optional errors and a completion signal).

> **Academic Citations**:
> - [[Dart Lang: Async Programming (D1)]](https://dart.dev/language/async)
> - [[Dart API: Stream<T> (D3)]](https://api.dart.dev/dart-async/Stream-class.html)
> - [[Dart API: Future<T> (D6)]](https://api.dart.dev/dart-async/Future-class.html)

| Evaluation Dimension | `Future<T>` | `Stream<T>` |
| :--- | :--- | :--- |
| **Cardinality of Emitted Events** | Exactly 1 value or 1 error | 0, 1, or $N$ events |
| **Typical Consumption Syntax** | `await` / `.then()` | `listen()` / `await for` |
| **Terminal Condition** | Auto-terminates once resolved/rejected | Terminates on explicit close, unhandled error, or generator exit |
| **Flutter Widget Equivalent** | `FutureBuilder<T>` | `StreamBuilder<T>` |
| **System Analogy** | An HTTP GET request | A persistent WebSocket connection |

```mermaid
flowchart TD
    subgraph FutureParadigm["Unary Model: Future&lt;T&gt;"]
        FReq["Initiate Call"] --> FWait["Pending Latency"]
        FWait --> FDone["Resolve Single Value (T) OR Error"]
    end

    subgraph StreamParadigm["Sequence Model: Stream&lt;T&gt;"]
        SOpen["Open Event Bus"] --> SE1["Event 1"]
        SE1 --> SE2["Event 2"]
        SE2 --> SE3["Event N..."]
        SE3 --> SClose["Done (onDone) / Error (onError)"]
    end
```

---

### Practice: Comparative Implementation

```dart
// Unary computation: resolves once and terminates
Future<int> getOneValue() async {
  await Future.delayed(const Duration(milliseconds: 300));
  return 100;
}

// Sequence computation: yields multiple values over time
Stream<int> getManyValues() async* {
  yield 100;
  await Future.delayed(const Duration(milliseconds: 300));
  yield 200;
  await Future.delayed(const Duration(milliseconds: 300));
  yield 300;
}

Future<void> main() async {
  // 1. Future consumption
  final singleValue = await getOneValue();
  print('Future output: $singleValue');

  // 2. Stream consumption
  await for (final streamValue in getManyValues()) {
    print('Stream output: $streamValue');
  }
}
```

---

### Explanation

When designing mobile applications, choosing the right abstraction prevents resource leaks and architectural complexity:
1. **Choose `Future`**: When the operation represents a single discrete round-trip (e.g., submitting a checkout form, authenticating with OAuth, reading an app settings configuration file).
2. **Choose `Stream`**: When the client must stay reactive to ongoing changes in external state (e.g., listening to Firebase Firestore document changes, GPS location provider, audio playback position, or push notifications).

---

### Hands-On Exercise

Determine whether `Future` or `Stream` is the optimal abstraction for each scenario:
1. Fetching a product catalog list on initial page mount.
2. Monitoring device battery percentage fluctuations while charging.
3. Submitting an order payment through a Stripe SDK.
Explain the architectural rationale behind your selection.
