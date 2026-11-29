## 8. Practical Code Review Checklist

Use the following questions as discussion anchors during team code reviews or architectural design sessions. This checklist summarizes core ideas from Robert C. Martin's books into actionable engineering inquiries.

- **SRP** — Does this module have a single, well-defined reason to change? Does it serve a single business actor or a cohesive group of stakeholder requirements?
- **OCP** — Can new behavior or feature variants be added through appropriate extension points, without repeatedly modifying stable core modules?
- **LSP** — Does every subtype fulfill the behavioral contract of its abstraction? Can consuming callers use different implementations interchangeably without type checking or defensive try-catches?
- **ISP** — Do clients depend only on operations they actually consume? Are any implementing classes forced to declare dummy methods, throw `UnsupportedError`, or inherit unused baggage?
- **DIP** — Do high-level business policies depend on abstractions rather than concrete technical details? Can technical infrastructure (database, network, UI) be swapped or mocked from outside?

> **Do Not Apply Mechanically**
> Not every class requires an interface. Not every `if-else` is an OCP violation. Not every multi-method class violates SRP. Always evaluate design based on real drivers for change, behavioral contracts, and dependency direction.
