## 1. Introduction: What is SOLID?

SOLID is a set of five software design principles that guide developers in organizing modules, classes, and dependencies so that system modifications remain manageable, testable, and robust against software decay. These principles are not strict programming language syntax rules, nor are they a mandate to artificially create as many classes or interfaces as possible.

In *Clean Architecture*, Robert C. Martin explains that these principles operate at the module level. They help create intermediate-level software structures that tolerate change, are easy to understand, and serve as the foundation for components used across complex systems [1, pp. 62–63].

The five principles can be summarized as follows:

| Letter | Principle Name | Core Architectural Idea |
| :---: | :--- | :--- |
| **S** | Single Responsibility Principle (SRP) | A module should be responsible to one, and only one, actor. |
| **O** | Open-Closed Principle (OCP) | Software entities should be extendable without modifying existing stable source code. |
| **L** | Liskov Substitution Principle (LSP) | Derived subtypes must remain behaviorally substitutable for their base abstractions. |
| **I** | Interface Segregation Principle (ISP) | Clients should not be forced to depend upon operations they do not use. |
| **D** | Dependency Inversion Principle (DIP) | High-level policies should not depend on low-level details; both should depend on abstractions. |

### Why is SOLID Important?

Software continuously changes because business requirements, domain rules, user needs, and technologies evolve. When software modules that change for different reasons are tightly coupled, even a minor change can force developers to modify and re-test numerous unrelated parts of the codebase. SOLID helps manage these coupling boundaries so that changes remain localized and controlled.

> **Understand the Goal, Not Just Memorization**
> The goal of SOLID is not to make code look sophisticated or saturated with arbitrary abstractions. Its purpose is to keep software understandable, testable, and adaptable as requirements grow over time.

### A Critical Note on SRP
The term "single responsibility" is frequently misunderstood as "every class must do only one tiny task." In *Clean Architecture*, Martin emphasizes that SRP is properly understood as **one reason to change**, or **one actor** who is served by that module [1, pp. 64–66].

*References*: [1] *Clean Architecture*, Design Principles Introduction & Chapter 7; [2] *Functional Design*, Chapter 12.
