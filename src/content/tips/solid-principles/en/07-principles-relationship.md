## 7. How the Five Principles Work Together

SOLID is most powerful when understood as a cohesive web of complementary principles, rather than five disconnected rules.

| Principle | Architectural Contribution |
| :---: | :--- |
| **SRP** | Separates code boundaries along different change drivers and distinct business actors. |
| **OCP** | Enables safe behavioral extensions without repeatedly rewriting stable core modules. |
| **LSP** | Guarantees that substitute implementations honor behavioral contracts, ensuring safe extension. |
| **ISP** | Keeps interfaces focused and lean so clients are never burdened by operations they do not need. |
| **DIP** | Inverts dependency directions so that core business policy is never locked to low-level technical details. |

### Robert C. Martin's Architectural Metaphor

In *Functional Design*, Robert C. Martin characterizes the relationship between these five principles with a profound metaphor [2, p. 152]:
- **OCP is the moral goal of software design**: the overarching purpose of architecture is a system that can gracefully grow without fragility.
- **SRP is the organizing force**: it guides us in grouping code by actors and change drivers.
- **LSP and ISP are warning flags**: LSP ensures abstractions remain consistent in behavior, while ISP ensures abstractions do not become bloated burdens.
- **DIP is the fundamental engineering mechanism**: dependency inversion is the structural tool that allows OCP, LSP, and ISP to become concrete code reality.

```mermaid
flowchart TD
    SRP["1. SRP: Partition Responsibilities<br/>(Isolate business rules from persistence details)"]
    DIP["2. DIP: Invert Dependency Direction<br/>(Use cases depend on domain contracts, not SQL)"]
    ISP["3. ISP: Segregate Lean Interfaces<br/>(Contracts expose only operations actually consumed)"]
    LSP["4. LSP: Honor Behavioral Contracts<br/>(Repository implementations guarantee reliable semantics)"]
    OCP["5. OCP: System Open for Extension<br/>(New storage adapters plug in without altering use cases)"]

    SRP --> DIP
    DIP --> ISP
    ISP --> LSP
    LSP --> OCP

    classDef step fill:#18181b,stroke:#27272a,stroke-width:2px,color:#fafafa;
    class SRP,DIP,ISP,LSP,OCP step;
```

### An Integrated Architectural Thought Flow

When designing a new feature, the five principles naturally flow together:
1. **Isolate business policy from external storage details** (*SRP*).
2. **Define the storage contract needed by the business policy, inverting dependencies inward** (*DIP*).
3. **Keep the contract focused exclusively on operations this use case needs** (*ISP*).
4. **Ensure all storage implementations strictly adhere to the contract without surprising exceptions** (*LSP*).
5. **Add new storage engines or mock test harnesses without modifying the original use case** (*OCP*).

*References*: [2] *Functional Design*, pp. 152–155; [1] *Clean Architecture*, Chapters 7–11.
