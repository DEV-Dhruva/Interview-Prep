---
title: 'OOP Concepts and SOLID Principles in C#'
---

## 1. What are the four pillars of OOP? <span class="study-question-id" data-study-id="op-001" aria-hidden="true"></span>

The four pillars of Object-Oriented Programming (OOP) are:

1. **Encapsulation:** Wrapping data and methods into a single unit and restricting direct access to data.
2. **Abstraction:** Hiding implementation details and exposing only essential functionality.
3. **Inheritance:** Allowing one class to acquire properties and methods from another class.
4. **Polymorphism:** Allowing one interface or method to have multiple implementations.

**Real-world software development example:**

Consider an e-commerce application:

- Encapsulation: Protecting customer account balance and personal information.
- Abstraction: Providing a common payment interface without exposing payment gateway implementation.
- Inheritance: Different employee types inheriting common employee properties.
- Polymorphism: Different payment methods implementing the same payment operation.

## 2. Explain encapsulation with a real-world example. <span class="study-question-id" data-study-id="op-002" aria-hidden="true"></span>

Encapsulation means binding data and methods together inside a class and protecting data from direct external access.

It is achieved using private fields and public properties or methods.

**Real-world example: Banking Application**

In a banking application, customers cannot directly modify their account balance. They must use authorized operations such as deposit and withdrawal.

**C# Example:**

```csharp
public class BankAccount
{
    private decimal _balance;

    public void Deposit(decimal amount)
    {
        if (amount > 0)
        {
            _balance += amount;
        }
    }

    public void Withdraw(decimal amount)
    {
        if (amount > 0 && amount <= _balance)
        {
            _balance -= amount;
        }
    }

    public decimal GetBalance()
    {
        return _balance;
    }
}
```

**Usage:**

```csharp
BankAccount account = new BankAccount();

account.Deposit(5000);
account.Withdraw(1000);

Console.WriteLine(account.GetBalance());
```

**Benefits:**

- Protects sensitive data.
- Prevents unauthorized modifications.
- Provides controlled access to data.
- Improves maintainability and security.

## 3. Explain abstraction with a practical example. <span class="study-question-id" data-study-id="op-003" aria-hidden="true"></span>

Abstraction means hiding internal implementation details and exposing only the required functionality.

It focuses on what an object does rather than how it does it.

**Real-world example: E-commerce Payment System**

In an e-commerce application, customers can pay using UPI, credit cards, or net banking.

The application exposes a common payment operation without requiring the customer or order service to understand the internal payment gateway implementation.

**C# Example:**

```csharp
public interface IPaymentService
{
    void ProcessPayment(decimal amount);
}

public class UpiPaymentService : IPaymentService
{
    public void ProcessPayment(decimal amount)
    {
        Console.WriteLine($"Processing UPI payment: {amount}");
    }
}

public class CardPaymentService : IPaymentService
{
    public void ProcessPayment(decimal amount)
    {
        Console.WriteLine($"Processing card payment: {amount}");
    }
}
```

**Usage:**

```csharp
IPaymentService payment = new UpiPaymentService();

payment.ProcessPayment(5000);
```

The calling code uses the common payment contract without knowing the internal implementation.

**Benefits:**

- Hides implementation complexity.
- Reduces dependency on implementation details.
- Improves flexibility.
- Makes applications easier to maintain.

## 4. Explain inheritance and polymorphism. <span class="study-question-id" data-study-id="op-004" aria-hidden="true"></span>

### Inheritance

Inheritance allows one class to acquire the properties and methods of another class.

The class being inherited is called the parent class, and the class that inherits it is called the child class.

**Real-world software development example: Employee Management System**

An organization can have different types of employees, such as Developers and Managers.

All employees share common properties such as employee ID, name, and salary.

Instead of duplicating these properties, we can create a common Employee class.

**C# Example:**

```csharp
public class Employee
{
    public int EmployeeId { get; set; }
    public string Name { get; set; }
    public decimal Salary { get; set; }

    public void DisplayDetails()
    {
        Console.WriteLine(EmployeeId);
        Console.WriteLine(Name);
        Console.WriteLine(Salary);
    }
}

public class Developer : Employee
{
    public void WriteCode()
    {
        Console.WriteLine("Developer writes code");
    }
}

public class Manager : Employee
{
    public void ManageTeam()
    {
        Console.WriteLine("Manager manages team");
    }
}
```

Here, Developer and Manager inherit common properties and methods from Employee.

### Polymorphism

Polymorphism means one interface or method can have multiple behaviors.

There are two types:

1. Compile-time polymorphism (Method Overloading).
2. Runtime polymorphism (Method Overriding).

**1. Compile-time Polymorphism**

Example: A ReportService can generate reports using different input parameters.

```csharp
public class ReportService
{
    public void GenerateReport(int employeeId)
    {
        Console.WriteLine("Generating employee report");
    }

    public void GenerateReport(string department)
    {
        Console.WriteLine("Generating department report");
    }

    public void GenerateReport(int employeeId, string format)
    {
        Console.WriteLine($"Generating report in {format}");
    }
}
```

**2. Runtime Polymorphism**

Example: Different payment services implement the same payment operation.

```csharp
public interface IPaymentService
{
    void Pay(decimal amount);
}

public class UpiPaymentService : IPaymentService
{
    public void Pay(decimal amount)
    {
        Console.WriteLine($"UPI payment: {amount}");
    }
}

public class CardPaymentService : IPaymentService
{
    public void Pay(decimal amount)
    {
        Console.WriteLine($"Card payment: {amount}");
    }
}
```

**Usage:**

```csharp
IPaymentService payment = new UpiPaymentService();
payment.Pay(1000);

payment = new CardPaymentService();
payment.Pay(2000);
```

The same method call behaves differently depending on the actual implementation.

## 5. What is the difference between abstraction and encapsulation? <span class="study-question-id" data-study-id="op-005" aria-hidden="true"></span>

| Abstraction | Encapsulation |
|---|---|
| Hides implementation details. | Hides internal data. |
| Focuses on what an object does. | Focuses on protecting data. |
| Reduces implementation complexity. | Provides controlled access to data. |
| Achieved using interfaces and abstract classes. | Achieved using access modifiers and properties. |
| Example: Common payment interface. | Example: Private bank account balance. |

**Real-world example:**

- Abstraction: An order service calls a payment interface without knowing how UPI or card payment is implemented.
- Encapsulation: A bank account prevents external classes from directly modifying the account balance.

## 6. What is the difference between an interface and an abstract class? <span class="study-question-id" data-study-id="op-006" aria-hidden="true"></span>

An interface defines a contract that implementing classes must follow.

An abstract class provides a common base class that can contain both abstract and implemented methods.

**Interface Example:**

```csharp
public interface INotificationService
{
    void SendNotification(string message);
}
```

**Abstract Class Example:**

```csharp
public abstract class BaseNotificationService
{
    protected string ApplicationName;

    protected BaseNotificationService(string applicationName)
    {
        ApplicationName = applicationName;
    }

    public abstract void SendNotification(string message);

    public void LogNotification()
    {
        Console.WriteLine("Notification logged");
    }
}
```

**Differences:**

| Interface | Abstract Class |
|---|---|
| Declared using interface. | Declared using abstract class. |
| A class can implement multiple interfaces. | A class can inherit only one class. |
| Cannot have instance constructors. | Can have constructors. |
| Can contain abstract and implemented members, including default interface implementations in modern C#. | Can contain abstract and concrete methods. |
| Can contain properties and events. | Can contain fields, properties, events and methods. |
| Defines a contract. | Provides shared state and behavior. |

**When to use:**

- Use an interface when different services need to follow the same contract.
- Use an abstract class when related classes need common properties and reusable implementation.

## 7. Can an interface contain implemented methods? <span class="study-question-id" data-study-id="op-007" aria-hidden="true"></span>

Yes. Modern C# supports implemented methods inside interfaces through default interface implementations (C# 8 and later).

Interfaces can contain:

1. Abstract methods.
2. Default implemented methods.
3. Static methods.
4. Private helper methods (C# 8 onwards).

**Real-world example: Notification System**

```csharp
public interface INotificationService
{
    void Send(string message);

    void LogNotification()
    {
        Console.WriteLine("Notification logged");
    }

    static void ShowApplicationInfo()
    {
        Console.WriteLine("Notification Management System");
    }
}
```

**Implementation:**

```csharp
public class EmailNotificationService : INotificationService
{
    public void Send(string message)
    {
        Console.WriteLine($"Email sent: {message}");
    }
}
```

**Important points:**

- Default interface methods can provide reusable implementations.
- Implementing classes can provide their own implementation.
- Static methods belong to the interface.
- Private interface methods can be used internally by other interface methods.
- Default interface methods are not automatically inherited as ordinary class members.

## 8. Can an abstract class have constructors? <span class="study-question-id" data-study-id="op-008" aria-hidden="true"></span>

Yes, an abstract class can have constructors.

Although we cannot create an object directly from an abstract class, its constructor executes when a subclass object is created.

**Real-world example: Employee Management System**

```csharp
public abstract class BaseEmployee
{
    public int EmployeeId { get; set; }
    public string Name { get; set; }

    protected BaseEmployee(int employeeId, string name)
    {
        EmployeeId = employeeId;
        Name = name;

        Console.WriteLine("Employee initialized");
    }

    public abstract void CalculateSalary();
}

public class FullTimeEmployee : BaseEmployee
{
    public FullTimeEmployee(int employeeId, string name)
        : base(employeeId, name)
    {
    }

    public override void CalculateSalary()
    {
        Console.WriteLine("Calculating monthly salary");
    }
}
```

**Usage:**

```csharp
FullTimeEmployee employee =
    new FullTimeEmployee(101, "John");

employee.CalculateSalary();
```

**Output:**

```text
Employee initialized
Calculating monthly salary
```

**Why do we need constructors in abstract classes?**

- To initialize common properties.
- To perform common initialization logic.
- To ensure the parent class is initialized before the child class.

## 9. What is Dependency Injection? <span class="study-question-id" data-study-id="op-009" aria-hidden="true"></span>

Dependency Injection (DI) is a design pattern in which an object receives its required dependencies from outside instead of creating them internally.

It helps achieve loose coupling.

**Real-world example: E-commerce Order Management System**

An OrderService needs a PaymentService to process customer payments.

Instead of creating PaymentService inside OrderService, we inject it through the constructor.

**Without Dependency Injection:**

```csharp
public class PaymentService
{
    public void ProcessPayment()
    {
        Console.WriteLine("Payment processed");
    }
}

public class OrderService
{
    private PaymentService _paymentService = new PaymentService();

    public void PlaceOrder()
    {
        _paymentService.ProcessPayment();
    }
}
```

Here, OrderService directly creates PaymentService, resulting in tight coupling.

**With Dependency Injection:**

```csharp
public interface IPaymentService
{
    void ProcessPayment();
}

public class UpiPaymentService : IPaymentService
{
    public void ProcessPayment()
    {
        Console.WriteLine("UPI payment processed");
    }
}

public class OrderService
{
    private readonly IPaymentService _paymentService;

    public OrderService(IPaymentService paymentService)
    {
        _paymentService = paymentService;
    }

    public void PlaceOrder()
    {
        _paymentService.ProcessPayment();
    }
}
```

**Usage:**

```csharp
IPaymentService paymentService = new UpiPaymentService();

OrderService orderService = new OrderService(paymentService);

orderService.PlaceOrder();
```

**Types of Dependency Injection:**

1. Constructor Injection.
2. Setter or Property Injection.
3. Method Injection.

Constructor injection is generally preferred because it makes required dependencies explicit and supports immutability.

**ASP.NET Core Example:**

Registration in Program.cs:

```csharp
builder.Services.AddScoped<IPaymentService, UpiPaymentService>();

builder.Services.AddScoped<OrderService>();
```

Service:

```csharp
public class OrderService
{
    private readonly IPaymentService _paymentService;

    public OrderService(IPaymentService paymentService)
    {
        _paymentService = paymentService;
    }
}
```

ASP.NET Core automatically creates and injects the required dependencies.

## 10. What is Dependency Inversion? <span class="study-question-id" data-study-id="op-010" aria-hidden="true"></span>

Dependency Inversion is a principle stating that high-level modules should not depend on low-level modules. Both should depend on abstractions.

**Real-world example: E-commerce Database Management**

An OrderService should not directly depend on SqlServerOrderRepository because we might want to replace the database implementation.

**Without Dependency Inversion:**

```csharp
public class SqlServerOrderRepository
{
    public void SaveOrder()
    {
        Console.WriteLine("Order saved in SQL Server");
    }
}

public class OrderService
{
    private SqlServerOrderRepository _repository =
        new SqlServerOrderRepository();

    public void PlaceOrder()
    {
        _repository.SaveOrder();
    }
}
```

Here, OrderService directly depends on SqlServerOrderRepository.

**With Dependency Inversion:**

```csharp
public interface IOrderRepository
{
    void SaveOrder();
}

public class SqlServerOrderRepository : IOrderRepository
{
    public void SaveOrder()
    {
        Console.WriteLine("Order saved in SQL Server");
    }
}

public class MongoOrderRepository : IOrderRepository
{
    public void SaveOrder()
    {
        Console.WriteLine("Order saved in MongoDB");
    }
}

public class OrderService
{
    private readonly IOrderRepository _repository;

    public OrderService(IOrderRepository repository)
    {
        _repository = repository;
    }

    public void PlaceOrder()
    {
        _repository.SaveOrder();
    }
}
```

Now OrderService depends on the IOrderRepository interface rather than a concrete database implementation.

**Benefits:**

- Loose coupling.
- Easy testing.
- Easy replacement of implementations.
- Better maintainability.

## 11. What are SOLID principles? <span class="study-question-id" data-study-id="op-011" aria-hidden="true"></span>

SOLID is a collection of five object-oriented design principles that help developers write clean, maintainable, scalable, and flexible applications.

SOLID stands for:

1. **S - Single Responsibility Principle:** A class should have only one responsibility.
2. **O - Open/Closed Principle:** Open for extension but closed for modification.
3. **L - Liskov Substitution Principle:** Child classes should be replaceable for parent classes.
4. **I - Interface Segregation Principle:** Prefer smaller and specific interfaces.
5. **D - Dependency Inversion Principle:** Depend on abstractions rather than concrete implementations.

## 12. Explain the Single Responsibility Principle. <span class="study-question-id" data-study-id="op-012" aria-hidden="true"></span>

The Single Responsibility Principle (SRP) states that a class should have only one responsibility and one reason to change.

In simple words, one class should focus on one specific task.

**Real-world example: Employee Management System**

An Employee class should not handle salary calculation, database operations, and report generation together.

**Bad Example:**

```csharp
public class EmployeeService
{
    public void CalculateSalary()
    {
        Console.WriteLine("Calculating salary");
    }

    public void SaveEmployee()
    {
        Console.WriteLine("Saving employee");
    }

    public void GenerateReport()
    {
        Console.WriteLine("Generating report");
    }
}
```

This violates SRP because the class has multiple responsibilities.

**Good Example:**

```csharp
public class SalaryCalculator
{
    public void CalculateSalary()
    {
        Console.WriteLine("Calculating salary");
    }
}

public class EmployeeRepository
{
    public void SaveEmployee()
    {
        Console.WriteLine("Saving employee");
    }
}

public class EmployeeReportService
{
    public void GenerateReport()
    {
        Console.WriteLine("Generating report");
    }
}
```

Now each class has a separate responsibility.

**Real-world application structure:**

- EmployeeService: Handles employee business logic.
- SalaryCalculator: Calculates salaries.
- EmployeeRepository: Handles database operations.
- EmployeeReportService: Generates reports.

## 13. Explain the Open/Closed Principle. <span class="study-question-id" data-study-id="op-013" aria-hidden="true"></span>

The Open/Closed Principle (OCP) states that software entities should be open for extension but closed for modification.

In simple words, we should be able to add new functionality without modifying existing tested code unnecessarily.

**Real-world example: E-commerce Payment System**

An e-commerce application supports UPI, credit cards, debit cards, and net banking.

Instead of adding multiple if-else conditions whenever a new payment method is introduced, we can use an interface.

**Bad Example:**

```csharp
public class PaymentService
{
    public void Pay(string type)
    {
        if (type == "UPI")
        {
            Console.WriteLine("UPI payment");
        }
        else if (type == "CARD")
        {
            Console.WriteLine("Card payment");
        }
    }
}
```

If we introduce a new payment method, we need to modify the existing class.

**Good Example:**

```csharp
public interface IPaymentService
{
    void Pay(decimal amount);
}

public class UpiPaymentService : IPaymentService
{
    public void Pay(decimal amount)
    {
        Console.WriteLine($"UPI payment: {amount}");
    }
}

public class CardPaymentService : IPaymentService
{
    public void Pay(decimal amount)
    {
        Console.WriteLine($"Card payment: {amount}");
    }
}

public class NetBankingPaymentService : IPaymentService
{
    public void Pay(decimal amount)
    {
        Console.WriteLine($"Net banking payment: {amount}");
    }
}

public class OrderService
{
    public void ProcessPayment(
        IPaymentService paymentService,
        decimal amount)
    {
        paymentService.Pay(amount);
    }
}
```

Now we can add new payment implementations without changing OrderService.

## 14. Explain the Liskov Substitution Principle. <span class="study-question-id" data-study-id="op-014" aria-hidden="true"></span>

The Liskov Substitution Principle (LSP) states that objects of a parent class should be replaceable with objects of their child classes without changing the correctness of the program.

In simple words, a child class should behave as expected when used in place of its parent class.

**Real-world example: User Management System**

Consider an application that supports different types of users, such as Admin and Customer.

Both users can access common user functionality, but only Admin users should have administrative operations.

**Bad Example:**

```csharp
public class User
{
    public virtual void AccessDashboard()
    {
        Console.WriteLine("Accessing dashboard");
    }

    public virtual void ManageUsers()
    {
        Console.WriteLine("Managing users");
    }
}

public class Customer : User
{
    public override void ManageUsers()
    {
        throw new NotSupportedException(
            "Customer cannot manage users");
    }
}
```

Here, Customer inherits User but cannot satisfy the expected behavior of ManageUsers().

This violates LSP.

**Good Example:**

```csharp
public class User
{
    public void AccessDashboard()
    {
        Console.WriteLine("Accessing dashboard");
    }
}

public interface IUserManagement
{
    void ManageUsers();
}

public class Admin : User, IUserManagement
{
    public void ManageUsers()
    {
        Console.WriteLine("Admin manages users");
    }
}

public class Customer : User
{
    public void PlaceOrder()
    {
        Console.WriteLine("Customer places order");
    }
}
```

Now both Admin and Customer can use common User functionality without being forced to implement operations they do not support.

**Important:** A child class should not unexpectedly break the behavior promised by its parent class.

## 15. Explain the Interface Segregation Principle. <span class="study-question-id" data-study-id="op-015" aria-hidden="true"></span>

The Interface Segregation Principle (ISP) states that clients should not be forced to depend on methods they do not use.

In simple words, instead of creating one large interface, create multiple smaller and specific interfaces.

**Real-world example: E-commerce Application**

An application has different types of users.

An Admin can create, update, delete, and view products, whereas a Customer may only view products.

**Bad Example:**

```csharp
public interface IProductOperations
{
    void CreateProduct();

    void UpdateProduct();

    void DeleteProduct();

    void ViewProduct();
}

public class Customer : IProductOperations
{
    public void CreateProduct()
    {
        throw new NotSupportedException();
    }

    public void UpdateProduct()
    {
        throw new NotSupportedException();
    }

    public void DeleteProduct()
    {
        throw new NotSupportedException();
    }

    public void ViewProduct()
    {
        Console.WriteLine("Viewing product");
    }
}
```

Customer is forced to implement methods it does not need.

**Good Example:**

```csharp
public interface IProductReader
{
    void ViewProduct();
}

public interface IProductWriter
{
    void CreateProduct();

    void UpdateProduct();
}

public interface IProductDeleter
{
    void DeleteProduct();
}

public class Customer : IProductReader
{
    public void ViewProduct()
    {
        Console.WriteLine("Viewing product");
    }
}

public class Admin :
    IProductReader,
    IProductWriter,
    IProductDeleter
{
    public void ViewProduct()
    {
        Console.WriteLine("Viewing product");
    }

    public void CreateProduct()
    {
        Console.WriteLine("Creating product");
    }

    public void UpdateProduct()
    {
        Console.WriteLine("Updating product");
    }

    public void DeleteProduct()
    {
        Console.WriteLine("Deleting product");
    }
}
```

Now each class implements only the interfaces it needs.

## 16. Explain the Dependency Inversion Principle. <span class="study-question-id" data-study-id="op-016" aria-hidden="true"></span>

The Dependency Inversion Principle (DIP) states that high-level modules should not depend on low-level modules. Both should depend on abstractions.

**Real-world example: Order Notification System**

When a customer places an order, the application sends a notification through email or SMS.

Instead of directly depending on EmailService, OrderService should depend on a NotificationService interface.

**C# Example:**

```csharp
public interface INotificationService
{
    void SendNotification(string message);
}

public class EmailNotificationService : INotificationService
{
    public void SendNotification(string message)
    {
        Console.WriteLine($"Email sent: {message}");
    }
}

public class SMSNotificationService : INotificationService
{
    public void SendNotification(string message)
    {
        Console.WriteLine($"SMS sent: {message}");
    }
}

public class OrderService
{
    private readonly INotificationService _notificationService;

    public OrderService(INotificationService notificationService)
    {
        _notificationService = notificationService;
    }

    public void PlaceOrder()
    {
        Console.WriteLine("Order placed successfully");

        _notificationService.SendNotification(
            "Your order has been placed");
    }
}
```

**Usage:**

```csharp
INotificationService notification =
    new EmailNotificationService();

OrderService orderService = new OrderService(notification);

orderService.PlaceOrder();
```

Now OrderService depends on an abstraction instead of a specific notification implementation.

We can change EmailNotificationService to SMSNotificationService without modifying OrderService.

**Benefits:**

- Loose coupling.
- Better testability.
- Easy extension.
- Flexible architecture.

## 17. How do you apply SOLID principles in real-world applications? <span class="study-question-id" data-study-id="op-017" aria-hidden="true"></span>

Consider an e-commerce application with the following features:

- User registration.
- Product management.
- Order management.
- Payment processing.
- Notifications.

We can apply SOLID principles as follows:

**1. Single Responsibility Principle (SRP)**

Create separate classes for different responsibilities:

- UserService handles user business logic.
- OrderService handles order processing.
- PaymentService handles payment processing.
- EmailService handles email notifications.

**2. Open/Closed Principle (OCP)**

Use an IPaymentService interface to support new payment methods without modifying existing payment processing logic.

**3. Liskov Substitution Principle (LSP)**

Ensure all payment implementations follow the IPaymentService contract and can be used interchangeably.

**4. Interface Segregation Principle (ISP)**

Create separate interfaces for product reading, writing, and deleting instead of one large interface.

**5. Dependency Inversion Principle (DIP)**

Make OrderService depend on the IPaymentService abstraction rather than a specific UPI or card payment implementation.

**ASP.NET Core Dependency Injection Example:**

```csharp
builder.Services.AddScoped<IPaymentService, UpiPaymentService>();

builder.Services.AddScoped<OrderService>();
```

**Practical best practices:**

- Keep classes small and focused.
- Use interfaces for abstractions.
- Prefer constructor injection.
- Avoid unnecessary inheritance.
- Use composition when appropriate.
- Write unit tests using mock dependencies.
- Avoid creating large interfaces.
- Extend functionality without frequently modifying existing code.

Applying SOLID principles makes applications easier to maintain, test, extend, and scale.

## 18. What is tight coupling and loose coupling? <span class="study-question-id" data-study-id="op-018" aria-hidden="true"></span>

Coupling refers to the degree of dependency between two classes.

### Tight Coupling

Tight coupling means one class is highly dependent on another concrete class.

**Real-world example: E-commerce Application**

```csharp
public class EmailService
{
    public void SendEmail()
    {
        Console.WriteLine("Email sent");
    }
}

public class OrderService
{
    private EmailService _emailService = new EmailService();

    public void PlaceOrder()
    {
        _emailService.SendEmail();
    }
}
```

Here, OrderService directly creates EmailService.

If we want to change the notification mechanism to SMS, we need to modify OrderService.

### Loose Coupling

Loose coupling means classes depend on abstractions rather than specific implementations.

**C# Example:**

```csharp
public interface INotificationService
{
    void SendNotification();
}

public class EmailService : INotificationService
{
    public void SendNotification()
    {
        Console.WriteLine("Email sent");
    }
}

public class SMSService : INotificationService
{
    public void SendNotification()
    {
        Console.WriteLine("SMS sent");
    }
}

public class OrderService
{
    private readonly INotificationService _notificationService;

    public OrderService(INotificationService notificationService)
    {
        _notificationService = notificationService;
    }

    public void PlaceOrder()
    {
        _notificationService.SendNotification();
    }
}
```

Now OrderService can work with different notification implementations.

**Difference:**

| Tight Coupling | Loose Coupling |
|---|---|
| High dependency between classes. | Low dependency between classes. |
| Difficult to modify. | Easier to modify. |
| Difficult to test independently. | Easier to test independently. |
| Less flexible. | More flexible. |
| Often depends on concrete classes. | Prefers abstractions. |

## 19. What is Composition Over Inheritance? <span class="study-question-id" data-study-id="op-019" aria-hidden="true"></span>

Composition over inheritance is a design principle that recommends using object composition instead of inheritance whenever it provides a more flexible design.

In simple words:

- Inheritance represents an IS-A relationship.
- Composition represents a HAS-A relationship.

**Real-world example: E-commerce Order System**

An OrderService has a PaymentService. An OrderService is not a PaymentService.

**Inheritance Example:**

```csharp
public class PaymentService
{
}

public class OrderService : PaymentService
{
}
```

This is conceptually incorrect because OrderService IS NOT a PaymentService.

**Composition Example:**

```csharp
public interface IPaymentService
{
    void ProcessPayment();
}

public class UpiPaymentService : IPaymentService
{
    public void ProcessPayment()
    {
        Console.WriteLine("UPI payment processed");
    }
}

public class OrderService
{
    private readonly IPaymentService _paymentService;

    public OrderService(IPaymentService paymentService)
    {
        _paymentService = paymentService;
    }

    public void PlaceOrder()
    {
        Console.WriteLine("Order placed");

        _paymentService.ProcessPayment();
    }
}
```

Here, OrderService HAS-A PaymentService.

**Benefits:**

- Reduces tight coupling.
- Improves flexibility.
- Promotes code reuse.
- Makes components easier to replace.
- Avoids unnecessary inheritance hierarchies.

**Real-world examples:**

- OrderService has a PaymentService.
- UserService has a UserRepository.
- OrderService has a NotificationService.
- ShoppingCart has a collection of CartItems.

## 20. What is the difference between association, aggregation, and composition? <span class="study-question-id" data-study-id="op-020" aria-hidden="true"></span>

All three represent relationships between objects in OOP.

### 1. Association

Association means two objects are connected or interact with each other.

There is no strong ownership relationship.

**Real-world example: Teacher and Student**

A teacher teaches students, but both can exist independently.

**C# Example:**

```csharp
public class Teacher
{
    public void Teach(Student student)
    {
        Console.WriteLine("Teaching student");
    }
}

public class Student
{
    public void AttendClass()
    {
        Console.WriteLine("Attending class");
    }
}
```

Here, Teacher and Student are associated with each other, but neither owns the other.

### 2. Aggregation

Aggregation is a weak HAS-A relationship.

One object contains or references another object, but the contained object can exist independently.

**Real-world example: Department and Employee**

A department has employees, but employees can exist even if the department is removed.

**C# Example:**

```csharp
public class Employee
{
    public string Name { get; set; }

    public Employee(string name)
    {
        Name = name;
    }
}

public class Department
{
    private readonly List<Employee> _employees;

    public Department(List<Employee> employees)
    {
        _employees = employees;
    }
}
```

Here, Employee objects are created independently and passed to Department.

### 3. Composition

Composition is a strong HAS-A relationship.

One object owns another object, and the contained object's lifecycle is managed by the owner.

**Real-world example: Order and OrderItem**

An order contains order items. These items belong to that particular order in the application's domain model.

**C# Example:**

```csharp
public class OrderItem
{
    public string ProductName { get; set; }
    public int Quantity { get; set; }

    public OrderItem(string productName, int quantity)
    {
        ProductName = productName;
        Quantity = quantity;
    }
}

public class Order
{
    private readonly List<OrderItem> _items = new();

    public void AddItem(string productName, int quantity)
    {
        _items.Add(new OrderItem(productName, quantity));
    }
}
```

Here, Order creates and manages its OrderItem objects.

**Difference:**

| Feature | Association | Aggregation | Composition |
|---|---|---|---|
| Relationship | General relationship | Weak HAS-A | Strong HAS-A |
| Ownership | No ownership implied | Weak ownership | Strong ownership |
| Lifecycle | Independent | Independent | Managed by owner |
| Example | Teacher and Student | Department and Employee | Order and OrderItem |
| UML notation | Simple line | Hollow diamond | Filled diamond |

**Important:** Composition represents lifecycle ownership in the domain model. The actual destruction of objects depends on the programming language and memory management mechanism.



