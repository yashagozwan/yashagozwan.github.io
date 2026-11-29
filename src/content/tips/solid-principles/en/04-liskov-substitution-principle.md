## 4. Liskov Substitution Principle (LSP)

> *“Subtypes must be substitutable for their base types without altering program correctness.”*

### Theory

LSP states that if `S` is a subtype of `T`, objects of type `T` in a program may be replaced with objects of type `S` without altering any of the desirable properties of that program (correctness, task performed, etc.). The test is not merely whether a class can syntactically inherit from another or share method names; the essential test is **behavioral contract compliance**.

*Functional Design* underscores that every implementation must adhere to the semantic expectations of the functions consuming it. Martin's employee example shows that an implementation returning a value that violates the boolean semantic contract can corrupt payroll calculations [2, pp. 138–142].

Martin also discusses the classic **Square and Rectangle** problem to caution that intuitive real-world or mathematical "is-a" relationships do not automatically constitute valid subtype relationships in software. Software abstractions must be judged strictly by the behavioral contracts required by the calling code [2, pp. 142–147].

```mermaid
flowchart TD
    Client["Caller: notifyUser(Notifier notifier, String message)"] --> Contract["abstract class Notifier<br/>• send(message): Future(void)"]
    
    Contract -.-> OK1["EmailNotifier<br/>(Delivers actual email: Fulfills Contract)"]
    Contract -.-> OK2["PushNotifier<br/>(Delivers push notice: Fulfills Contract)"]
    Contract -.-> Fail["DisabledNotifier<br/>(Throws UnsupportedError: Violates LSP!)"]

    classDef iface fill:#18181b,stroke:#27272a,stroke-width:2px,color:#fafafa;
    classDef valid fill:#f4f4f5,stroke:#16a34a,stroke-width:2px,color:#09090b;
    classDef invalid fill:#fef2f2,stroke:#dc2626,stroke-width:2px,color:#991b1b;

    class Contract iface;
    class OK1,OK2 valid;
    class Fail invalid;
```

---

### Practice

Suppose a system defines a notification contract. Every implementation must genuinely process messages according to the contract, without silently altering the operational meaning.

#### Contract and Compliant Implementations (LSP Satisfied)

```dart
abstract class Notifier {
  Future<void> send(String message);
}

class EmailNotifier implements Notifier {
  @override
  Future<void> send(String message) async {
    print('Sending email: $message');
  }
}

class PushNotifier implements Notifier {
  @override
  Future<void> send(String message) async {
    print('Sending push notification: $message');
  }
}

Future<void> notifyUser(
  Notifier notifier,
  String message,
) async {
  await notifier.send(message);
}
```

`EmailNotifier` and `PushNotifier` can be freely substituted anywhere `Notifier` is expected because both satisfy the contract: accepting a message and asynchronously dispatching it.

#### Contract Violation (LSP Broken)

```dart
class DisabledNotifier implements Notifier {
  @override
  Future<void> send(String message) async {
    throw UnsupportedError('Notification dispatch is disabled');
  }
}
```

If `DisabledNotifier` is passed into a process expecting messages to be delivered, program behavior breaks unexpectedly. While `DisabledNotifier` syntactically matches the method signature, it completely violates the behavioral expectations of the `Notifier` contract.

---

### Explanation

LSP teaches that type substitutability cannot be evaluated solely by method signatures or structure. Developers must understand what the abstraction promises and guarantee that every subtype fulfills those promises.

- Method parameters and return values must conform to expected behavioral contracts.
- Implementations must not introduce unexpected preconditions or throw unanticipated runtime errors on normal invocations.
- Do not construct inheritance hierarchies merely because two real-world concepts share an intuitive "is-a" relationship in spoken language.

If an implementation cannot perform notification dispatch, it should not implement `Notifier`, or a different contract should be designed to reflect optional or conditional dispatching.

> **Code Review Question**
> *Can all implementations of this abstraction genuinely substitute for one another without requiring callers to check concrete types or handle unexpected exceptions?*

*References*: [2] *Functional Design*, pp. 138–147; [1] *Clean Architecture*, Chapter 9.
