## 1. Introduction: What Are Design Patterns & Why Do We Need Them?

### Theory

In software engineering, **Design Patterns** are typical, battle-tested solutions to commonly occurring problems in software design. Rather than being finished libraries or ready-made algorithms that you can copy and paste directly into your program, a design pattern is an **architectural blueprint or concept** that demonstrates how to structure classes and objects to solve a recurring architectural challenge.

As cataloged by Alexander Shvets on [Refactoring.Guru](https://refactoring.guru/design-patterns) and originally formalized by the "Gang of Four" (Erich Gamma, Richard Helm, Ralph Johnson, and John Vlissides), design patterns are traditionally divided into three fundamental families:

1. **Creational Patterns**: Provide object creation mechanisms that increase flexibility and reuse of existing code (e.g., Factory Method, Abstract Factory, Builder, Prototype, Singleton).
2. **Structural Patterns**: Explain how to assemble objects and classes into larger, flexible structures while keeping them efficient and decoupled (e.g., Adapter, Decorator, Facade, Proxy, Composite).
3. **Behavioral Patterns**: Take care of effective communication and the assignment of responsibilities between disparate objects (e.g., Strategy, Observer, Command, Chain of Responsibility, State).

### The Synergy: SOLID, Design Patterns, and Dependency Injection

A common mistake among junior engineers is viewing SOLID, Design Patterns, and Dependency Injection (DI) as competing or disconnected ideas. In truth, they form an inseparable **trilogy of clean software craft**:

- **SOLID Principles** define the **architectural goals** (e.g., "modules should be open for extension but closed for modification", "depend on abstractions, not concretions").
- **Design Patterns** provide the **concrete blueprints** to achieve those goals (e.g., Strategy pattern implements OCP and DIP; Decorator pattern implements OCP without subclass explosion).
- **Dependency Injection (Injectable)** provides the **automated wiring mechanism** to compose those patterns together at runtime without hardcoded `new` expressions.

```mermaid
flowchart LR
    A["<b>1. Architectural Principles</b><br/>SOLID (The Goals)<br/><i>SRP • OCP • LSP • ISP • DIP</i>"]
    B["<b>2. Design Patterns</b><br/>Proven Blueprints<br/><i>Creational • Structural • Behavioral</i>"]
    C["<b>3. Automated Wiring</b><br/>IoC Container<br/><i>Injectable & get_it</i>"]

    A -->|Guides| B
    B -->|Assembled by| C
```

### Explanation

Without design patterns, developers frequently invent fragile, ad-hoc solutions to classic problems—resulting in monolithic God classes, rigid inheritance hierarchies, and unmaintainable `switch-case` statements. 

By mastering patterns through the lens of modern Dart and Flutter, you learn not just the structure of the pattern, but the **architectural trade-offs** and how to avoid over-engineering.
