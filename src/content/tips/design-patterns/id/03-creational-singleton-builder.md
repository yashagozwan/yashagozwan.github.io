## 3. Singleton & Builder Patterns

### Teori

Pola kreasi menjawab pertanyaan fundamental: **bagaimana sebuah objek diciptakan**. Dua pola yang sangat sering digunakan—sekaligus paling sering disalahpahami—adalah:

1. **Singleton**: Memastikan suatu class hanya memiliki satu instans tunggal dan menyediakan titik akses global ke instans tersebut.
   - *Singleton Tradisional*: Menggunakan properti statis (`MyClass._instance`). Kendati mudah ditulis, singleton global yang mutable menciptakan dependensi tersembunyi, kopling yang ketat, dan membuat pengujian unit (*unit testing*) menjadi sangat sulit.
   - *Singleton Modern Berbasis DI*: Dikelola oleh wadah Dependency Injection (seperti pustaka `injectable` dengan anotasi `@lazySingleton`). Class tersebut tetap berstatus class biasa dengan *constructor* standar yang mudah di-test, sementara siklus hidup instans tunggalnya dijamin oleh wadah IoC.
2. **Builder**: Memisahkan proses perakitan objek kompleks dari representasinya, sehingga proses pembuatan yang sama dapat menghasilkan representasi yang berbeda. Pola ini mencegah terjadinya *anti-pattern telescoping constructor* (constructor dengan 10+ parameter opsional).

### Praktik

#### Penerapan Builder Pattern untuk Objek Immutable Kompleks di Dart

```dart
// 1. Complex Immutable Product
class HttpRequestConfig {
  final String url;
  final String method;
  final Map<String, String> headers;
  final Map<String, dynamic> queryParams;
  final Duration timeout;
  final int retryCount;

  const HttpRequestConfig._({
    required this.url,
    required this.method,
    required this.headers,
    required this.queryParams,
    required this.timeout,
    required this.retryCount,
  });
}

// 2. Concrete Builder
class HttpRequestBuilder {
  String? _url;
  String _method = 'GET';
  final Map<String, String> _headers = {};
  final Map<String, dynamic> _queryParams = {};
  Duration _timeout = const Duration(seconds: 30);
  int _retryCount = 3;

  HttpRequestBuilder setUrl(String url) {
    _url = url;
    return this;
  }

  HttpRequestBuilder setMethod(String method) {
    _method = method.toUpperCase();
    return this;
  }

  HttpRequestBuilder addHeader(String key, String value) {
    _headers[key] = value;
    return this;
  }

  HttpRequestBuilder addQueryParam(String key, dynamic value) {
    _queryParams[key] = value;
    return this;
  }

  HttpRequestBuilder setTimeout(Duration timeout) {
    _timeout = timeout;
    return this;
  }

  HttpRequestConfig build() {
    if (_url == null || _url!.isEmpty) {
      throw StateError('Cannot build HttpRequestConfig without a valid URL');
    }
    return HttpRequestConfig._(
      url: _url!,
      method: _method,
      headers: Map.unmodifiable(_headers),
      queryParams: Map.unmodifiable(_queryParams),
      timeout: _timeout,
      retryCount: _retryCount,
    );
  }
}
```

### Penjelasan

1. **Fluent Interface**: *Method chaining* (`builder.setUrl(...).addHeader(...).build()`) menghasilkan kode yang self-documenting dan ekspresif.
2. **Enkapsulasi Validasi (*Invariants*)**: Method `build()` memastikan seluruh parameter wajib telah tervalidasi sebelum objek diinstansiasi, mencegah lahirnya objek yang setengah matang atau korup.
3. **Evolusi Singleton**: Hindari menulis `static final instance = Service._();` di dalam class logika bisnis. Serahkan pengelolaan siklus hidup instans tunggal kepada wadah IoC (`injectable`) agar kode tetap 100% ramah pengujian (*testable*).
