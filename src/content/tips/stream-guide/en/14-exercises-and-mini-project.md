## 14. Exercises, Mini Project & Coding Challenges

### Foundational Coding Exercises

Test your understanding with these focused exercises before tackling the mini-project:

1. **Sequential Generator**: Write a function `Stream<int> countToFive()` that yields integers 1 through 5 with a 1-second delay between each. Consume it using `await for`.
2. **String Transformation**: Use the `.map()` operator on a stream of integers to transform each event into a formatted string: `'Metric: #x'`.
3. **Manual Status Dispatcher**: Create a `StreamController<String>` that emits three application statuses (`'Booting'`, `'Authenticating'`, `'Ready'`), includes an `onError` and `onDone` handler, and cleanly closes the controller.

---

### Mini-Project: Live Connection & Sync Status Monitor

Build a self-contained Flutter screen that simulates a multistage background synchronization process:
- The process emits four sequential statuses with 1-second pauses: `'Initializing'`, `'Connecting to Gateway'`, `'Downloading Differential Payload'`, and `'Sync Completed'`.
- The UI displays an active progress spinner while events arrive.
- The UI displays the latest status badge in a clean card.
- A **"Restart Sync"** button cancels any existing in-flight stream and starts a fresh one without leaking subscriptions or causing duplicate event loops.

```dart
import 'dart:async';
import 'package:flutter/material.dart';

class LiveStatusMonitorPage extends StatefulWidget {
  const LiveStatusMonitorPage({super.key});

  @override
  State<LiveStatusMonitorPage> createState() => _LiveStatusMonitorPageState();
}

class _LiveStatusMonitorPageState extends State<LiveStatusMonitorPage> {
  Stream<String>? _statusStream;
  int _sessionCount = 0;

  @override
  void initState() {
    super.initState();
    _startSyncProcess();
  }

  void _startSyncProcess() {
    setState(() {
      _sessionCount++;
      _statusStream = _createSyncStream(_sessionCount);
    });
  }

  // Asynchronous generator simulating network sync stages
  Stream<String> _createSyncStream(int session) async* {
    yield 'Initializing Sync Session #$session...';
    await Future.delayed(const Duration(seconds: 1));

    yield 'Connecting to Remote Cluster...';
    await Future.delayed(const Duration(seconds: 1));

    yield 'Synchronizing Database Records...';
    await Future.delayed(const Duration(seconds: 1));

    yield 'Sync Completed Successfully! ✅';
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Live Status Monitor')),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              StreamBuilder<String>(
                stream: _statusStream,
                builder: (context, snapshot) {
                  if (snapshot.connectionState == ConnectionState.waiting) {
                    return const CircularProgressIndicator();
                  }

                  final isDone = snapshot.connectionState == ConnectionState.done;

                  return Container(
                    padding: const EdgeInsets.all(20),
                    decoration: BoxDecoration(
                      color: isDone ? Colors.green.shade50 : Colors.blue.shade50,
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(
                        color: isDone ? Colors.green.shade300 : Colors.blue.shade300,
                      ),
                    ),
                    child: Column(
                      children: [
                        Text(
                          snapshot.data ?? 'Awaiting sync...',
                          style: TextStyle(
                            fontSize: 18,
                            fontWeight: FontWeight.bold,
                            color: isDone ? Colors.green.shade900 : Colors.blue.shade900,
                          ),
                          textAlign: TextAlign.center,
                        ),
                        if (!isDone) ...[
                          const SizedBox(height: 16),
                          const LinearProgressIndicator(),
                        ],
                      ],
                    ),
                  );
                },
              ),
              const SizedBox(height: 32),
              ElevatedButton.icon(
                onPressed: _startSyncProcess,
                icon: const Icon(Icons.refresh),
                label: const Text('Restart Sync Process'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
```

---

### Verification Checklist

- [x] Status strings transition smoothly one by one through the Stream.
- [x] Loading animations indicate pending events.
- [x] UI updates to a green completion card once `ConnectionState.done` is reached.
- [x] Pressing "Restart Sync" restarts the sequence gracefully without memory leaks.
