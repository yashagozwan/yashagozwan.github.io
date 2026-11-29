## 3. Open-Closed Principle (OCP)

> *“Software entities should be open for extension, but closed for modification.”*

### Theory

OCP is famously summarized as: software should be open for extension, but closed for modification. This means that when new business requirements arise, a well-structured design allows us to add new behaviors through pre-designed extension points, without modifying existing, stable, tested source code.

This does not mean code can never be touched; bug fixes and design refactorings naturally require code changes. The essence of OCP is to minimize the need to repeatedly modify stable core modules every time a new behavioral variation is introduced.

In *Functional Design*, Martin uses the classic character copy program as an illustration: the high-level policy of copying characters remains completely unchanged while the reading source and writing destination can be replaced at will. Abstraction insulates high-level policy from low-level device details [2, pp. 131–138].

```mermaid
flowchart TD
    Client["Client / ShippingCostCalculator<br/>(Stable, Closed for Modification)"] --> Abstr["abstract class ShippingStrategy<br/>(Abstraction Extension Point)"]
    Abstr -.-> Impl1["RegularShipping<br/>(weight * 5000)"]
    Abstr -.-> Impl2["ExpressShipping<br/>(weight * 9000)"]
    Abstr -.-> Impl3["SameDayShipping<br/>(weight * 15000)"]

    classDef stable fill:#f4f4f5,stroke:#27272a,stroke-width:2px,color:#09090b;
    classDef iface fill:#18181b,stroke:#27272a,stroke-width:2px,color:#fafafa;
    classDef ext fill:#fafafa,stroke:#71717a,stroke-width:1px,stroke-dasharray: 5,color:#09090b;

    class Client stable;
    class Abstr iface;
    class Impl1,Impl2,Impl3 ext;
```

---

### Practice

Suppose an e-commerce platform needs to calculate shipping costs. Initially, only regular shipping exists, but business soon expands to offer express and same-day delivery.

#### Problematic Code: Rigid Branching

```dart
class ShippingCostCalculator {
  double calculate(String type, double weight) {
    if (type == 'regular') {
      return weight * 5000;
    } else if (type == 'express') {
      return weight * 9000;
    } else if (type == 'same_day') {
      return weight * 15000;
    }

    throw ArgumentError('Unknown shipping type: $type');
  }
}
```

Every new delivery option forces direct edits inside `calculate()`. As shipping variations increase, nested conditionals grow and the risk of breaking existing delivery types escalates.

#### Clean Design: Polymorphic Extension Points

```dart
abstract class ShippingStrategy {
  double calculate(double weight);
}

class RegularShipping implements ShippingStrategy {
  @override
  double calculate(double weight) => weight * 5000;
}

class ExpressShipping implements ShippingStrategy {
  @override
  double calculate(double weight) => weight * 9000;
}

class SameDayShipping implements ShippingStrategy {
  @override
  double calculate(double weight) => weight * 15000;
}

class ShippingCostCalculator {
  double calculate(
    ShippingStrategy strategy,
    double weight,
  ) {
    return strategy.calculate(weight);
  }
}
```

Usage example:

```dart
final calculator = ShippingCostCalculator();

final cost = calculator.calculate(
  ExpressShipping(),
  2.0,
);

print(cost); // 18000
```

---

### Explanation

`ShippingCostCalculator` does not need to know all possible shipping types. It depends solely on the `ShippingStrategy` contract. When a new service (such as `InstantDroneShipping`) is launched, developers simply create a new class implementing the contract.

- Core calculation logic interacts strictly through the `ShippingStrategy` abstraction.
- Algorithm variations reside inside their respective strategy implementations.
- Introducing `SameDayShipping` requires zero changes to `ShippingCostCalculator`.

OCP does not dictate that all systems must use inheritance or the Strategy pattern. Abstractions should be chosen based on anticipated variation vectors and real domain needs.

> **Code Review Question**
> *If a new behavioral variant is added, are we forced to modify conditionals in the core stable module? Can that variant instead be added as a fresh implementation of a domain contract?*

*References*: [2] *Functional Design*, pp. 131–138 (abstraction via functions, vtables, and multimethods); [1] *Clean Architecture*, Chapter 8.
