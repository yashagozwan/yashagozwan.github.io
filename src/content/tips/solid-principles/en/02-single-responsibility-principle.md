## 2. Single Responsibility Principle (SRP)

> *“A module should have one, and only one, reason to change.”*

### Theory

SRP states that a module should be responsible to **one actor**. An *actor* is not necessarily an individual human; an actor is a group of people, a department, or stakeholders who request changes for a cohesive operational reason.

Consider an enterprise organization:
- **Finance Department (CFO)**: focuses on compensation policies, tax calculations, and payroll rules.
- **Human Resources & Operations (COO)**: focuses on attendance logs, timesheets, and work hour reporting.
- **Database Administrators / IT Architects (CTO)**: focuses on persistence layers, schema migrations, and storage optimization.

Each represents a distinct actor with completely independent drivers for change.

Therefore, SRP is **not** a dogmatic rule stating that a class must only contain a single method. A class may have multiple methods, provided that all those methods serve the same actor and business responsibility. Conversely, a class violates SRP even with very few methods if those methods change due to unrelated business drivers.

Robert C. Martin highlights the classic `Employee` class combining salary calculation, hours reporting, and database persistence. Because these three operations serve three distinct actors, changing the report formatting for the COO team risks accidentally breaking the CFO's payroll calculation [1, pp. 65–70].

```mermaid
flowchart TD
    subgraph Pelanggaran["Monolithic Design (Violates SRP)"]
        direction TB
        Act1["Actor: Finance Dept (CFO)"] --> Emp["Class Employee<br/>• calculatePay()<br/>• createHoursReport()<br/>• saveToDatabase()"]
        Act2["Actor: HR Operations (COO)"] --> Emp
        Act3["Actor: Database Admin (CTO)"] --> Emp
    end

    subgraph Solusi["Actor-Segregated Modules (Follows SRP)"]
        direction TB
        ActA["Actor: Finance (CFO)"] --> M1["PayCalculator<br/>• calculate()"]
        ActB["Actor: Operations (COO)"] --> M2["HoursReportFormatter<br/>• format()"]
        ActC["Actor: DBA (CTO)"] --> M3["EmployeeRepository<br/>• save()"]
    end
```

---

### Practice

The following Dart examples compare a problematic monolithic design against a clean SRP architecture.

#### Problematic Code: Mixing Multiple Drivers for Change

The `Employee` class below couples payroll, reporting, and database storage into a single unit:

```dart
class Employee {
  double calculatePay(int hours, double hourlyRate) {
    return hours * hourlyRate;
  }

  String createHoursReport(int hours) {
    return 'Total logged hours: $hours';
  }

  Future<void> saveToDatabase(Map<String, Object> data) async {
    // Simulated database write logic
  }
}
```

The `Employee` class above mixes three separate responsibilities: financial compensation rules, reporting formatting, and persistence mechanics. Modifying report formats forces developers to touch the very class that controls payroll financial rules and database writes.

#### Clean Design: Segregating by Actor

By partitioning modules according to the actor who requests the changes:

```dart
class PayCalculator {
  double calculate(int hours, double hourlyRate) {
    return hours * hourlyRate;
  }
}

class HoursReportFormatter {
  String format(int hours) {
    return 'Total logged hours: $hours';
  }
}

abstract class EmployeeRepository {
  Future<void> save(Map<String, Object> employee);
}
```

---

### Explanation

In the second design, each unit of code has a single clear reason to change:
- If payroll policies change, changes are isolated strictly inside `PayCalculator`.
- If reporting presentation changes, modifications are confined to `HoursReportFormatter`.
- If the storage mechanism moves from SQL to NoSQL, only the `EmployeeRepository` implementation is adjusted.

This separation does not mean every method in existence requires its own class. Separation should occur when real change drivers or business actors diverge. Creating excessive classes without real necessity can obscure program flow.

> **Code Review Question**
> *Do the methods in this class change for different operational reasons or at the behest of different business stakeholders? If yes, consider separating their responsibilities.*

*References*: [1] *Clean Architecture*, Chapter 7, Employee example and actor analysis, pp. 64–75; [2] *Functional Design*, pp. 126–131.
