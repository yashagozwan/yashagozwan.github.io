## 12. Case Study: Production-Grade Manual Counter

### Theory

To understand how user actions trigger stream events and update the UI reactively, let us examine an interactive Counter. 

This case study illustrates the end-to-end pipeline:
1. **User Action**: Tapping a button triggers an event handler.
2. **Producer**: The handler pushes the new integer state into a `StreamController`.
3. **Stream**: The event travels through the pipeline.
4. **Consumer**: A `StreamBuilder` consumes the event and repaints the display.
5. **Lifecycle Management**: The `StreamController` is cleanly closed in `dispose()`.

> **Academic Citations**:
> - [[Flutter API: StreamBuilder (F1)]](https://api.flutter.dev/flutter/widgets/StreamBuilder-class.html)
> - [[Dart API: StreamController (D4)]](https://api.dart.dev/dart-async/StreamController-class.html)

```mermaid
flowchart LR
    Tap["1. User Taps FAB<br/><i>_increment()</i>"] --> Push["2. sink.add(_counter)<br/><i>StreamController</i>"]
    Push --> Stream["3. Stream Pipeline<br/><i>controller.stream</i>"]
    Stream --> SB["4. StreamBuilder<br/><i>AsyncSnapshot updated</i>"]
    SB --> UI["5. Screen Rebuilt<br/><i>Text shows new counter</i>"]
```

---

### Practice: Production-Grade Stateful Implementation

```dart
import 'dart:async';
import 'package:flutter/material.dart';

class ManualStreamCounterPage extends StatefulWidget {
  const ManualStreamCounterPage({super.key});

  @override
  State<ManualStreamCounterPage> createState() => _ManualStreamCounterPageState();
}

class _ManualStreamCounterPageState extends State<ManualStreamCounterPage> {
  // Controller managing integer count events
  final StreamController<int> _counterController = StreamController<int>.broadcast();

  int _count = 0;

  void _increment() {
    _count++;
    // Push new count event into the sink
    _counterController.add(_count);
  }

  @override
  void dispose() {
    // Crucial: close controller to release resources and inform listeners
    _counterController.close();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Manual Stream Counter')),
      body: Center(
        child: StreamBuilder<int>(
          stream: _counterController.stream,
          // initialData provides an immediate value before any event is emitted
          initialData: _count,
          builder: (context, snapshot) {
            return Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const Text(
                  'Current Reactive Count:',
                  style: TextStyle(fontSize: 16, color: Colors.grey),
                ),
                const SizedBox(height: 8),
                Text(
                  '${snapshot.data}',
                  style: const TextStyle(fontSize: 48, fontWeight: FontWeight.bold),
                ),
              ],
            );
          },
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _increment,
        tooltip: 'Increment',
        child: const Icon(Icons.add),
      ),
    );
  }
}
```

---

### Key Architectural Takeaways

1. **`initialData`**: Passing `initialData: _count` prevents an initial flicker or waiting state, rendering the current value on the very first frame.
2. **`dispose()` discipline**: The controller is guaranteed to close when the page pops from the navigation stack, preventing orphaned stream controllers in memory.
