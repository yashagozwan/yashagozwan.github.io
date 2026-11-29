## 3. Step-by-Step Setup & Configuration Entry Point

### Practice

#### Step 1: Add Dependencies to `pubspec.yaml`

In your Flutter or pure Dart project, add `get_it` and `injectable` under `dependencies`, and `injectable_generator` and `build_runner` under `dev_dependencies`:

```yaml
dependencies:
  flutter:
    sdk: flutter
  get_it: ^7.7.0
  injectable: ^2.5.0

dev_dependencies:
  build_runner: ^2.4.13
  injectable_generator: ^2.6.2
```

#### Step 2: Create the Global Injection Config (`injection.dart`)

Create a file named `lib/injection.dart` (or `lib/core/di/injection.dart`). This file establishes the `GetIt` container instance and declares the initialization function:

```dart
import 'package:get_it/get_it.dart';
import 'package:injectable/injectable.dart';

// Import the generated configuration file (must match this name)
import 'injection.config.dart';

final GetIt getIt = GetIt.instance;

@InjectableInit(
  initializerName: 'init', // default is 'init'
  preferRelativeImports: true,
  asExtension: true, // generates getIt.init() extension method
)
Future<void> configureDependencies() async {
  await getIt.init();
}
```

#### Step 3: Initialize in `main.dart`

In your application's `main()` entry point, invoke `configureDependencies()` before running the application:

```dart
import 'package:flutter/material.dart';
import 'injection.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Initialize all injected dependencies before starting UI
  await configureDependencies();
  
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      home: Scaffold(
        body: Center(child: Text('Dependencies Configured Successfully!')),
      ),
    );
  }
}
```

---

### Explanation

- `@InjectableInit()` tells `injectable_generator` to inspect all annotated classes across your project.
- Setting `asExtension: true` creates a clean syntax extension on `GetIt`: `getIt.init()`.
- If any of your dependencies use `@preResolve` (such as `SharedPreferences`), `getIt.init()` returns a `Future`, which is why `configureDependencies()` and `main()` are marked `async`.
