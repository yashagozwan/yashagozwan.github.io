## 1. Introduction: What is Injectable & Why Do We Need It?

### Theory

In modern software development, particularly when adhering to **Clean Architecture** and the **Dependency Inversion Principle (DIP)**, high-level business policies (such as Use Cases and BLoCs/Controllers) must depend on abstractions (interfaces) rather than concrete technical implementations.

In the Dart and Flutter ecosystem, the most popular and battle-tested tool for managing application dependencies is [`get_it`](https://pub.dev/packages/get_it). `get_it` is a high-performance **Service Locator** that allows you to register and retrieve dependencies anywhere in your app without needing a bulky widget tree context.

However, as applications scale to enterprise proportions (30+ repositories, 50+ use cases, multiple data sources, analytics, and network clients), configuring `get_it` manually introduces severe maintenance pain points:
1. **Manual Boilerplate**: You have to write dozens of lines registering instances: `getIt.registerLazySingleton<UserRepository>(() => UserRepositoryImpl(getIt<ApiClient>(), getIt<LocalDatabase>()))`.
2. **Registration Order Pitfalls**: If class `A` depends on class `B`, but you accidentally write the registration of `A` before `B`, your application crashes at runtime with a missing registration exception.
3. **Manual Parameter Wiring**: Every time you add a new constructor parameter to a repository or use case, you must manually update the `get_it` registration line across your codebase.

### The Solution: `injectable`

[`injectable`](https://github.com/Milad-Akarie/injectable) is an annotation-based code generator developed by **Milad Akarie** that sits on top of `get_it`. 

Instead of writing manual registrations, you simply annotate your Dart classes with annotations like `@injectable` or `@lazySingleton`. During the build step, [`build_runner`](https://pub.dev/packages/build_runner) scans your project and generates a fully wired, topologically sorted, and compile-time verified initialization function (`injection.config.dart`).

```mermaid
flowchart LR
    A["<b>1. Declarative Annotations</b><br/>@lazySingleton<br/>@injectable"]
    B["<b>2. build_runner</b><br/>injectable_generator<br/><i>Topological Sort</i>"]
    C["<b>3. injection.config.dart</b><br/>Generated wiring code<br/><i>Compile-time verified</i>"]

    A -->|Analyzes AST| B
    B -->|Generates Container| C
```

> **Key Architectural Takeaway**
> `injectable` does not replace `get_it`; it automates `get_it`. You get all the blazing-fast lookup speed of `get_it` with zero manual registration overhead and guaranteed topological order.
