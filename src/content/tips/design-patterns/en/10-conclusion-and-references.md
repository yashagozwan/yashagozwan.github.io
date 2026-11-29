## 10. Architectural Synthesis & References

### Theory & Decision Matrix

Design Patterns are not dogmatic laws; they are **proven tools**. The most dangerous phase in a developer's growth is the *"Golden Hammer"* phase: having just learned design patterns, trying to force every single pattern into every class.

Patterns introduce abstraction, indirection, and additional files. You should introduce a pattern only when the complexity of the problem genuinely warrants the abstraction.

### Design Pattern Selection Matrix

| Problem / Architectural Symptom | Recommended Pattern | SOLID Synergy |
| :--- | :--- | :--- |
| Direct `new` instantiations prevent swapping implementations or unit testing. | **Factory Method / Abstract Factory** | OCP, DIP |
| Constructors with 10+ parameters, inconsistent validation during setup. | **Builder** | SRP, Encapsulation |
| Foreign or legacy third-party SDK interface clashes with your Clean Architecture domain. | **Adapter** | DIP, Interface Segregation |
| Need to add logging, caching, or retries without mutating core business classes. | **Decorator** | OCP, SRP |
| Need to hide complex multi-step subsystems behind an intuitive client API. | **Facade** | ISP, Encapsulation |
| Giant `switch-case` statements picking between business algorithms. | **Strategy** | OCP, DIP |
| Multiple disparate modules must react to data changes without tight coupling. | **Observer** | OCP, Loose Coupling |
| Need to support undo/redo, task scheduling, or pipeline request filters. | **Command / Chain of Responsibility** | SRP, OCP |

---

### Authoritative References

1. **Refactoring.Guru — Design Patterns Catalog**
   Alexander Shvets. Comprehensive reference covering Creational, Structural, and Behavioral patterns with interactive visualizations.
   URL: [https://refactoring.guru/design-patterns](https://refactoring.guru/design-patterns)
2. **Design Patterns: Elements of Reusable Object-Oriented Software**
   Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides (Gang of Four). Addison-Wesley Professional (1994).
3. **Clean Architecture: A Craftsman's Guide to Software Structure and Design**
   Robert C. Martin. Prentice Hall (2017).
4. **Functional Design: Principles, Patterns, and Practices**
   Robert C. Martin. Pearson (2024).
