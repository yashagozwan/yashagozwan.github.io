## 3. Singleton & Builder Patterns

### Theory

Creational patterns solve the question of **how objects come into existence**. Two of the most commonly used—and frequently misunderstood—patterns are:

1. **Singleton**: Ensures a class has only one instance and provides a global point of access to it.
   - *Traditional Singleton*: Uses static fields (`MyClass._instance`). While convenient, global mutable singletons introduce hidden dependencies, tight coupling, and make unit testing notoriously difficult.
   - *Modern DI Singleton*: Managed by a Dependency Injection container (like `injectable` with `@lazySingleton`). The class itself remains a normal, testable class with standard constructors, while the container guarantees a single shared lifetime.
2. **Builder**: Separates the construction of a complex object from its representation, allowing the same construction process to create different representations. It avoids the **telescoping constructor anti-pattern** (constructors with 10+ optional parameters).

### Practice

#### Builder Pattern for Complex Immutable State in Dart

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

### Explanation

1. **Fluent Interface**: Method chaining (`builder.setUrl(...).addHeader(...).build()`) creates self-documenting code.
2. **Encapsulated Invariants**: The `build()` method validates that all required data is valid before the product is instantiated, preventing partially initialized or corrupted objects.
3. **Singleton Evolution**: Never write `static final instance = Service._();` inside your business classes. Instead, let your IoC container (`injectable`) handle single instance lifetimes, keeping your classes 100% instantiable for unit tests.
