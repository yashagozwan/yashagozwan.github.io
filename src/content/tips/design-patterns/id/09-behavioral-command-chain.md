## 9. Command & Chain of Responsibility Patterns

### Teori

Dua pola perilaku ini memecahkan tantangan alur kerja dan eksekusi permintaan:

1. **Command Pattern**: Mengenkapsulasi sebuah permintaan (*request*) sebagai objek mandiri yang memuat seluruh informasi yang diperlukan untuk eksekusi tindakan tersebut. Transformasi ini memungkinkan kita mengoper tindakan sebagai argumen method, menunda atau mengantrekan eksekusi (*queueing*), serta mendukung **operasi pembatalan (Undo / Redo)**.
2. **Chain of Responsibility Pattern**: Mengalirkan permintaan di sepanjang rantai penangan (*handlers*). Setiap penangan yang menerima permintaan memiliki opsi untuk memprosesnya sendiri atau meneruskannya ke penangan berikutnya. Pola ini adalah dasar di balik **HTTP Interceptors** pada pustaka `Dio` dan sistem **Middleware** pada framework server.

### Praktik

#### Penerapan Command Pattern dengan Fitur Undo di Dart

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

#### Penerapan Chain of Responsibility untuk Pipeline Interceptor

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

### Penjelasan

1. **Keamanan Transaksional**: Objek Command menyimpan rekam jejak status (*checkpoints*) secara teratur, memungkinkan implementasi tumpukan undo, rollback transaksi, dan penyimpanan antrean offline.
2. **Penyusunan Rantai Modular**: Chain of Responsibility memecah validasi kompleks menjadi mata rantai terpisah dengan tanggung jawab tunggal (SRP) yang mudah diatur urutannya.
