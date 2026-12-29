---
title: Design Patterns
description: Resume-based interview questions and answers about Singleton, Factory, Strategy, and Adapter patterns.
---


## 1. What is the Singleton Design Pattern? <span class="study-question-id" data-study-id="dp-001" aria-hidden="true"></span>

**Answer:**

Singleton is a creational design pattern that ensures a class has only one instance throughout the application and provides a single point of access to that instance.

**Example in C#:**

```csharp
public sealed class AppSettings
{
    private static readonly AppSettings _instance = new AppSettings();

    private AppSettings() { }

    public static AppSettings Instance => _instance;

    public string ApplicationName = "MyApplication";
}
```

**Usage:**

```csharp
var settings = AppSettings.Instance;

Console.WriteLine(settings.ApplicationName);
```

Here:
- The constructor is private, so objects cannot be created from outside.
- A static field holds the single instance.
- The public `Instance` property provides access to it.

---

## 2. Why Do We Use Singleton? <span class="study-question-id" data-study-id="dp-002" aria-hidden="true"></span>

**Answer:**

We use Singleton when we need a single shared instance of a class across the application.

Common use cases:
- Application-wide configuration.
- Caching frequently accessed data.
- Shared feature flag management.
- Logging services (depending on the implementation).

**Example:**

Suppose multiple parts of an application need access to the same feature configuration.

Instead of creating a new configuration manager every time, we can share one instance.

```csharp
var featureManager1 = FeatureManager.Instance;
var featureManager2 = FeatureManager.Instance;

Console.WriteLine(
    ReferenceEquals(featureManager1, featureManager2)
); // True
```

This avoids unnecessary object creation and provides consistent shared state.

---

## 3. How Do You Implement Singleton in C#? <span class="study-question-id" data-study-id="dp-003" aria-hidden="true"></span>

**Answer:**

There are multiple ways to implement Singleton in C#. One simple and thread-safe approach is using a static readonly field.

**Example:**

```csharp
public sealed class DatabaseConfig
{
    private static readonly DatabaseConfig _instance =
        new DatabaseConfig();

    private DatabaseConfig() { }

    public static DatabaseConfig Instance
    {
        get { return _instance; }
    }
}
```

**Why is this thread-safe?**

The CLR guarantees that static field initialization is thread-safe. The instance is initialized only once when the class is initialized.

Another approach is using `Lazy<T>`:

```csharp
public sealed class AppCache
{
    private static readonly Lazy<AppCache> _instance =
        new Lazy<AppCache>(() => new AppCache());

    private AppCache() { }

    public static AppCache Instance => _instance.Value;
}
```

`Lazy<T>` provides thread-safe lazy initialization by default.

---

## 4. What Is Thread-Safe Singleton? <span class="study-question-id" data-study-id="dp-004" aria-hidden="true"></span>

**Answer:**

A thread-safe Singleton ensures that multiple threads accessing the class simultaneously cannot create multiple instances.

Without thread safety, two threads might check whether an instance exists at the same time and both create separate objects.

**Example using Lazy<T>:**

```csharp
public sealed class Logger
{
    private static readonly Lazy<Logger> _instance =
        new Lazy<Logger>(() => new Logger());

    private Logger() { }

    public static Logger Instance => _instance.Value;

    public void Log(string message)
    {
        Console.WriteLine(message);
    }
}
```

**Usage:**

```csharp
Logger.Instance.Log("Application started");
```

Even if multiple threads access `Logger.Instance` simultaneously, only one instance is created.

---

## 5. What Is the Difference Between Singleton Pattern and Singleton DI Lifetime? <span class="study-question-id" data-study-id="dp-005" aria-hidden="true"></span>

**Answer:**

Both aim to provide a shared instance, but they are implemented differently.

### Singleton Design Pattern

- Implemented directly inside a class.
- The class controls its own instance creation.
- Usually uses a private constructor and static property.
- Accessed through the class itself.

### Singleton DI Lifetime

- Managed by the Dependency Injection container.
- Registered using `AddSingleton()`.
- The DI container creates and shares one instance per service registration per container.

**Example: Singleton Pattern**

```csharp
public class AppConfig
{
    private static readonly AppConfig _instance = new();

    private AppConfig() { }

    public static AppConfig Instance => _instance;
}
```

**Example: Singleton DI Lifetime**

```csharp
builder.Services.AddSingleton<IAppConfig, AppConfig>();
```

Inject it wherever required:

```csharp
public class HomeController : Controller
{
    private readonly IAppConfig _config;

    public HomeController(IAppConfig config)
    {
        _config = config;
    }
}
```

**Interview Key Point:**

In ASP.NET Core, we generally prefer Dependency Injection with `AddSingleton()` because it provides better maintainability, testability, and loose coupling.

---

## 6. What Are the Disadvantages of Singleton? <span class="study-question-id" data-study-id="dp-006" aria-hidden="true"></span>

**Answer:**

Singleton has some disadvantages:

1. **Global State:** Shared mutable data can cause unexpected behavior.
2. **Testing Difficulties:** Direct static access makes mocking and unit testing harder.
3. **Thread Safety:** Shared mutable data needs proper synchronization.
4. **Tight Coupling:** Classes accessing Singleton directly become dependent on its implementation.
5. **Memory Lifetime:** The instance generally remains alive for the application's lifetime.

**Example:**

```csharp
public class Counter
{
    public int Count { get; set; }
}
```

If this object is shared across multiple threads, simultaneous updates to `Count` can cause race conditions.

Therefore, we should avoid using Singleton for objects that maintain request-specific or user-specific data.

---

## 7. Where Did You Implement Singleton in Your Project? <span class="study-question-id" data-study-id="dp-007" aria-hidden="true"></span>

**Answer (Based on My Resume):**

In my project, I implemented the Singleton pattern for a plan-based feature flag system.

We had different subscription plans, and certain features were enabled or disabled depending on the user's plan.

Instead of creating a new feature configuration manager every time, we used a shared instance to manage feature configuration and provide consistent access across the application.

**Example:**

```csharp
public sealed class FeatureManager
{
    private static readonly Lazy<FeatureManager> _instance =
        new Lazy<FeatureManager>(() => new FeatureManager());

    private FeatureManager() { }

    public static FeatureManager Instance => _instance.Value;

    public bool IsFeatureEnabled(string plan, string feature)
    {
        // Example logic
        if (plan == "Premium" && feature == "VideoUpload")
            return true;

        return false;
    }
}
```

**Usage:**

```csharp
bool isEnabled =
    FeatureManager.Instance.IsFeatureEnabled(
        "Premium",
        "VideoUpload"
    );
```

This allowed different parts of the application to access the same feature management logic.

**Note:** This is a simplified example for explaining the design pattern. Describe the actual implementation details from your project during the interview.

---

## 8. Why Did You Choose Singleton Instead of Scoped or Transient? <span class="study-question-id" data-study-id="dp-008" aria-hidden="true"></span>

**Answer:**

I chose Singleton because the feature configuration manager contained shared application-level configuration that could be reused across multiple requests.

The difference is:

| Lifetime | Instance Creation | Usage |
|---|---|---|
| Singleton | One instance per DI container | Shared application-level services |
| Scoped | One instance per HTTP request scope | Request-specific services |
| Transient | New instance every time requested | Lightweight, stateless services |

**Example in ASP.NET Core:**

```csharp
builder.Services.AddSingleton<IFeatureManager, FeatureManager>();

builder.Services.AddScoped<IUserService, UserService>();

builder.Services.AddTransient<IEmailFormatter, EmailFormatter>();
```

**Why Singleton?**

- Feature configuration was shared across requests.
- We wanted to avoid unnecessary object creation.
- The service did not need request-specific state.

**Important:** Singleton services should not directly depend on Scoped services because this can cause lifetime issues.

---

## 9. What is Factory Design Pattern? <span class="study-question-id" data-study-id="dp-009" aria-hidden="true"></span>

**Answer:**

Factory is a creational design pattern that provides a separate method or class for creating objects without exposing the object creation logic to the client.

Instead of creating objects directly using the `new` keyword, we delegate object creation to a Factory class.

**Example in C#:**

```csharp
public interface INotification
{
    void Send(string message);
}

public class EmailNotification : INotification
{
    public void Send(string message)
    {
        Console.WriteLine("Email: " + message);
    }
}

public class SmsNotification : INotification
{
    public void Send(string message)
    {
        Console.WriteLine("SMS: " + message);
    }
}

public class NotificationFactory
{
    public static INotification Create(string type)
    {
        if (type == "Email")
            return new EmailNotification();

        if (type == "SMS")
            return new SmsNotification();

        throw new ArgumentException("Invalid notification type");
    }
}
```

**Usage:**

```csharp
INotification notification =
    NotificationFactory.Create("Email");

notification.Send("Hello!");
```

Here, the client does not need to know how the notification object is created.

---

## 10. What Problem Does Factory Pattern Solve? <span class="study-question-id" data-study-id="dp-010" aria-hidden="true"></span>

**Answer:**

Factory Pattern solves the problem of tightly coupled object creation.

Without Factory Pattern, the client needs to know which concrete class to instantiate and how to create it.

**Without Factory Pattern:**

```csharp
INotification notification;

if (type == "Email")
{
    notification = new EmailNotification();
}
else
{
    notification = new SmsNotification();
}
```

If we introduce more notification types, we need to modify this logic in multiple places.

**With Factory Pattern:**

```csharp
INotification notification =
    NotificationFactory.Create(type);
```

Now object creation is centralized in one place.

**Benefits:**
- Reduces tight coupling.
- Centralizes object creation logic.
- Makes adding new implementations easier.
- Improves maintainability.

---

## 11. Explain Factory Pattern with a Real-World Example. <span class="study-question-id" data-study-id="dp-011" aria-hidden="true"></span>

**Answer:**

Consider an e-commerce application where users can receive notifications through Email, SMS, or Push Notifications.

Depending on the notification type, we need to create a different notification object.

Instead of creating objects directly throughout the application, we use a Notification Factory.

**Example:**

```csharp
public interface INotification
{
    void Send(string message);
}

public class EmailNotification : INotification
{
    public void Send(string message)
    {
        Console.WriteLine("Sending Email: " + message);
    }
}

public class SmsNotification : INotification
{
    public void Send(string message)
    {
        Console.WriteLine("Sending SMS: " + message);
    }
}

public class PushNotification : INotification
{
    public void Send(string message)
    {
        Console.WriteLine("Sending Push Notification: " + message);
    }
}
```

**Factory Class:**

```csharp
public class NotificationFactory
{
    public INotification Create(string type)
    {
        return type switch
        {
            "Email" => new EmailNotification(),
            "SMS" => new SmsNotification(),
            "Push" => new PushNotification(),
            _ => throw new ArgumentException("Invalid type")
        };
    }
}
```

**Usage:**

```csharp
var factory = new NotificationFactory();

var notification = factory.Create("Push");

notification.Send("Your order has been shipped!");
```

The factory decides which notification object should be created based on the requested type.

---

## 12. How Did You Implement Factory Pattern in Your Notification Architecture? <span class="study-question-id" data-study-id="dp-012" aria-hidden="true"></span>

**Answer (Based on My Resume):**

In my project, we had a notification architecture that supported multiple notification providers, including FCM and OneSignal.

The requirement was to support different notification providers without tightly coupling the application to their implementation.

We used the Factory Pattern to select the appropriate notification provider based on the configured notification type.

**Example:**

First, we created a common interface:

```csharp
public interface INotificationService
{
    Task SendNotificationAsync(
        string deviceToken,
        string message
    );
}
```

**Provider Implementations:**

```csharp
public class FcmNotificationService : INotificationService
{
    public async Task SendNotificationAsync(
        string deviceToken,
        string message)
    {
        // FCM notification logic
        Console.WriteLine("Sending through FCM");
    }
}

public class OneSignalNotificationService : INotificationService
{
    public async Task SendNotificationAsync(
        string deviceToken,
        string message)
    {
        // OneSignal notification logic
        Console.WriteLine("Sending through OneSignal");
    }
}
```

**Factory Class:**

```csharp
public class NotificationFactory
{
    public INotificationService Create(string provider)
    {
        return provider switch
        {
            "FCM" => new FcmNotificationService(),
            "OneSignal" => new OneSignalNotificationService(),
            _ => throw new ArgumentException("Invalid provider")
        };
    }
}
```

**Usage:**

```csharp
var factory = new NotificationFactory();

var notificationService = factory.Create("FCM");

await notificationService.SendNotificationAsync(
    "device-token",
    "You have a new notification"
);
```

**How it helped our project:**

- We could support multiple notification providers.
- Provider-specific logic remained separate.
- The application depended on a common interface instead of concrete implementations.
- Adding another provider became easier.

We also used Strategy and Adapter patterns in the notification architecture.

*Note: This is a simplified interview example based on your resume. Adjust the implementation details to match your actual project.*

---

## 13. What Is the Difference Between Factory and Abstract Factory? <span class="study-question-id" data-study-id="dp-013" aria-hidden="true"></span>

**Answer:**

Both are creational design patterns, but they solve slightly different problems.

### Factory Pattern

Factory creates an object based on a given condition or requirement.

For example, selecting Email, SMS, or Push Notification.

```csharp
public class NotificationFactory
{
    public INotification Create(string type)
    {
        if (type == "Email")
            return new EmailNotification();

        if (type == "SMS")
            return new SmsNotification();

        throw new ArgumentException("Invalid type");
    }
}
```

### Abstract Factory Pattern

Abstract Factory provides an interface for creating families of related objects without specifying their concrete classes.

For example, an application may support different cloud providers, and each provider has its own related storage and queue services.

```csharp
public interface ICloudFactory
{
    IStorage CreateStorage();
    IQueue CreateQueue();
}
```

Different implementations can create related objects for Azure or AWS.

### Differences

| Factory Pattern | Abstract Factory Pattern |
|---|---|
| Creates individual objects. | Creates families of related objects. |
| Usually focuses on one product type. | Focuses on multiple related product types. |
| Simpler to implement. | More complex to implement. |
| Example: Notification Factory. | Example: Azure or AWS service factory. |

---

## 14. What Are the Advantages of Factory Pattern? <span class="study-question-id" data-study-id="dp-014" aria-hidden="true"></span>

**Answer:**

The main advantages of Factory Pattern are:

1. **Loose Coupling:** Client code depends on interfaces rather than concrete classes.
2. **Centralized Object Creation:** Object creation logic is maintained in one place.
3. **Maintainability:** Changes to object creation logic can be handled centrally.
4. **Extensibility:** New implementations can be introduced without changing every client.
5. **Code Reusability:** The same factory can be used by different parts of the application.
6. **Better Testing:** Implementations can be replaced with mock objects when using dependency injection and interfaces.

---


## 15. What is Strategy Design Pattern? <span class="study-question-id" data-study-id="dp-015" aria-hidden="true"></span>

**Answer:**

Strategy is a behavioral design pattern that allows us to define multiple algorithms or behaviors, put each one into a separate class, and make them interchangeable at runtime.

Instead of writing multiple `if-else` conditions in one class, we create separate classes for each strategy and use a common interface.

**Example in C#:**

```csharp
public interface IPaymentStrategy
{
    void Pay(decimal amount);
}

public class CreditCardPayment : IPaymentStrategy
{
    public void Pay(decimal amount)
    {
        Console.WriteLine("Paid using Credit Card");
    }
}

public class UpiPayment : IPaymentStrategy
{
    public void Pay(decimal amount)
    {
        Console.WriteLine("Paid using UPI");
    }
}

public class PaymentService
{
    private readonly IPaymentStrategy _strategy;

    public PaymentService(IPaymentStrategy strategy)
    {
        _strategy = strategy;
    }

    public void ProcessPayment(decimal amount)
    {
        _strategy.Pay(amount);
    }
}
```

**Usage:**

```csharp
IPaymentStrategy strategy = new UpiPayment();

var payment = new PaymentService(strategy);

payment.ProcessPayment(1000);
```

Here, we can change the payment strategy without changing the `PaymentService` class.

---

## 16. How Does Strategy Pattern Support the Open/Closed Principle? <span class="study-question-id" data-study-id="dp-016" aria-hidden="true"></span>

**Answer:**

The Open/Closed Principle states that software entities should be open for extension but closed for modification.

Strategy Pattern supports this principle by allowing us to add new strategies without modifying the existing business logic.

**Example:**

Suppose our application supports:

- Credit Card Payment
- UPI Payment

Later, we need to introduce Net Banking.

Without Strategy Pattern, we might need to modify existing `if-else` conditions.

With Strategy Pattern, we simply create another implementation:

```csharp
public class NetBankingPayment : IPaymentStrategy
{
    public void Pay(decimal amount)
    {
        Console.WriteLine("Paid using Net Banking");
    }
}
```

The existing `PaymentService` remains unchanged.

This makes the application easier to extend and maintain.

---

## 17. Explain Strategy Pattern with a Practical Example. <span class="study-question-id" data-study-id="dp-017" aria-hidden="true"></span>

**Answer:**

Consider an e-commerce application that supports multiple payment methods, such as Credit Card, UPI, and Net Banking.

Each payment method has a different payment processing implementation.

Instead of handling all payment methods inside a single class using multiple conditions, we create separate strategy classes.

**Step 1: Create an Interface**

```csharp
public interface IPaymentStrategy
{
    void Pay(decimal amount);
}
```

**Step 2: Create Strategy Implementations**

```csharp
public class CreditCardPayment : IPaymentStrategy
{
    public void Pay(decimal amount)
    {
        Console.WriteLine($"Credit Card: {amount}");
    }
}

public class UpiPayment : IPaymentStrategy
{
    public void Pay(decimal amount)
    {
        Console.WriteLine($"UPI: {amount}");
    }
}
```

**Step 3: Create Context Class**

```csharp
public class PaymentService
{
    public void ProcessPayment(
        IPaymentStrategy strategy,
        decimal amount)
    {
        strategy.Pay(amount);
    }
}
```

**Step 4: Use the Strategy**

```csharp
var paymentService = new PaymentService();

IPaymentStrategy strategy = new UpiPayment();

paymentService.ProcessPayment(strategy, 1500);
```

If we want to use Credit Card instead, we only need to pass `CreditCardPayment`.

The business logic inside `PaymentService` does not need to change.

---

## 18. How Did You Use Strategy Pattern for FCM and OneSignal? <span class="study-question-id" data-study-id="dp-018" aria-hidden="true"></span>

**Answer (Based on My Resume):**

In my project, we had a notification architecture that supported multiple notification providers, including Firebase Cloud Messaging (FCM) and OneSignal.

Each provider had a different implementation for sending push notifications.

To avoid writing provider-specific conditions throughout the application, we used the Strategy Pattern.

We created a common notification interface and implemented separate strategies for FCM and OneSignal.

**Step 1: Common Interface**

```csharp
public interface INotificationStrategy
{
    Task SendAsync(string deviceToken, string message);
}
```

**Step 2: FCM Strategy**

```csharp
public class FcmStrategy : INotificationStrategy
{
    public async Task SendAsync(
        string deviceToken,
        string message)
    {
        // FCM API integration logic

        Console.WriteLine("Notification sent using FCM");

        await Task.CompletedTask;
    }
}
```

**Step 3: OneSignal Strategy**

```csharp
public class OneSignalStrategy : INotificationStrategy
{
    public async Task SendAsync(
        string deviceToken,
        string message)
    {
        // OneSignal API integration logic

        Console.WriteLine("Notification sent using OneSignal");

        await Task.CompletedTask;
    }
}
```

**Step 4: Context Class**

```csharp
public class NotificationService
{
    private readonly INotificationStrategy _strategy;

    public NotificationService(
        INotificationStrategy strategy)
    {
        _strategy = strategy;
    }

    public async Task SendNotificationAsync(
        string deviceToken,
        string message)
    {
        await _strategy.SendAsync(deviceToken, message);
    }
}
```

**Step 5: Usage**

```csharp
INotificationStrategy strategy = new FcmStrategy();

var notificationService = new NotificationService(strategy);

await notificationService.SendNotificationAsync(
    "device-token",
    "You have a new message"
);
```

To use OneSignal, we simply pass `OneSignalStrategy` instead.

**Benefits in our project:**

- Separated FCM and OneSignal implementation logic.
- Avoided provider-specific conditions in the notification service.
- Made it easier to support multiple notification providers.
- Improved maintainability and extensibility.

*Note: This is a simplified example based on your resume. Use your actual project implementation details when explaining the architecture.*

---

## 19. How Can You Add a New Notification Provider Without Modifying Existing Code? <span class="study-question-id" data-study-id="dp-019" aria-hidden="true"></span>

**Answer:**

We can achieve this using Strategy Pattern and the Open/Closed Principle.

Suppose we already support FCM and OneSignal, and now we want to add another provider.

We simply create a new class implementing the existing notification interface.

**Example: Adding a New Provider**

```csharp
public class CustomPushStrategy : INotificationStrategy
{
    public async Task SendAsync(
        string deviceToken,
        string message)
    {
        // Custom provider API integration

        Console.WriteLine("Notification sent using Custom Provider");

        await Task.CompletedTask;
    }
}
```

Now we can use the new strategy:

```csharp
INotificationStrategy strategy = new CustomPushStrategy();

var notificationService = new NotificationService(strategy);

await notificationService.SendNotificationAsync(
    "device-token",
    "Welcome!"
);
```

We did not modify the existing FCM strategy, OneSignal strategy, or notification service.

In a real ASP.NET Core application, we can also register implementations with Dependency Injection and select the required strategy through configuration or a resolver.

---

## 20. What Is the Difference Between Strategy and Factory Pattern? <span class="study-question-id" data-study-id="dp-020" aria-hidden="true"></span>

**Answer:**

Both patterns help reduce tight coupling, but they solve different problems.

### Strategy Pattern

Strategy Pattern focuses on selecting and executing different algorithms or behaviors.

For example, selecting FCM or OneSignal to send a notification.

```csharp
INotificationStrategy strategy = new FcmStrategy();

await strategy.SendAsync("token", "Hello");
```

Here, we select the notification behavior.

### Factory Pattern

Factory Pattern focuses on creating objects without exposing their creation logic to the client.

For example, creating an FCM or OneSignal notification object based on the provider type.

```csharp
public class NotificationFactory
{
    public INotificationStrategy Create(string provider)
    {
        return provider switch
        {
            "FCM" => new FcmStrategy(),
            "OneSignal" => new OneSignalStrategy(),
            _ => throw new ArgumentException("Invalid provider")
        };
    }
}
```

### Differences

| Strategy Pattern | Factory Pattern |
|---|---|
| Behavioral design pattern. | Creational design pattern. |
| Focuses on selecting behavior or algorithms. | Focuses on creating objects. |
| Makes algorithms interchangeable. | Hides object creation logic. |
| Example: FCM and OneSignal sending strategies. | Example: Creating FCM or OneSignal objects. |
| Usually works with a common interface. | Can also return objects through a common interface. |

**Can We Use Both Together?**

Yes. We can combine Factory and Strategy patterns.

- Factory creates the required notification strategy.
- Strategy executes the selected notification behavior.

For example:

```csharp
var factory = new NotificationFactory();

var strategy = factory.Create("FCM");

var notificationService = new NotificationService(strategy);

await notificationService.SendNotificationAsync(
    "device-token",
    "Hello!"
);
```

This keeps object creation separate from notification execution.

---


## 21. What is Adapter Design Pattern? <span class="study-question-id" data-study-id="dp-021" aria-hidden="true"></span>

**Answer:**

Adapter is a structural design pattern that allows two incompatible interfaces to work together.

It acts as a bridge between our application and an external service by converting one interface into another interface that our application understands.

**Example in C#:**

Suppose our application expects notifications through a common interface, but an external service has a different method name and implementation.

We can use an Adapter to make them compatible.

```csharp
// Interface expected by our application
public interface INotificationService
{
    void Send(string message);
}

// External service with a different interface
public class ThirdPartyNotification
{
    public void SendMessage(string text)
    {
        Console.WriteLine("Sending: " + text);
    }
}

// Adapter
public class NotificationAdapter : INotificationService
{
    private readonly ThirdPartyNotification _service;

    public NotificationAdapter(ThirdPartyNotification service)
    {
        _service = service;
    }

    public void Send(string message)
    {
        _service.SendMessage(message);
    }
}
```

**Usage:**

```csharp
var thirdParty = new ThirdPartyNotification();

INotificationService notification =
    new NotificationAdapter(thirdParty);

notification.Send("Hello!");
```

Here, the Adapter converts our application's `Send()` call into the external service's `SendMessage()` call.

---

## 22. Why Do We Need Adapter Pattern? <span class="study-question-id" data-study-id="dp-022" aria-hidden="true"></span>

**Answer:**

We use Adapter Pattern when we want to integrate an existing or third-party service whose interface is different from what our application expects.

Without Adapter Pattern, we may need to modify our existing application code to accommodate the external service.

**Main benefits:**

1. **Compatibility:** Allows incompatible interfaces to work together.
2. **Loose Coupling:** Keeps our application independent of third-party implementations.
3. **Reusability:** Allows existing classes to be reused without modifying them.
4. **Maintainability:** Keeps integration-specific logic in a separate adapter class.
5. **Easy Integration:** Makes adding new external services easier.

**Example:**

Suppose our application uses a common notification interface, but a third-party provider exposes a method called `SendMessage()`.

Instead of changing our application's code, we create an Adapter that converts `Send()` into `SendMessage()`.

---

## 23. Explain Adapter Pattern with a Real-World Example. <span class="study-question-id" data-study-id="dp-023" aria-hidden="true"></span>

**Answer:**

A common real-world example is a mobile charger adapter.

Suppose we have a charger with a plug that does not match the electrical socket.

We use an adapter to convert the plug into a compatible format.

The charger and socket do not need to change. The adapter makes them compatible.

**Software Example:**

Suppose our application expects the following interface:

```csharp
public interface IPaymentGateway
{
    void ProcessPayment(decimal amount);
}
```

But an external payment provider exposes a different method:

```csharp
public class ThirdPartyPayment
{
    public void MakeTransaction(decimal value)
    {
        Console.WriteLine("Payment processed: " + value);
    }
}
```

We cannot directly use this class because its method does not match our interface.

**Create an Adapter:**

```csharp
public class PaymentAdapter : IPaymentGateway
{
    private readonly ThirdPartyPayment _payment;

    public PaymentAdapter(ThirdPartyPayment payment)
    {
        _payment = payment;
    }

    public void ProcessPayment(decimal amount)
    {
        _payment.MakeTransaction(amount);
    }
}
```

**Usage:**

```csharp
var thirdParty = new ThirdPartyPayment();

IPaymentGateway gateway = new PaymentAdapter(thirdParty);

gateway.ProcessPayment(1500);
```

Now our application can use the third-party payment service through its expected interface without changing the external class.

---

## 24. How Did You Use Adapter Pattern to Integrate Notification Services? <span class="study-question-id" data-study-id="dp-024" aria-hidden="true"></span>

**Answer (Based on My Resume):**

In my project, we had a notification architecture that supported multiple notification providers, including Firebase Cloud Messaging (FCM) and OneSignal.

Both providers had different APIs and request formats for sending notifications.

Our application needed a common notification interface so that the business logic would not depend directly on provider-specific implementations.

We used the Adapter Pattern to convert provider-specific APIs into a common interface.

**Step 1: Create a Common Interface**

```csharp
public interface INotificationService
{
    Task SendAsync(string deviceToken, string message);
}
```

**Step 2: External FCM Service**

```csharp
public class FcmClient
{
    public async Task SendFcmMessageAsync(
        string token,
        string body)
    {
        // Actual FCM API integration

        Console.WriteLine("Sending notification through FCM");

        await Task.CompletedTask;
    }
}
```

**Step 3: External OneSignal Service**

```csharp
public class OneSignalClient
{
    public async Task CreateNotificationAsync(
        string playerId,
        string content)
    {
        // Actual OneSignal API integration

        Console.WriteLine("Sending notification through OneSignal");

        await Task.CompletedTask;
    }
}
```

**Step 4: Create FCM Adapter**

```csharp
public class FcmAdapter : INotificationService
{
    private readonly FcmClient _client;

    public FcmAdapter(FcmClient client)
    {
        _client = client;
    }

    public async Task SendAsync(
        string deviceToken,
        string message)
    {
        await _client.SendFcmMessageAsync(
            deviceToken,
            message
        );
    }
}
```

**Step 5: Create OneSignal Adapter**

```csharp
public class OneSignalAdapter : INotificationService
{
    private readonly OneSignalClient _client;

    public OneSignalAdapter(OneSignalClient client)
    {
        _client = client;
    }

    public async Task SendAsync(
        string deviceToken,
        string message)
    {
        await _client.CreateNotificationAsync(
            deviceToken,
            message
        );
    }
}
```

**Step 6: Use the Common Interface**

```csharp
public class NotificationManager
{
    private readonly INotificationService _notification;

    public NotificationManager(INotificationService notification)
    {
        _notification = notification;
    }

    public async Task SendNotificationAsync(
        string token,
        string message)
    {
        await _notification.SendAsync(token, message);
    }
}
```

**Usage:**

```csharp
var fcmClient = new FcmClient();

INotificationService notification =
    new FcmAdapter(fcmClient);

var manager = new NotificationManager(notification);

await manager.SendNotificationAsync(
    "device-token",
    "You have a new message"
);
```

We can similarly pass `OneSignalAdapter` instead of `FcmAdapter`.

**Benefits in our project:**

- Converted different provider APIs into a common interface.
- Kept provider-specific integration logic separate.
- Reduced dependency on third-party implementations.
- Made it easier to integrate and maintain multiple notification providers.

*Note: This is a simplified interview example based on your resume. Adjust method names and implementation details according to your actual project.*

---

## 25. What Is the Difference Between Adapter and Facade Pattern? <span class="study-question-id" data-study-id="dp-025" aria-hidden="true"></span>

**Answer:**

Both are structural design patterns, but they solve different problems.

### Adapter Pattern

Adapter Pattern makes incompatible interfaces compatible.

It converts an existing interface into the interface expected by our application.

**Example:**

Our application expects `Send()`, but a third-party notification service provides `SendMessage()`.

The Adapter converts `Send()` into `SendMessage()`.

### Facade Pattern

Facade Pattern provides a simplified interface to a complex subsystem.

Instead of calling multiple services separately, we create one Facade class that coordinates those operations.

**Example:**

Suppose sending an order confirmation requires:

1. Generating an invoice.
2. Updating order status.
3. Sending an email.
4. Sending a push notification.

Instead of calling all these services separately, we create an `OrderFacade`.

```csharp
public class OrderFacade
{
    public void ConfirmOrder()
    {
        GenerateInvoice();
        UpdateOrderStatus();
        SendEmail();
        SendPushNotification();
    }

    private void GenerateInvoice()
    {
        Console.WriteLine("Invoice generated");
    }

    private void UpdateOrderStatus()
    {
        Console.WriteLine("Order status updated");
    }

    private void SendEmail()
    {
        Console.WriteLine("Email sent");
    }

    private void SendPushNotification()
    {
        Console.WriteLine("Push notification sent");
    }
}
```

**Usage:**

```csharp
var order = new OrderFacade();

order.ConfirmOrder();
```

The client only needs to call one method instead of interacting with multiple services.

### Differences

| Adapter Pattern | Facade Pattern |
|---|---|
| Structural design pattern. | Structural design pattern. |
| Converts one interface into another. | Simplifies access to a complex subsystem. |
| Focuses on compatibility. | Focuses on simplicity. |
| Usually wraps an existing class or service. | Coordinates multiple classes or services. |
| Example: FCM and OneSignal API adapters. | Example: Order processing facade. |

---


## 26. If You Need to Integrate WhatsApp Notifications, How Would You Extend Your Existing Notification Architecture? <span class="study-question-id" data-study-id="dp-026" aria-hidden="true"></span>

**Answer:**

In my existing project, we already supported FCM and OneSignal using Factory, Strategy, and Adapter patterns.

If we need to integrate WhatsApp notifications, I would follow the same architecture instead of changing the existing notification logic.

I would create a new WhatsApp provider implementation and adapter that follows our common notification interface.

**Step 1: Common Interface**

```csharp
public interface INotificationService
{
    Task SendAsync(string recipient, string message);
}
```

**Step 2: WhatsApp Client**

```csharp
public class WhatsAppClient
{
    public async Task SendWhatsAppMessageAsync(
        string phoneNumber,
        string message)
    {
        // WhatsApp Business API integration

        Console.WriteLine("WhatsApp notification sent");

        await Task.CompletedTask;
    }
}
```

**Step 3: WhatsApp Adapter**

```csharp
public class WhatsAppAdapter : INotificationService
{
    private readonly WhatsAppClient _client;

    public WhatsAppAdapter(WhatsAppClient client)
    {
        _client = client;
    }

    public async Task SendAsync(
        string recipient,
        string message)
    {
        await _client.SendWhatsAppMessageAsync(
            recipient,
            message
        );
    }
}
```

**Step 4: Register the New Provider**

```csharp
builder.Services.AddTransient<WhatsAppClient>();
builder.Services.AddTransient<WhatsAppAdapter>();
```

We would also register it with our notification provider resolver or factory.

**Benefits:**

- Existing FCM and OneSignal implementations remain unchanged.
- WhatsApp-specific logic stays separate.
- We can easily add more providers in the future.
- The application continues using the same notification interface.

This follows the Open/Closed Principle.

---

## 27. What If FCM and OneSignal Have Different Request and Response Formats? <span class="study-question-id" data-study-id="dp-027" aria-hidden="true"></span>

**Answer:**

If FCM and OneSignal have different request and response formats, I would handle those differences inside their respective Adapter classes.

Our application should not need to understand the internal request and response formats of each provider.

I would create a common notification request and response model.

**Step 1: Common Request Model**

```csharp
public class NotificationRequest
{
    public string Recipient { get; set; }

    public string Message { get; set; }
}
```

**Step 2: Common Response Model**

```csharp
public class NotificationResponse
{
    public bool Success { get; set; }

    public string ProviderMessageId { get; set; }

    public string ErrorMessage { get; set; }
}
```

**Step 3: Common Interface**

```csharp
public interface INotificationService
{
    Task<NotificationResponse> SendAsync(
        NotificationRequest request);
}
```

**Step 4: FCM Adapter**

```csharp
public class FcmAdapter : INotificationService
{
    public async Task<NotificationResponse> SendAsync(
        NotificationRequest request)
    {
        // Convert common request into FCM format

        // Call FCM API

        // Convert FCM response into common response

        return new NotificationResponse
        {
            Success = true,
            ProviderMessageId = "FCM123"
        };
    }
}
```

**Step 5: OneSignal Adapter**

```csharp
public class OneSignalAdapter : INotificationService
{
    public async Task<NotificationResponse> SendAsync(
        NotificationRequest request)
    {
        // Convert common request into OneSignal format

        // Call OneSignal API

        // Convert OneSignal response into common response

        return new NotificationResponse
        {
            Success = true,
            ProviderMessageId = "OS123"
        };
    }
}
```

**How does it work?**

- The application sends a common notification request.
- The selected adapter converts it into the provider-specific request format.
- The adapter calls the external API.
- The provider-specific response is converted into our common response model.

This keeps the application independent of provider-specific request and response formats.

---

## 28. How Do You Handle Provider-Specific Failures? <span class="study-question-id" data-study-id="dp-028" aria-hidden="true"></span>

**Answer:**

Different notification providers can fail for different reasons.

For example:

- FCM might return an invalid registration token.
- OneSignal might return an invalid player ID.
- WhatsApp might reject a message because of an invalid recipient or template.
- An external API might be temporarily unavailable.

I would handle these failures inside the respective adapters and return a standardized error response to the application.

**Example:**

```csharp
public class NotificationResponse
{
    public bool Success { get; set; }

    public string ErrorCode { get; set; }

    public string ErrorMessage { get; set; }
}
```

**Handling Failure:**

```csharp
public class FcmAdapter : INotificationService
{
    public async Task<NotificationResponse> SendAsync(
        NotificationRequest request)
    {
        try
        {
            // Call FCM API

            return new NotificationResponse
            {
                Success = true
            };
        }
        catch (Exception ex)
        {
            // Log provider-specific error

            return new NotificationResponse
            {
                Success = false,
                ErrorCode = "FCM_ERROR",
                ErrorMessage = ex.Message
            };
        }
    }
}
```

**Additional mechanisms I would use:**

1. **Logging:** Store provider errors for debugging and monitoring.
2. **Retry Mechanism:** Retry temporary failures such as network timeouts or rate limits using exponential backoff.
3. **Dead Letter Queue:** Move messages to a separate queue after retry attempts are exhausted.
4. **Fallback Provider:** Use another provider when the primary provider fails, if the failure is retryable and fallback is appropriate.
5. **Error Classification:** Avoid retrying permanent failures, such as invalid device tokens.

For example, if FCM is temporarily unavailable, we can attempt OneSignal as a fallback if the recipient and notification are supported there.

---

## 29. How Would You Select a Notification Provider Dynamically? <span class="study-question-id" data-study-id="dp-029" aria-hidden="true"></span>

**Answer:**

I would select the notification provider dynamically using configuration, user preferences, or business rules.

For example:

- Some users may use FCM.
- Some users may use OneSignal.
- Certain notification types may require a specific provider.
- If a provider is unavailable, we may select an alternative.

I would use Factory and Strategy patterns together.

**Step 1: Define Provider Type**

```csharp
public enum NotificationProvider
{
    FCM,
    OneSignal
}
```

**Step 2: Create Factory**

```csharp
public class NotificationFactory
{
    private readonly FcmAdapter _fcm;
    private readonly OneSignalAdapter _oneSignal;

    public NotificationFactory(
        FcmAdapter fcm,
        OneSignalAdapter oneSignal)
    {
        _fcm = fcm;
        _oneSignal = oneSignal;
    }

    public INotificationService Create(
        NotificationProvider provider)
    {
        return provider switch
        {
            NotificationProvider.FCM => _fcm,

            NotificationProvider.OneSignal => _oneSignal,

            _ => throw new ArgumentException(
                "Unsupported provider")
        };
    }
}
```

**Step 3: Select Provider Dynamically**

```csharp
public class NotificationManager
{
    private readonly NotificationFactory _factory;

    public NotificationManager(NotificationFactory factory)
    {
        _factory = factory;
    }

    public async Task SendAsync(
        NotificationProvider provider,
        NotificationRequest request)
    {
        var service = _factory.Create(provider);

        await service.SendAsync(request);
    }
}
```

**Usage:**

```csharp
await notificationManager.SendAsync(
    NotificationProvider.FCM,
    new NotificationRequest
    {
        Recipient = "device-token",
        Message = "Your order has been shipped"
    }
);
```

In a real application, the provider would be selected using database configuration, user preferences, or notification rules rather than hardcoding it in the API call.

---

## 30. Can You Explain the Complete Flow from Application Request to Notification Delivery? <span class="study-question-id" data-study-id="dp-030" aria-hidden="true"></span>

**Answer:**

In my project, we had a notification architecture supporting FCM and OneSignal.

The complete flow can be explained as follows:

### Step 1: Application Request

A business operation generates a notification request.

For example, when an auction listing is created or an order status changes, the application needs to notify the user.

```csharp
var request = new NotificationRequest
{
    Recipient = "device-token",
    Message = "Your auction listing has been updated"
};
```

### Step 2: Notification Manager

The Notification Manager receives the request and determines which provider should be used.

Provider selection can depend on user preferences, configuration, or business rules.

### Step 3: Factory Pattern

The Factory creates or resolves the appropriate notification strategy.

For example:
- FCM provider → FCM adapter.
- OneSignal provider → OneSignal adapter.

### Step 4: Strategy Pattern

The selected strategy determines which notification implementation should execute.

The notification manager works with the common interface rather than depending directly on a specific provider.

### Step 5: Adapter Pattern

The Adapter converts our common notification request into the provider-specific request format.

For example:
- FCM uses its own API request structure.
- OneSignal uses its own API request structure.

The adapter also converts the provider response into our common response format.

### Step 6: External API Call

The adapter communicates with the selected provider's API and sends the notification.

### Step 7: Response Handling

The provider returns a response.

Our application:
- Checks whether the request was accepted.
- Stores the provider response or message ID.
- Logs failures.
- Applies retry or fallback logic when appropriate.

### Step 8: Notification Delivery

The provider processes the notification and attempts delivery to the recipient's device.

The application can track delivery status using provider callbacks or delivery reports where supported.

### Complete Architecture Flow

```text
       Application / Business Logic
                  |
                  v
          Notification Request
                  |
                  v
          Notification Manager
                  |
                  v
       Provider Selection / Config
                  |
                  v
          Notification Factory
                  |
                  v
          Strategy Selection
                  |
           +------+------+
           |             |
           v             v
       FCM Adapter   OneSignal Adapter
           |             |
           v             v
        FCM API      OneSignal API
           |             |
           +------+------+
                  |
                  v
          Provider Response
                  |
                  v
         Common Response Model
                  |
                  v
       Logging / Retry / Status
                  |
                  v
          Notification Delivery
                  |
                  v
             User Device
```

### Role of Each Design Pattern

| Design Pattern | Responsibility | Example |
|---|---|---|
| Factory | Creates or resolves the required provider implementation. | Select FCM or OneSignal. |
| Strategy | Defines interchangeable notification behaviors. | FCM sending strategy or OneSignal sending strategy. |
| Adapter | Converts common requests into provider-specific formats. | Converts our request into FCM or OneSignal API format. |

This architecture makes the notification system loosely coupled, extensible, and easier to maintain.

