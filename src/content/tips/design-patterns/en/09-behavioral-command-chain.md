## 9. Command & Chain of Responsibility Patterns

### Theory

These two behavioral patterns solve workflow and request execution challenges:

1. **Command Pattern**: Encapsulates a request as a standalone object containing all information about the request. This transformation lets you pass requests as method arguments, delay or queue a request's execution, and support **reversible operations (Undo / Redo)**.
2. **Chain of Responsibility Pattern**: Passes requests along a chain of potential handlers. Upon receiving a request, each handler decides either to process the request or to pass it along the chain to the next handler. This is the exact pattern behind **HTTP Interceptors** in `Dio` and **Middleware** in backend frameworks.

### Practice

#### Command Pattern with Reversible Undo in Dart

```dart
// 1. Command Interface
abstract class EditorCommand {
  void execute();
  void undo();
}

// 2. Receiver (The business object being manipulated)
class TextDocument {
  String text = '';
  void insert(String newText) => text += newText;
  void deleteLast(int length) {
    if (length <= text.length) {
      text = text.substring(0, text.length - length);
    }
  }
}

// 3. Concrete Command: Insert Text
class InsertTextCommand implements EditorCommand {
  final TextDocument _doc;
  final String _addedText;

  InsertTextCommand(this._doc, this._addedText);

  @override
  void execute() => _doc.insert(_addedText);

  @override
  void undo() => _doc.deleteLast(_addedText.length);
}

// 4. Invoker: Tracks History for Undo / Redo
class CommandHistoryInvoker {
  final List<EditorCommand> _history = [];

  void executeCommand(EditorCommand command) {
    command.execute();
    _history.add(command);
  }

  void undoLast() {
    if (_history.isNotEmpty) {
      final lastCommand = _history.removeLast();
      lastCommand.undo();
    }
  }
}
```

#### Chain of Responsibility for Middleware / HTTP Interceptors

```dart
abstract class RequestHandler {
  RequestHandler? next;

  RequestHandler setNext(RequestHandler nextHandler) {
    next = nextHandler;
    return nextHandler;
  }

  Future<void> handle(Map<String, dynamic> request);
}

class AuthTokenHandler extends RequestHandler {
  @override
  Future<void> handle(Map<String, dynamic> request) async {
    if (!request.containsKey('token')) {
      throw Exception('401 Unauthorized: Missing bearer token');
    }
    print('[AUTH] Valid token found');
    await next?.handle(request);
  }
}

class RateLimitHandler extends RequestHandler {
  @override
  Future<void> handle(Map<String, dynamic> request) async {
    print('[RATE LIMIT] Request within quota');
    await next?.handle(request);
  }
}
```

### Explanation

1. **Transactional Safety**: Command objects cleanly store state checkpoints, enabling robust undo stacks, transaction rollbacks, and offline task queueing.
2. **Pipelining**: Chain of Responsibility creates composable filter chains where each link has a single responsibility (SRP).
