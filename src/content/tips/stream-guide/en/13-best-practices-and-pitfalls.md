## 13. Best Practices, Pitfalls & Memory Leaks

### Theory & Engineering Standards

Mastering streams requires discipline around object lifecycles, memory boundaries, and separation of concerns. Violating these rules leads to memory leaks, phantom state mutations, and hard-to-diagnose race conditions.

> **Academic Citations**:
> - [[Dart API: Stream (D3)]](https://api.dart.dev/dart-async/Stream-class.html)
> - [[Dart API: StreamController (D4)]](https://api.dart.dev/dart-async/StreamController-class.html)
> - [[Dart API: StreamSubscription (D5)]](https://api.dart.dev/dart-async/StreamSubscription-class.html)
> - [[Flutter API: StreamBuilder (F1)]](https://api.flutter.dev/flutter/widgets/StreamBuilder-class.html)

---

### The Ten Golden Rules of Dart Streams

1. **Choose the Right Primitive**: Use `Future` for unary request/response operations; use `Stream` strictly for sequences of temporal events.
2. **Never Create Streams in `build()`**: Always store streams in `initState()`, a StateNotifier, or a Bloc to ensure reference stability across rebuilds.
3. **Always Close Controllers**: If you create a `StreamController`, you own its lifecycle. You must invoke `.close()` in `dispose()` or the object destructor.
4. **Cancel Explicit Subscriptions**: Always retain a reference to manual `StreamSubscription` instances and call `await subscription.cancel()` when tearing down.
5. **Handle Errors Explicitly**: Never omit `onError` or assume streams will only produce happy-path payloads.
6. **Prefer Single-Subscription by Default**: Use broadcast streams only when multiple disparate listeners truly require access to the exact same stream.
7. **Remember: Broadcast Does Not Replay**: Late subscribers to a broadcast stream will miss past emissions. Store current state explicitly in a repository if persistence is needed.
8. **Avoid Controller Hoarding**: Do not wrap an existing `Stream` in a redundant `StreamController` just to pass it along. Expose the original stream directly.
9. **Separate Producer from Consumer**: Producers should emit domain events; consumers should react to them. Avoid tight coupling between event emission and presentation logic.
10. **Respect Native Resource Lifecycles**: When streams originate from device sensors, sockets, or timers, pause or cancel them when the app transitions into the background.

---

### Common Pitfalls & Resolution Matrix

| Anti-Pattern / Pitfall | Technical Consequence | Architectural Fix |
| :--- | :--- | :--- |
| **Unclosed `StreamController`** | Controller remains in memory; listeners never receive `onDone`; memory leak. | Invoke `_controller.close()` inside the `State.dispose()` method. |
| **Orphaned `StreamSubscription`** | Callbacks fire on unmounted widgets, causing `setState() called after dispose()` crashes. | Save `StreamSubscription` to a variable and invoke `.cancel()` in `dispose()`. |
| **Stream instanced in `build()`** | Subscriptions are destroyed and recreated on every layout frame, dropping events. | Move stream creation to `initState()` or an injected provider. |
| **Missing error handlers** | Unhandled asynchronous exceptions bubble up and crash the isolate. | Add `onError` callback in `listen()` or check `snapshot.hasError` in `StreamBuilder`. |
| **Using broadcast for state caching** | New screens mount and receive `null` or stuck loading state because events already passed. | Maintain latest state in a StateNotifier, ValueNotifier, or Bloc. |
