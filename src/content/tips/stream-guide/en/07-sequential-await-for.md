## 7. Sequential Stream Iteration with await for

### Theory

In addition to `.listen()`, Dart provides the `await for` loop syntax. It allows developers to consume stream events in a clean, imperative sequential style inside an `async` function.

Under the hood, `await for` automatically subscribes to the stream, pauses the loop body until the next event arrives, executes the loop body with the yielded value, and automatically terminates once the stream emits a completion signal.

> **Academic Citations**:
> - [[Dart Lang: Asynchronous Programming (D1)]](https://dart.dev/language/async)
> - [[Dart API: Stream (D3)]](https://api.dart.dev/dart-async/Stream-class.html)

| Mechanism | Strengths | When to Choose |
| :--- | :--- | :--- |
| **`await for`** | Sequential, clean, synchronous-looking control flow; automatically catches errors via standard `try-catch`. | Batch jobs, command-line tools, linear processing pipelines where each event must finish processing before the next is read. |
| **`listen()`** | Explicit subscription management (`pause`, `resume`, `cancel`); fine-grained callback separation (`onDone`, `onError`). | State management, Flutter `StatefulWidget` lifecycle, long-lived event listeners. |

---

### Practice

```dart
Stream<String> orderTracker() async* {
  yield 'Order Created #9021';
  await Future.delayed(const Duration(milliseconds: 400));
  yield 'Payment Confirmed';
  await Future.delayed(const Duration(milliseconds: 400));
  yield 'Order Dispatched to Courier';
}

Future<void> main() async {
  print('Tracking order updates:');

  try {
    await for (final status in orderTracker()) {
      print('Status: $status');
    }
    print('All order statuses processed successfully.');
  } catch (error) {
    print('Failed to track order: $error');
  }
}
```

---

### Explanation

1. The loop executes one iteration per emitted event.
2. The code following the `await for` block executes **only after the stream closes**. If the stream never closes (e.g., an infinite broadcast ticker), code following the loop will never execute!
3. Standard Dart `try-catch` blocks wrap `await for` naturally, capturing any errors emitted by the stream during iteration.
