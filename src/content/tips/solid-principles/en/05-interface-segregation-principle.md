## 5. Interface Segregation Principle (ISP)

> *“Clients should not be forced to depend upon operations they do not use.”*

### Theory

ISP advises that module interfaces or contracts should not force consuming clients to depend on methods they do not need. When an interface is overly broad ("fat"), a change to one unused operation can trigger unnecessary recompilations, re-testing, and redeployment for clients that have no interest in that operation.

In *Functional Design*, Martin explains that the word "interface" does not merely mean the language keyword `interface`. More broadly, an interface is the collection of access points or operations offered by a module. The principle is: group things that are used together, separate things that are used independently, and avoid depending on things you do not need [2, pp. 147–151].

```mermaid
flowchart TD
    subgraph Fat["Fat Interface (Violates ISP)"]
        direction TB
        C1["Text Document Client"] --> FatI["OfficeMachine<br/>• printDocument()<br/>• scanDocument()<br/>• sendFax()"]
        FatI -.-> BP["BasicPrinter<br/>(Forced to throw Error on scan & fax)"]
    end

    subgraph Segregated["Segregated Role Interfaces (Follows ISP)"]
        direction TB
        KlienPrint["Print Client"] --> I1["abstract class Printer<br/>• printDocument()"]
        KlienScan["Scan Client"] --> I2["abstract class Scanner<br/>• scanDocument()"]
        KlienFax["Fax Client"] --> I3["abstract class Fax<br/>• sendFax()"]

        I1 -.-> BP2["BasicPrinter<br/>(Only implements Printer)"]
        I1 -.-> MFP["MultiFunctionPrinter<br/>(implements Printer, Scanner, Fax)"]
        I2 -.-> MFP
        I3 -.-> MFP
    end
```

---

### Practice

Imagine a contract for an office machine that combines printing, scanning, and faxing operations. An application that only requires printing should not be forced to depend on scanning and faxing.

#### Problematic Code: Fat Interface

```dart
abstract class OfficeMachine {
  void printDocument(String document);
  void scanDocument();
  void sendFax(String document);
}

class BasicPrinter implements OfficeMachine {
  @override
  void printDocument(String document) {
    print('Printing: $document');
  }

  @override
  void scanDocument() {
    throw UnimplementedError('Scanner hardware not available');
  }

  @override
  void sendFax(String document) {
    throw UnimplementedError('Fax modem not available');
  }
}
```

`BasicPrinter` is forced to declare operations it cannot perform, leaving empty methods, runtime errors, or counterfeit behavior.

#### Clean Design: Segregated Role Contracts

```dart
abstract class Printer {
  void printDocument(String document);
}

abstract class Scanner {
  void scanDocument();
}

abstract class Fax {
  void sendFax(String document);
}

class BasicPrinter implements Printer {
  @override
  void printDocument(String document) {
    print('Printing: $document');
  }
}

class MultiFunctionPrinter implements Printer, Scanner, Fax {
  @override
  void printDocument(String document) {
    print('Printing: $document');
  }

  @override
  void scanDocument() {
    print('Scanning document to digital file');
  }

  @override
  void sendFax(String document) {
    print('Transmitting fax over telephone line: $document');
  }
}
```

---

### Explanation

Contracts are segregated by capability. `BasicPrinter` implements only `Printer`, whereas a high-end unit implements all three contracts simultaneously. Clients can now depend exclusively on the exact capabilities they consume:

- Print clients accept a `Printer`.
- Scanning clients accept a `Scanner`.
- Advanced multi-function devices satisfy multiple focused interfaces.

ISP does not mean that every individual method requires its own single-method interface. Segregation should mirror the natural operational groupings required by different clients.

> **Code Review Question**
> *Is any implementation forced to declare empty methods, throw UnimplementedError, or depend on operations it never invokes?*

*References*: [2] *Functional Design*, pp. 147–151, ATM example and conclusions; [1] *Clean Architecture*, Chapter 10.
