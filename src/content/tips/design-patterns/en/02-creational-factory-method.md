## 2. Factory Method & Abstract Factory Patterns

### Theory

In Object-Oriented Programming, direct instantiation using the `new` keyword (or direct constructor calls in Dart) binds your client code to concrete implementations. This violates the **Open-Closed Principle (OCP)** and the **Dependency Inversion Principle (DIP)**: whenever a new variant is introduced, every caller instantiating the class must be modified.

- **Factory Method**: Defines an interface for creating an object, but lets subclasses decide which class to instantiate. It defers instantiation from the client to specialized creator methods.
- **Abstract Factory**: Provides an interface for creating families of related or dependent objects without specifying their concrete classes (e.g., creating UI suites like Material and Cupertino buttons, dialogs, and sliders).

### Practice

Here is an architectural implementation in Dart demonstrating how a `NotificationFactory` allows extending notification channels without modifying the core business dispatcher:

```dart
// 1. Common Product Abstraction
abstract class NotificationService {
  Future<void> send(String recipient, String message);
}

// 2. Concrete Product Implementations
class EmailNotificationService implements NotificationService {
  @override
  Future<void> send(String recipient, String message) async {
    print('Sending Email to $recipient: $message');
  }
}

class PushNotificationService implements NotificationService {
  @override
  Future<void> send(String recipient, String message) async {
    print('Dispatching FCM Push to device $recipient: $message');
  }
}

class SmsNotificationService implements NotificationService {
  @override
  Future<void> send(String recipient, String message) async {
    print('Sending SMS via Twilio to $recipient: $message');
  }
}

// 3. Creator / Factory Abstraction
abstract class NotificationDialogFactory {
  NotificationService createService();

  Future<void> notifyUser(String recipient, String message) async {
    final service = createService();
    await service.send(recipient, message);
  }
}

// 4. Concrete Creators
class EmailAlertFactory extends NotificationDialogFactory {
  @override
  NotificationService createService() => EmailNotificationService();
}

class PushAlertFactory extends NotificationDialogFactory {
  @override
  NotificationService createService() => PushNotificationService();
}
```

### Explanation

1. **Decoupling Creation from Usage**: The caller `notifyUser()` works strictly against the `NotificationService` contract. It neither knows nor cares whether the message travels via SMTP, Firebase Cloud Messaging, or an SMS gateway.
2. **Open-Closed Compliance**: When marketing requires a new WhatsApp notification channel, you simply write `WhatsAppNotificationService` and a corresponding `WhatsAppAlertFactory`. Zero existing classes are modified.
3. **Relation to `injectable`**: In modern Flutter applications, `injectable` takes this concept further: by annotating classes with `@injectable` and abstract bindings (`@LazySingleton(as: NotificationService)`), the generator creates the factory functions for you behind the scenes.
