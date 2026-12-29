---
title: 'C# Questions'
---

## 1. What is C#? What are its main features? <span class="study-question-id" data-study-id="cs-001" aria-hidden="true"></span>

**Answer:**

C# (C-Sharp) is a modern, object-oriented, general-purpose programming language developed by Microsoft. It is mainly used to develop web applications, desktop applications, mobile applications, games, and APIs.

C# runs on the .NET platform.

**Main Features of C#:**

1. **Object-Oriented:** Supports inheritance, polymorphism, encapsulation, and abstraction.
2. **Type-Safe:** Helps prevent invalid operations on data types.
3. **Simple and Modern:** Has easy-to-understand syntax similar to C and C++.
4. **Platform Independent:** Modern .NET applications can run on Windows, Linux, and macOS.
5. **Automatic Garbage Collection:** Automatically manages memory by removing unused objects.
6. **Exception Handling:** Handles runtime errors using try, catch, and finally.
7. **Multithreading:** Supports executing multiple tasks concurrently.
8. **Rich Libraries:** Provides built-in libraries for file handling, databases, networking, and more.

**Example:**

```csharp
using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello World!");
    }
}
```

---

## 2. What is the difference between .NET Framework, .NET Core, and Modern .NET? <span class="study-question-id" data-study-id="cs-002" aria-hidden="true"></span>

**Answer:**

All three are development platforms used to build and run .NET applications.

| Feature | .NET Framework | .NET Core | Modern .NET |
|---|---|---|---|
| Platform | Windows only | Cross-platform | Cross-platform |
| Performance | Good | High | High |
| Open Source | Partially | Yes | Yes |
| Deployment | Mainly system-installed | Supports self-contained | Supports self-contained |
| Application Types | Web, desktop, services | Web, console, services | Web, desktop, mobile, services |
| Status | Maintenance | Replaced by modern .NET | Actively developed |

**Explanation:**

- **.NET Framework:** The original Windows-based platform used for applications such as ASP.NET, Windows Forms, and WPF.
- **.NET Core:** A cross-platform, open-source implementation introduced in 2016.
- **Modern .NET:** The unified platform introduced with .NET 5 in 2020. It continues the development of .NET Core.

**Important Interview Point:**

.NET Core 3.1 was followed by .NET 5. From .NET 5 onwards, Microsoft uses the name .NET instead of .NET Core.

Examples: .NET 6, .NET 7, .NET 8, .NET 9, and .NET 10.

---

## 3. What is the difference between Value Types and Reference Types? <span class="study-question-id" data-study-id="cs-003" aria-hidden="true"></span>

**Answer:**

In C#, data types are mainly divided into two categories: Value Types and Reference Types.

### Value Types

- Store their actual value directly.
- When assigned to another variable, the value is copied.
- Changes to one variable do not affect the other.
- Examples: int, float, double, bool, char, struct, and enum.

### Reference Types

- Store a reference to an object.
- When assigned to another variable, the reference is copied.
- Both variables can refer to the same object.
- Examples: class, string, array, object, interface, and delegate.

**Example of Value Type:**

```csharp
int a = 10;
int b = a;

b = 20;

Console.WriteLine(a); // 10
Console.WriteLine(b); // 20
```

**Example of Reference Type:**

```csharp
class Student
{
    public string Name;
}

Student s1 = new Student();
s1.Name = "Rahul";

Student s2 = s1;
s2.Name = "Amit";

Console.WriteLine(s1.Name); // Amit
```

**Key Difference:**

Value types copy the actual value, whereas reference types copy the reference to the object.

---

## 4. What is the difference between var, dynamic, and object? <span class="study-question-id" data-study-id="cs-004" aria-hidden="true"></span>

**Answer:**

All three can be used to declare variables in C#, but they behave differently.

| Feature | var | dynamic | object |
|---|---|---|---|
| Type Determination | Compile time | Runtime | Compile time |
| Type Checking | Compile time | Runtime | Compile time |
| Casting Required | Usually no | Usually no | Usually yes |
| IntelliSense | Yes | Limited | Limited without casting |
| Can Store Different Types | No, after inference | Yes | Yes |

### 1. var

- The compiler automatically determines the data type.
- Type is decided at compile time.
- Once assigned, its type cannot be changed.

**Example:**

```csharp
var name = "Rahul";
var age = 25;

// age = "Hello"; // Error
```

### 2. dynamic

- Type checking happens at runtime.
- Can hold different types of values.
- Errors may occur during execution.

**Example:**

```csharp
dynamic value = 10;

value = "Hello";

Console.WriteLine(value);
```

### 3. object

- It is the base type of all types in C#.
- Can store any type of value.
- Requires casting or pattern matching to access specific members.

**Example:**

```csharp
object value = 100;

int number = (int)value;

Console.WriteLine(number);
```

**Easy Way to Remember:**

- var = Compiler decides the type.
- dynamic = Runtime binding and type checking.
- object = Base type of all C# types.

---

## 5. What is Boxing and Unboxing? <span class="study-question-id" data-study-id="cs-005" aria-hidden="true"></span>

**Answer:**

Boxing and unboxing are operations used to convert between value types and reference types.

### Boxing

Boxing is the process of converting a value type into an object or interface reference type.

### Unboxing

Unboxing is the process of extracting a value type from a boxed object. It requires explicit casting.

**Example:**

```csharp
int number = 100;

// Boxing
object obj = number;

// Unboxing
int result = (int)obj;

Console.WriteLine(result);
```

**Output:**

```text
100
```

**Important Points:**

- Boxing can cause additional memory allocation.
- Unboxing requires explicit casting.
- Incorrect unboxing can cause an InvalidCastException.
- Excessive boxing and unboxing can affect application performance.

---

## 6. What is the difference between const, readonly, and static? <span class="study-question-id" data-study-id="cs-006" aria-hidden="true"></span>

**Answer:**

These keywords are used to define constants and class-level members in C#.

| Feature | const | readonly | static |
|---|---|---|---|
| Value Assignment | At declaration | Declaration or constructor | Depends on member |
| Can Change Later? | No | No, after initialization | Depends on declaration |
| Belongs To | Type (implicitly static for fields) | Instance or type | Type |
| Initialization | Compile time | Runtime allowed | Depends on member |

### 1. const

- Value must be assigned at declaration.
- Value cannot be changed.
- Used for compile-time constants.
- Const fields are implicitly static.

**Example:**

```csharp
class Test
{
    public const double PI = 3.14;
}
```

### 2. readonly

- Value can be assigned at declaration or inside a constructor.
- Cannot be reassigned after construction for an instance readonly field.
- Useful when the value is determined at runtime.

**Example:**

```csharp
class Student
{
    public readonly int Age;

    public Student()
    {
        Age = 25;
    }
}
```

### 3. static

- Belongs to the class rather than an individual object.
- Shared by all instances.
- Can be used with fields, methods, properties, and constructors.

**Example:**

```csharp
class Student
{
    public static string College = "ABC College";
}
```

**Easy Way to Remember:**

- const = Fixed value at compile time.
- readonly = Cannot be reassigned after initialization.
- static = Member belongs to the type, not an individual object.

---

## 7. What are Access Modifiers in C#? <span class="study-question-id" data-study-id="cs-007" aria-hidden="true"></span>

**Answer:**

Access modifiers define the accessibility or visibility of classes, methods, properties, and variables in C#.

C# provides six main accessibility levels:

1. **public:** Accessible from anywhere.
2. **private:** Accessible only within the containing type.
3. **protected:** Accessible within the containing type and derived classes.
4. **internal:** Accessible within the same assembly.
5. **protected internal:** Accessible within the same assembly OR derived classes in other assemblies.
6. **private protected:** Accessible within the containing type and derived classes in the same assembly.

**Example:**

```csharp
class Student
{
    public string Name;
    private int Age;
    protected string Address;
    internal string College;
}
```

**Why do we use Access Modifiers?**

Access modifiers help implement encapsulation and protect data from unwanted access.

---

## 8. What is the difference between public, private, protected, and internal? <span class="study-question-id" data-study-id="cs-008" aria-hidden="true"></span>

**Answer:**

These are four commonly used access modifiers in C#.

| Modifier | Same Class | Derived Class | Same Assembly | Other Assembly |
|---|---|---|---|---|
| public | Yes | Yes | Yes | Yes |
| private | Yes | No | No | No |
| protected | Yes | Yes | Depends on inheritance | Depends on inheritance |
| internal | Yes | Yes | Yes | No |

**Explanation:**

1. **public:** Members can be accessed from anywhere.
2. **private:** Members can only be accessed inside the containing type.
3. **protected:** Members can be accessed inside the containing type and its derived classes.
4. **internal:** Members can be accessed within the same assembly.

**Example:**

```csharp
class Parent
{
    public int A = 10;
    private int B = 20;
    protected int C = 30;
    internal int D = 40;
}

class Child : Parent
{
    public void Display()
    {
        Console.WriteLine(A); // Allowed
        // Console.WriteLine(B); // Not allowed
        Console.WriteLine(C); // Allowed
        Console.WriteLine(D); // Allowed
    }
}
```

**Easy Way to Remember:**

- public = Everywhere.
- private = Same class only.
- protected = Same class and child classes.
- internal = Same assembly.

**Note:** An assembly is a compiled .NET unit, such as a DLL or EXE. It is not necessarily the same as a project.

---

## 9. What is the difference between an Abstract Class and an Interface? <span class="study-question-id" data-study-id="cs-009" aria-hidden="true"></span>

**Answer:**

Both abstract classes and interfaces are used to achieve abstraction in C#.

### Abstract Class

- Declared using the abstract keyword.
- Can contain abstract and non-abstract methods.
- Can contain fields, constructors, and properties.
- Supports single class inheritance.
- Cannot be instantiated directly.

### Interface

- Declared using the interface keyword.
- Defines a contract that implementing types must follow.
- Can contain method and property declarations.
- A class can implement multiple interfaces.
- Cannot be instantiated directly.

**Difference Between Abstract Class and Interface:**

| Feature | Abstract Class | Interface |
|---|---|---|
| Methods | Abstract and implemented | Declarations and supported implementations |
| Fields | Allowed | Instance fields not allowed |
| Constructor | Allowed | Not allowed |
| Multiple Inheritance | No multiple class inheritance | Multiple interfaces supported |
| Access Modifiers | Supported | Members are generally public by default |
| Purpose | Shared base functionality | Defines a contract |

**Abstract Class Example:**

```csharp
abstract class Animal
{
    public abstract void Sound();

    public void Eat()
    {
        Console.WriteLine("Eating...");
    }
}

class Dog : Animal
{
    public override void Sound()
    {
        Console.WriteLine("Barking");
    }
}
```

**Interface Example:**

```csharp
interface IAnimal
{
    void Sound();
}

class Dog : IAnimal
{
    public void Sound()
    {
        Console.WriteLine("Barking");
    }
}
```

**When Should We Use Them?**

- Use an abstract class when different classes share common functionality and state.
- Use an interface when different classes need to follow the same contract.

**Important Interview Point:**

Modern C# interfaces can also have default implementations, static members, and other supported members. Therefore, interfaces are not limited to abstract method declarations.

---

## 10. What is Method Overloading and Method Overriding? <span class="study-question-id" data-study-id="cs-010" aria-hidden="true"></span>

**Answer:**

Method overloading and method overriding are examples of polymorphism in C#.

### Method Overloading

Method overloading means creating multiple methods with the same name but different parameter lists within the same class or through inheritance.

It is an example of compile-time polymorphism.

Different parameters can mean:

- Different number of parameters.
- Different parameter types.
- Different parameter order.

**Example:**

```csharp
class Calculator
{
    public int Add(int a, int b)
    {
        return a + b;
    }

    public int Add(int a, int b, int c)
    {
        return a + b + c;
    }

    public double Add(double a, double b)
    {
        return a + b;
    }
}
```

### Method Overriding

Method overriding means redefining a base class method in a derived class using the override keyword.

It is an example of runtime polymorphism.

**Example:**

```csharp
class Animal
{
    public virtual void Sound()
    {
        Console.WriteLine("Animal makes sound");
    }
}

class Dog : Animal
{
    public override void Sound()
    {
        Console.WriteLine("Dog barks");
    }
}
```

**Calling the Method:**

```csharp
Animal animal = new Dog();

animal.Sound();
```

**Output:**

```text
Dog barks
```

**Difference Between Method Overloading and Method Overriding:**

| Feature | Overloading | Overriding |
|---|---|---|
| Meaning | Same method name, different parameters | Redefining inherited method |
| Inheritance | Not required | Required |
| Polymorphism | Compile-time | Runtime |
| Keywords | No special keyword required | virtual and override |
| Parameters | Must differ | Must match the overridden signature |

---

## 11. What is the difference between Compile-Time and Runtime Polymorphism? <span class="study-question-id" data-study-id="cs-011" aria-hidden="true"></span>

**Answer:**

Polymorphism means one thing having multiple forms. In C#, polymorphism is mainly divided into two types:

### 1. Compile-Time Polymorphism

- Also known as static polymorphism.
- Method overloading is an example.
- The compiler decides which method to call during compilation.
- It is achieved using method overloading and operator overloading.

**Example:**

```csharp
class Calculator
{
    public int Add(int a, int b)
    {
        return a + b;
    }

    public int Add(int a, int b, int c)
    {
        return a + b + c;
    }
}

class Program
{
    static void Main()
    {
        Calculator calc = new Calculator();

        Console.WriteLine(calc.Add(10, 20));
        Console.WriteLine(calc.Add(10, 20, 30));
    }
}
```

### 2. Runtime Polymorphism

- Also known as dynamic polymorphism.
- Method overriding is an example.
- The method to execute is decided at runtime.
- It is achieved using virtual and override keywords.

**Example:**

```csharp
class Animal
{
    public virtual void Sound()
    {
        Console.WriteLine("Animal makes sound");
    }
}

class Dog : Animal
{
    public override void Sound()
    {
        Console.WriteLine("Dog barks");
    }
}

class Program
{
    static void Main()
    {
        Animal animal = new Dog();

        animal.Sound();
    }
}
```

**Output:**

```text
Dog barks
```

**Difference Between Compile-Time and Runtime Polymorphism:**

| Feature | Compile-Time | Runtime |
|---|---|---|
| Other Name | Static Polymorphism | Dynamic Polymorphism |
| Decision | Compile time | Runtime |
| Achieved By | Method overloading | Method overriding |
| Inheritance | Not required | Required |
| Performance | Generally faster | Involves runtime dispatch |

---

## 12. What is Inheritance? Does C# Support Multiple Inheritance? <span class="study-question-id" data-study-id="cs-012" aria-hidden="true"></span>

**Answer:**

Inheritance is an Object-Oriented Programming (OOP) concept in which one class acquires the properties and methods of another class.

The class whose properties are inherited is called the **Base Class or Parent Class**.

The class that inherits those properties is called the **Derived Class or Child Class**.

**Advantages of Inheritance:**

1. Code reusability.
2. Reduces code duplication.
3. Supports method overriding.
4. Improves code maintainability.
5. Helps achieve runtime polymorphism.

**Example:**

```csharp
class Animal
{
    public void Eat()
    {
        Console.WriteLine("Animal is eating");
    }
}

class Dog : Animal
{
    public void Bark()
    {
        Console.WriteLine("Dog is barking");
    }
}

class Program
{
    static void Main()
    {
        Dog dog = new Dog();

        dog.Eat();
        dog.Bark();
    }
}
```

**Output:**

```text
Animal is eating
Dog is barking
```

### Does C# Support Multiple Inheritance? <span class="study-question-id" data-study-id="cs-013" aria-hidden="true"></span>
No, C# does not support multiple inheritance through classes.

A class cannot inherit from more than one class directly.

However, C# supports implementing multiple interfaces.

**Example:**

```csharp
interface IAnimal
{
    void Eat();
}

interface IPet
{
    void Play();
}

class Dog : IAnimal, IPet
{
    public void Eat()
    {
        Console.WriteLine("Dog is eating");
    }

    public void Play()
    {
        Console.WriteLine("Dog is playing");
    }
}
```

**Important Interview Point:**

C# supports single, multilevel, and hierarchical inheritance through classes, but not multiple class inheritance. Multiple interfaces can be implemented by a single class.

---

## 13. What is Encapsulation? <span class="study-question-id" data-study-id="cs-014" aria-hidden="true"></span>

**Answer:**

Encapsulation is an Object-Oriented Programming concept in which data and the methods that operate on that data are wrapped together inside a class.

It also helps protect data by restricting direct access using access modifiers such as private and providing controlled access through public methods or properties.

**Advantages of Encapsulation:**

1. Data security.
2. Data hiding.
3. Better code maintainability.
4. Controlled access to variables.
5. Improved code organization.

**Example:**

```csharp
class Student
{
    private int age;

    public void SetAge(int value)
    {
        if (value > 0)
        {
            age = value;
        }
    }

    public int GetAge()
    {
        return age;
    }
}

class Program
{
    static void Main()
    {
        Student student = new Student();

        student.SetAge(25);

        Console.WriteLine(student.GetAge());
    }
}
```

**Output:**

```text
25
```

**Explanation:**

- The age variable is declared as private.
- It cannot be accessed directly outside the Student class.
- SetAge() controls how the age is assigned.
- GetAge() provides controlled access to the age.

**Real-World Example:**

Consider a bank account. Users cannot directly modify the account balance. They must deposit or withdraw money through authorized methods.

This is an example of encapsulation.

---

## 14. What is Abstraction? <span class="study-question-id" data-study-id="cs-015" aria-hidden="true"></span>

**Answer:**

Abstraction is an Object-Oriented Programming concept that hides implementation details and shows only the essential functionality to the user.

In C#, abstraction can be achieved using:

1. Abstract classes.
2. Interfaces.

**Advantages of Abstraction:**

1. Hides implementation details.
2. Reduces code complexity.
3. Improves code maintainability.
4. Provides better security through controlled exposure.
5. Makes applications easier to manage.

**Example Using Abstract Class:**

```csharp
abstract class Vehicle
{
    public abstract void Start();

    public void Stop()
    {
        Console.WriteLine("Vehicle stopped");
    }
}

class Car : Vehicle
{
    public override void Start()
    {
        Console.WriteLine("Car started");
    }
}

class Program
{
    static void Main()
    {
        Car car = new Car();

        car.Start();
        car.Stop();
    }
}
```

**Output:**

```text
Car started
Vehicle stopped
```

**Explanation:**

- Vehicle is an abstract class.
- Start() is an abstract method.
- Car provides the implementation of Start().
- The user can call Start() without knowing its internal implementation.

**Real-World Example:**

When we drive a car, we use the steering wheel, accelerator, and brake without knowing the internal working of the engine.

This is an example of abstraction.

---

## 15. What is the difference between virtual, override, and new? <span class="study-question-id" data-study-id="cs-016" aria-hidden="true"></span>

**Answer:**

These three keywords are used in inheritance to control how methods behave in base and derived classes.

### 1. virtual

- Used in the base class.
- Allows a method to be overridden in a derived class.
- Provides a default implementation.

### 2. override

- Used in the derived class.
- Provides a new implementation of a virtual or abstract base class method.
- Supports runtime polymorphism.

### 3. new

- Used in a derived class to hide a member of the base class.
- It does not override the base class method.
- The method called depends on the reference type.

**Example:**

```csharp
class Parent
{
    public virtual void Show()
    {
        Console.WriteLine("Parent Show");
    }

    public void Display()
    {
        Console.WriteLine("Parent Display");
    }
}

class Child : Parent
{
    public override void Show()
    {
        Console.WriteLine("Child Show");
    }

    public new void Display()
    {
        Console.WriteLine("Child Display");
    }
}

class Program
{
    static void Main()
    {
        Parent obj = new Child();

        obj.Show();
        obj.Display();
    }
}
```

**Output:**

```text
Child Show
Parent Display
```

**Explanation:**

- Show() uses override, so the Child implementation executes at runtime.
- Display() uses new, so the Parent implementation executes because the reference type is Parent.

**Difference Between virtual, override, and new:**

| Feature | virtual | override | new |
|---|---|---|---|
| Used In | Base class | Derived class | Derived class |
| Purpose | Allows overriding | Overrides base method | Hides base method |
| Runtime Polymorphism | Supports | Supports | Does not provide overriding |
| Base Method Required | No | Yes, virtual or abstract | No |

---

## 16. What is a Sealed Class? <span class="study-question-id" data-study-id="cs-017" aria-hidden="true"></span>

**Answer:**

A sealed class is a class that cannot be inherited by another class.

In C#, we use the sealed keyword to prevent inheritance.

**Advantages of Sealed Class:**

1. Prevents further inheritance.
2. Protects class implementation from being extended.
3. Can help the runtime optimize certain method calls.
4. Useful when a class is designed to be complete and not extended.

**Example:**

```csharp
sealed class Student
{
    public void Display()
    {
        Console.WriteLine("Student Details");
    }
}

// This will cause a compilation error.

// class Child : Student
// {
// }
```

**Explanation:**

- Student is declared as a sealed class.
- Another class cannot inherit from Student.
- Attempting to inherit from it results in a compilation error.

**Important Interview Point:**

A sealed class cannot be inherited, but we can create objects of a sealed class.

---

## 17. What is a Static Class? Can We Inherit a Static Class? <span class="study-question-id" data-study-id="cs-018" aria-hidden="true"></span>

**Answer:**

A static class is a class that cannot be instantiated and contains only static members.

We use the static keyword to declare a static class.

**Features of Static Class:**

1. Cannot create objects of a static class.
2. Cannot be inherited.
3. Can contain only static members.
4. Cannot have instance constructors.
5. Can have a static constructor.
6. Members can be accessed directly using the class name.

**Example:**

```csharp
static class Calculator
{
    public static int Add(int a, int b)
    {
        return a + b;
    }
}

class Program
{
    static void Main()
    {
        int result = Calculator.Add(10, 20);

        Console.WriteLine(result);
    }
}
```

**Output:**

```text
30
```

### Can We Inherit a Static Class? <span class="study-question-id" data-study-id="cs-019" aria-hidden="true"></span>
No, a static class cannot be inherited by another class.

**Example:**

```csharp
static class Parent
{
    public static void Display()
    {
        Console.WriteLine("Parent Class");
    }
}

// Compilation error:

// class Child : Parent
// {
// }
```

**Important Interview Point:**

A static class is useful when we need utility methods that do not depend on individual object instances.

Examples: Math, Convert, and utility/helper classes.

---

## 18. What is a Constructor? Explain Different Types of Constructors. <span class="study-question-id" data-study-id="cs-020" aria-hidden="true"></span>

**Answer:**

A constructor is a special method of a class that is automatically called when an object of that class is created.

It is mainly used to initialize the fields and properties of an object.

**Features of Constructor:**

1. Constructor name must be the same as the class name.
2. It does not have a return type, not even void.
3. It is automatically called when an object is created.
4. Constructors can be overloaded.
5. Constructors can have parameters.

### Types of Constructors in C#

### 1. Default Constructor

A constructor without parameters is called a default constructor.

If no instance constructor is declared, the compiler provides an implicit parameterless constructor.

**Example:**

```csharp
class Student
{
    public Student()
    {
        Console.WriteLine("Default Constructor");
    }
}

class Program
{
    static void Main()
    {
        Student s = new Student();
    }
}
```

**Output:**

```text
Default Constructor
```

### 2. Parameterized Constructor

A constructor that accepts parameters is called a parameterized constructor.

**Example:**

```csharp
class Student
{
    string name;
    int age;

    public Student(string n, int a)
    {
        name = n;
        age = a;
    }

    public void Display()
    {
        Console.WriteLine(name);
        Console.WriteLine(age);
    }
}

class Program
{
    static void Main()
    {
        Student s = new Student("Rahul", 25);

        s.Display();
    }
}
```

**Output:**

```text
Rahul
25
```

### 3. Copy Constructor

A constructor that creates an object by copying the values from another object of the same class is called a copy constructor.

C# does not automatically generate a copy constructor. We need to define it ourselves.

**Example:**

```csharp
class Student
{
    public string Name;
    public int Age;

    public Student(string name, int age)
    {
        Name = name;
        Age = age;
    }

    public Student(Student s)
    {
        Name = s.Name;
        Age = s.Age;
    }
}

class Program
{
    static void Main()
    {
        Student s1 = new Student("Rahul", 25);

        Student s2 = new Student(s1);

        Console.WriteLine(s2.Name);
        Console.WriteLine(s2.Age);
    }
}
```

**Output:**

```text
Rahul
25
```

### 4. Static Constructor

A static constructor is used to initialize static members of a class.

**Features:**

- It is called automatically by the runtime.
- It executes only once per type initialization.
- It cannot have parameters.
- It cannot have access modifiers.
- It cannot be called directly.

**Example:**

```csharp
class Student
{
    static Student()
    {
        Console.WriteLine("Static Constructor");
    }

    public Student()
    {
        Console.WriteLine("Instance Constructor");
    }
}

class Program
{
    static void Main()
    {
        Student s1 = new Student();
        Student s2 = new Student();
    }
}
```

**Output:**

```text
Static Constructor
Instance Constructor
Instance Constructor
```

**Note:** Constructor initialization order and timing can depend on when the type is first initialized.

### 5. Private Constructor

A private constructor prevents other classes from directly creating instances using that constructor.

It is commonly used in singleton patterns and utility classes.

**Example:**

```csharp
class Singleton
{
    private Singleton()
    {
        Console.WriteLine("Private Constructor");
    }

    public static Singleton CreateInstance()
    {
        return new Singleton();
    }
}

class Program
{
    static void Main()
    {
        Singleton obj = Singleton.CreateInstance();
    }
}
```

**Important Interview Point:**

The commonly discussed constructor types are default, parameterized, copy, static, and private constructors.

---

## 19. What is a Destructor in C#? <span class="study-question-id" data-study-id="cs-021" aria-hidden="true"></span>

**Answer:**

A destructor is a special method that is called by the Garbage Collector when an object is being finalized.

It is used for cleanup operations associated with an object.

In C#, a destructor is also known as a finalizer.

**Features of Destructor:**

1. Destructor name is the same as the class name, preceded by the `~` symbol.
2. It does not have a return type.
3. It cannot accept parameters.
4. It cannot have access modifiers.
5. It cannot be overloaded.
6. It is called by the Garbage Collector, not directly by the programmer.
7. Its execution time is not guaranteed.

**Example:**

```csharp
class Student
{
    public Student()
    {
        Console.WriteLine("Constructor Called");
    }

    ~Student()
    {
        Console.WriteLine("Destructor Called");
    }
}

class Program
{
    static void Main()
    {
        Student s = new Student();

        s = null;

        GC.Collect();
        GC.WaitForPendingFinalizers();
    }
}
```

**Possible Output:**

```text
Constructor Called
Destructor Called
```

**Important Interview Point:**

- Constructor initializes an object.
- Destructor/finalizer performs finalization when the Garbage Collector processes the object.
- Garbage Collection is automatic, and finalization is not guaranteed to happen immediately.
- For unmanaged resources, prefer IDisposable and the using statement instead of relying on a finalizer.

---

## 20. What is the difference between == and .Equals()? <span class="study-question-id" data-study-id="cs-022" aria-hidden="true"></span>

**Answer:**

Both `==` and `.Equals()` are used to compare values or objects in C#, but their behavior can be different depending on the data type and implementation.

### 1. == Operator

- It is an equality operator.
- For value types, it generally compares values.
- For reference types, it generally compares references unless the operator is overloaded.
- Some reference types, such as string, overload the == operator to compare values.

### 2. .Equals() Method

- It is a method inherited from the Object class.
- It is commonly overridden to compare object values.
- Its behavior depends on the implementation of the Equals() method.
- It can be used to compare object equality.

**Example with Value Types:**

```csharp
int a = 10;
int b = 10;

Console.WriteLine(a == b);
Console.WriteLine(a.Equals(b));
```

**Output:**

```text
True
True
```

**Example with String:**

```csharp
string s1 = "Hello";
string s2 = "Hello";

Console.WriteLine(s1 == s2);
Console.WriteLine(s1.Equals(s2));
```

**Output:**

```text
True
True
```

**Example with Custom Reference Types:**

```csharp
class Student
{
    public string Name;
}

class Program
{
    static void Main()
    {
        Student s1 = new Student();
        s1.Name = "Rahul";

        Student s2 = new Student();
        s2.Name = "Rahul";

        Console.WriteLine(s1 == s2);
        Console.WriteLine(s1.Equals(s2));
    }
}
```

**Output:**

```text
False
False
```

**Explanation:**

- Both objects have the same Name.
- But they are two different objects stored at different references.
- The default equality behavior for this class compares object identity.

**Important Interview Point:**

If we want to compare custom objects based on their property values, we can override the Equals() method and the GetHashCode() method.

**Example:**

```csharp
class Student
{
    public string Name;

    public override bool Equals(object obj)
    {
        if (obj is Student other)
        {
            return Name == other.Name;
        }

        return false;
    }

    public override int GetHashCode()
    {
        return Name?.GetHashCode() ?? 0;
    }
}
```

Now, two Student objects with the same Name can be considered equal using Equals().

**Difference Between == and .Equals():**

| Feature | == | .Equals() |
|---|---|---|
| Type | Operator | Method |
| Purpose | Compares equality | Compares equality |
| Value Types | Usually compares values | Usually compares values |
| Reference Types | Usually compares references unless overloaded | Default behavior usually compares object identity unless overridden |
| Customization | Can be overloaded | Can be overridden |
| Null Handling | Can compare null safely | Calling on a null instance causes NullReferenceException |

**Easy Way to Remember:**

- == is an equality operator.
- Equals() is a method used to check equality.
- For reference types, the actual behavior depends on whether equality has been customized.

---

## 21. What is the difference between String and StringBuilder? <span class="study-question-id" data-study-id="cs-023" aria-hidden="true"></span>

**Answer:**

In C#, both String and StringBuilder are used to store and manipulate text, but they work differently.

### String

- String is immutable, which means its value cannot be changed after creation.
- Whenever we modify a string, a new string object is created.
- Suitable for operations where text does not change frequently.
- Belongs to the System namespace.

### StringBuilder

- StringBuilder is mutable, which means its content can be modified.
- It modifies the existing character buffer instead of creating a new string for every modification.
- Suitable for frequent string modifications.
- Belongs to the System.Text namespace.

**Difference Between String and StringBuilder:**

| Feature | String | StringBuilder |
|---|---|---|
| Mutability | Immutable | Mutable |
| Modification | Creates a new string | Modifies its buffer |
| Performance | Less efficient for frequent modifications | Generally more efficient for frequent modifications |
| Memory | May create multiple string objects | Reuses its internal buffer when possible |
| Namespace | System | System.Text |
| Best Use | Fixed text | Frequently changing text |

**Example Using String:**

```csharp
string str = "Hello";

str = str + " World";

Console.WriteLine(str);
```

**Example Using StringBuilder:**

```csharp
using System.Text;

StringBuilder sb = new StringBuilder("Hello");

sb.Append(" World");

Console.WriteLine(sb);
```

**Output:**

```text
Hello World
```

**When Should We Use Them?**

- Use String when the text does not change frequently.
- Use StringBuilder when performing frequent string modifications, such as appending text inside a loop.

---

## 22. Why is a String Immutable in C#? <span class="study-question-id" data-study-id="cs-024" aria-hidden="true"></span>

**Answer:**

String is immutable in C#, which means once a string object is created, its value cannot be modified.

Whenever we modify a string, a new string object is created instead of changing the existing object.

**Example:**

```csharp
string name = "Rahul";

name = name + " Sharma";

Console.WriteLine(name);
```

**Output:**

```text
Rahul Sharma
```

**Explanation:**

- Initially, the string contains "Rahul".
- When we append " Sharma", a new string is created.
- The original string object remains unchanged.
- The variable name now refers to the new string.

**Why are Strings Immutable?**

1. **Security:** Helps prevent unexpected changes to sensitive text values.
2. **Thread Safety:** Multiple threads can safely read the same string without worrying about its contents changing.
3. **String Pooling:** Allows the runtime to reuse certain string instances through interning.
4. **Performance:** Makes string hashing and caching more reliable.
5. **Reliability:** Prevents accidental modification of existing string values.

**Important Interview Point:**

String immutability means the object cannot be modified after creation. The variable holding the string reference can still point to another string.

---

## 23. What is the difference between ref, out, and in? <span class="study-question-id" data-study-id="cs-025" aria-hidden="true"></span>

**Answer:**

In C#, ref, out, and in are parameter modifiers used to pass arguments by reference.

They allow methods to access the caller's variable instead of receiving only a copy of its value.

### 1. ref

- Used to pass a variable by reference.
- The variable must be initialized before passing it.
- The method can read and modify its value.

**Example:**

```csharp
class Program
{
    static void Update(ref int number)
    {
        number = 100;
    }

    static void Main()
    {
        int value = 10;

        Update(ref value);

        Console.WriteLine(value);
    }
}
```

**Output:**

```text
100
```

### 2. out

- Used to return multiple values from a method.
- The variable does not need to be initialized before passing it.
- The method must assign a value before returning.

**Example:**

```csharp
class Program
{
    static void GetValues(out int number)
    {
        number = 100;
    }

    static void Main()
    {
        int value;

        GetValues(out value);

        Console.WriteLine(value);
    }
}
```

**Output:**

```text
100
```

### 3. in

- Used to pass an argument by reference as a read-only parameter.
- The variable must be initialized before passing it.
- The method cannot modify the parameter through that reference.

**Example:**

```csharp
class Program
{
    static void Display(in int number)
    {
        Console.WriteLine(number);

        // number = 100; // Compilation error
    }

    static void Main()
    {
        int value = 50;

        Display(in value);
    }
}
```

**Output:**

```text
50
```

**Difference Between ref, out, and in:**

| Feature | ref | out | in |
|---|---|---|---|
| Initialization Required | Yes | No | Yes |
| Method Can Read | Yes | After assignment | Yes |
| Method Can Modify | Yes | Must assign | No |
| Purpose | Read and modify | Return values | Read-only reference |
| Keyword Required | Yes | Yes | Yes |

**Easy Way to Remember:**

- ref = Pass and modify an existing value.
- out = Return a value from a method.
- in = Pass a value as read-only.

---

## 24. What is a Nullable Type in C#? <span class="study-question-id" data-study-id="cs-026" aria-hidden="true"></span>

**Answer:**

A nullable type in C# allows a value type to store null in addition to its normal values.

Normally, value types such as int, bool, and double cannot store null.

By using nullable types, we can assign null to these value types.

**Syntax:**

```csharp
int? age = null;
```

The `?` symbol makes a value type nullable.

**Example:**

```csharp
class Program
{
    static void Main()
    {
        int? age = null;

        Console.WriteLine(age.HasValue);

        age = 25;

        Console.WriteLine(age.Value);
    }
}
```

**Output:**

```text
False
25
```

**Important Properties:**

1. **HasValue:** Checks whether the nullable variable contains a value.
2. **Value:** Gets the actual value if it is not null.
3. **GetValueOrDefault():** Returns the stored value or the default value if null.

**Example Using GetValueOrDefault():**

```csharp
int? age = null;

Console.WriteLine(age.GetValueOrDefault());
```

**Output:**

```text
0
```

**Example Using Null-Coalescing Operator:**

```csharp
int? age = null;

int result = age ?? 18;

Console.WriteLine(result);
```

**Output:**

```text
18
```

**Important Interview Point:**

Nullable value types are useful when a value may be missing, such as an optional date of birth, age, or database column.

Note: Reference types can also be declared nullable using nullable reference type annotations, such as `string? name`.

---

## 25. What is Exception Handling? Explain try, catch, finally, and throw. <span class="study-question-id" data-study-id="cs-027" aria-hidden="true"></span>

**Answer:**

Exception handling is a mechanism in C# used to handle runtime errors and prevent unexpected application termination.

It allows us to handle errors gracefully and maintain the normal flow of an application wherever possible.

C# provides four important keywords for exception handling:

1. try
2. catch
3. finally
4. throw

### 1. try

The try block contains code that may generate an exception.

### 2. catch

The catch block handles exceptions that occur inside the try block.

### 3. finally

The finally block contains cleanup code that normally executes whether an exception occurs or not.

### 4. throw

The throw keyword is used to raise an exception explicitly or rethrow an existing exception.

**Example:**

```csharp
class Program
{
    static void Main()
    {
        try
        {
            int a = 10;
            int b = 0;

            int result = a / b;

            Console.WriteLine(result);
        }
        catch (DivideByZeroException ex)
        {
            Console.WriteLine("Cannot divide by zero.");
        }
        finally
        {
            Console.WriteLine("Finally block executed.");
        }
    }
}
```

**Output:**

```text
Cannot divide by zero.
Finally block executed.
```

**Example Using throw:**

```csharp
class Program
{
    static void CheckAge(int age)
    {
        if (age < 18)
        {
            throw new Exception("Age must be 18 or above.");
        }

        Console.WriteLine("Eligible");
    }

    static void Main()
    {
        try
        {
            CheckAge(15);
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex.Message);
        }
    }
}
```

**Output:**

```text
Age must be 18 or above.
```

**Advantages of Exception Handling:**

1. Prevents unexpected application crashes where errors can be handled.
2. Improves application reliability.
3. Makes debugging easier.
4. Separates error-handling code from normal application logic.
5. Helps maintain application flow.

---

## 26. What is the difference between throw and throw ex? <span class="study-question-id" data-study-id="cs-028" aria-hidden="true"></span>

**Answer:**

Both throw and throw ex are used to rethrow an exception in C#, but they behave differently.

### 1. throw

- Rethrows the current exception.
- Preserves the original stack trace.
- Preferred when rethrowing an exception inside a catch block.

**Example:**

```csharp
try
{
    int a = 10;
    int b = 0;

    int result = a / b;
}
catch (Exception ex)
{
    Console.WriteLine("Exception caught");

    throw;
}
```

### 2. throw ex

- Throws the exception object again.
- Resets the stack trace to the current throw location.
- Makes it harder to identify the original source of the exception.
- Generally should be avoided when rethrowing an existing exception.

**Example:**

```csharp
try
{
    int a = 10;
    int b = 0;

    int result = a / b;
}
catch (Exception ex)
{
    Console.WriteLine("Exception caught");

    throw ex;
}
```

**Difference Between throw and throw ex:**

| Feature | throw | throw ex |
|---|---|---|
| Purpose | Rethrows current exception | Throws exception object again |
| Original Stack Trace | Preserved | Reset to current throw location |
| Recommended | Yes | Generally no |
| Usage | Inside catch block | Inside catch block |

**Important Interview Point:**

Always prefer `throw;` when rethrowing an existing exception because it preserves the original stack trace.

If you want to wrap an exception with additional information, create a new exception and pass the original exception as its inner exception.

**Example:**

```csharp
catch (Exception ex)
{
    throw new Exception("An error occurred.", ex);
}
```

---

## 27. What is Garbage Collection in .NET? <span class="study-question-id" data-study-id="cs-029" aria-hidden="true"></span>

**Answer:**

Garbage Collection (GC) is an automatic memory management mechanism in .NET.

It automatically identifies objects that are no longer reachable by the application and reclaims the memory occupied by those objects.

The Garbage Collector helps developers manage memory without manually freeing managed objects.

**How Garbage Collection Works:**

1. Objects are created and allocated memory on the managed heap.
2. The Garbage Collector identifies objects that are still reachable.
3. Objects that are no longer reachable become eligible for collection.
4. The Garbage Collector reclaims memory occupied by eligible objects.
5. It may compact the heap to reduce memory fragmentation.

**Example:**

```csharp
class Student
{
    public string Name;
}

class Program
{
    static void Main()
    {
        Student s = new Student();

        s.Name = "Rahul";

        s = null;

        GC.Collect();
    }
}
```

**Explanation:**

- A Student object is created.
- The variable s refers to the object.
- When s is assigned null, the object may become eligible for garbage collection if no other references exist.
- GC.Collect() requests garbage collection.

**Advantages of Garbage Collection:**

1. Automatic memory management.
2. Reduces memory management errors.
3. Helps prevent many memory leaks caused by forgotten object deallocation.
4. Improves application reliability.
5. Developers do not need to manually free managed object memory.

**Important Interview Point:**

Garbage Collection manages managed memory. It does not automatically guarantee that external resources such as database connections, file handles, and network connections are released immediately.

Use IDisposable and Dispose() for deterministic cleanup of such resources.

---

## 28. Explain the Generations in Garbage Collection. <span class="study-question-id" data-study-id="cs-030" aria-hidden="true"></span>

**Answer:**

In .NET, the Garbage Collector divides managed objects into three generations to improve memory management and performance.

The three generations are:

1. Generation 0
2. Generation 1
3. Generation 2

### 1. Generation 0

- Contains newly created objects.
- Objects are generally short-lived.
- It is collected more frequently than the older generations.
- If an object survives collection, it may be promoted to Generation 1.

### 2. Generation 1

- Contains objects that survived a Generation 0 collection.
- Acts as a buffer between short-lived and long-lived objects.
- Objects that survive may be promoted to Generation 2.

### 3. Generation 2

- Contains long-lived objects.
- Collected less frequently than Generation 0.
- Can contain objects that survive multiple garbage collections.

**Difference Between GC Generations:**

| Feature | Generation 0 | Generation 1 | Generation 2 |
|---|---|---|---|
| Objects | Newly created | Survived Gen 0 | Long-lived |
| Lifetime | Short | Medium | Long |
| Collection Frequency | High | Medium | Lower |
| Memory Management | Frequent collection | Intermediate collection | Less frequent collection |

**How Objects Move Between Generations:**

```text
New Object
    |
    v
Generation 0
    |
    | Survives GC
    v
Generation 1
    |
    | Survives GC
    v
Generation 2
```

**Important Interview Point:**

The Garbage Collector generally collects Generation 0 more frequently because most objects are short-lived.

This generational approach improves performance by avoiding unnecessary examination of long-lived objects during every collection.

Note: Large objects are generally allocated on the Large Object Heap (LOH), which is collected along with Generation 2.

---

## 29. What is IDisposable? <span class="study-question-id" data-study-id="cs-031" aria-hidden="true"></span>

**Answer:**

IDisposable is an interface in C# used to release unmanaged resources and perform cleanup operations.

It provides a Dispose() method that developers can implement to release resources such as:

1. File handles.
2. Database connections.
3. Network connections.
4. Unmanaged memory.
5. Other external resources.

**Syntax:**

```csharp
public interface IDisposable
{
    void Dispose();
}
```

**Example:**

```csharp
using System;

class Student : IDisposable
{
    public void Display()
    {
        Console.WriteLine("Student Details");
    }

    public void Dispose()
    {
        Console.WriteLine("Resources Released");
    }
}

class Program
{
    static void Main()
    {
        using (Student s = new Student())
        {
            s.Display();
        }
    }
}
```

**Output:**

```text
Student Details
Resources Released
```

**Explanation:**

- Student implements IDisposable.
- The Dispose() method is used for cleanup.
- The using statement automatically calls Dispose() when execution leaves the using block, including when an exception occurs.

**Advantages of IDisposable:**

1. Provides deterministic resource cleanup.
2. Helps release unmanaged resources.
3. Prevents resource leaks.
4. Makes resource management easier.
5. Works with the using statement.

**Important Interview Point:**

IDisposable is an interface, whereas Dispose() is the method used to perform cleanup.

---

## 30. What is the difference between Dispose() and Finalize()? <span class="study-question-id" data-study-id="cs-032" aria-hidden="true"></span>

**Answer:**

Both Dispose() and Finalize() are related to resource cleanup in C#, but they work differently.

### 1. Dispose()

- Dispose() is a method provided through the IDisposable interface.
- It is called explicitly by the developer or automatically through a using statement.
- Used for deterministic cleanup.
- Helps release unmanaged resources and dispose of other disposable objects.
- Cleanup can happen immediately when Dispose() is called.

### 2. Finalize()

- Finalize is associated with the Garbage Collector.
- It is called by the runtime during object finalization.
- Its execution time is not guaranteed.
- It is used as a fallback mechanism for releasing unmanaged resources.
- In C#, a finalizer is written using the destructor syntax.

**Difference Between Dispose() and Finalize():**

| Feature | Dispose() | Finalize() |
|---|---|---|
| Purpose | Resource cleanup | Finalization fallback |
| Called By | Developer or using statement | Garbage Collector/runtime |
| Execution | Deterministic when called | Non-deterministic |
| Interface | IDisposable | No IDisposable interface required |
| Timing | Can be called immediately | Called during GC finalization |
| Performance | Generally less overhead | Adds finalization overhead |
| Recommended | Yes, for resource cleanup | Only when necessary |

**Example Using Dispose():**

```csharp
using System;

class Student : IDisposable
{
    public void Dispose()
    {
        Console.WriteLine("Dispose Called");
    }
}

class Program
{
    static void Main()
    {
        using (Student s = new Student())
        {
            Console.WriteLine("Student Object Created");
        }
    }
}
```

**Output:**

```text
Student Object Created
Dispose Called
```

**Example Using Finalizer:**

```csharp
using System;

class Student
{
    ~Student()
    {
        Console.WriteLine("Finalizer Called");
    }
}
```

**Important Interview Point:**

- Dispose() is used for deterministic cleanup.
- Finalize() is handled by the Garbage Collector.
- Prefer IDisposable and using for resource management.
- Do not depend on finalizers for timely cleanup.

---

## 31. What is the using statement? <span class="study-question-id" data-study-id="cs-033" aria-hidden="true"></span>

**Answer:**

The `using` statement in C# is used to automatically dispose of objects that implement the `IDisposable` interface.

It helps release resources such as:
- File handles.
- Database connections.
- Network connections.
- Stream objects.

When execution leaves the using block, the Dispose() method is automatically called, even if an exception occurs.

**Example:**

```csharp
using System;
using System.IO;

class Program
{
    static void Main()
    {
        using (StreamWriter writer = new StreamWriter("test.txt"))
        {
            writer.WriteLine("Hello World");
        }

        Console.WriteLine("File operation completed");
    }
}
```

**Explanation:**

- A StreamWriter object is created.
- Data is written into the file.
- When the using block finishes, Dispose() is automatically called.
- The file resource is released.

**Advantages of using statement:**

1. Automatically releases resources.
2. Prevents resource leaks.
3. Reduces the need to call Dispose() manually.
4. Makes code cleaner and easier to maintain.
5. Works safely with exceptions.

**Important Interview Point:**

The using statement is commonly used with objects that implement IDisposable.

Modern C# also supports using declarations.

**Example:**

```csharp
using StreamWriter writer = new StreamWriter("test.txt");

writer.WriteLine("Hello World");
```

The resource is disposed when execution leaves the enclosing scope.

---

## 32. What are Delegates in C#? <span class="study-question-id" data-study-id="cs-034" aria-hidden="true"></span>

**Answer:**

A delegate in C# is a type-safe reference to a method.

It holds a reference to a method that has a compatible signature and return type.

Delegates are used to pass methods as parameters, implement callback mechanisms, and support event handling.

**Advantages of Delegates:**

1. Provides type safety.
2. Supports callback functionality.
3. Helps implement event handling.
4. Supports method references.
5. Helps achieve loose coupling.

**Syntax:**

```csharp
delegate returnType DelegateName(parameters);
```

**Example:**

```csharp
using System;

delegate void MyDelegate(string message);

class Program
{
    static void Display(string message)
    {
        Console.WriteLine(message);
    }

    static void Main()
    {
        MyDelegate del = Display;

        del("Hello from Delegate");
    }
}
```

**Output:**

```text
Hello from Delegate
```

**Explanation:**

- MyDelegate is a delegate.
- Display() is a method with a matching signature.
- The delegate stores a reference to Display().
- Calling del() executes the Display() method.

**Types of Delegates:**

1. Single-cast delegate: Refers to one method.
2. Multicast delegate: Can refer to multiple methods.
3. Generic delegates: Common built-in delegates include Action, Func, and Predicate.

**Example of Multicast Delegate:**

```csharp
using System;

delegate void MyDelegate();

class Program
{
    static void Method1()
    {
        Console.WriteLine("Method 1");
    }

    static void Method2()
    {
        Console.WriteLine("Method 2");
    }

    static void Main()
    {
        MyDelegate del = Method1;

        del += Method2;

        del();
    }
}
```

**Output:**

```text
Method 1
Method 2
```

**Important Interview Point:**

Delegates are commonly used in events, LINQ, callbacks, and asynchronous programming.

---

## 33. What are Events? How are they different from Delegates? <span class="study-question-id" data-study-id="cs-035" aria-hidden="true"></span>

**Answer:**

An event in C# is a mechanism used to notify other parts of an application when something happens.

Events are based on delegates.

They are commonly used in:
- Button click events.
- User interface interactions.
- Notifications.
- Message handling.
- Application communication.

**Example:**

```csharp
using System;

class Student
{
    public event Action StudentRegistered;

    public void Register()
    {
        Console.WriteLine("Student Registered");

        StudentRegistered?.Invoke();
    }
}

class Program
{
    static void Main()
    {
        Student student = new Student();

        student.StudentRegistered += () =>
        {
            Console.WriteLine("Notification Sent");
        };

        student.Register();
    }
}
```

**Output:**

```text
Student Registered
Notification Sent
```

**Explanation:**

- StudentRegistered is an event.
- The event uses the Action delegate.
- A method is subscribed using +=.
- When Register() is called, the event is raised.
- The subscribed method executes.

**Difference Between Delegate and Event:**

| Feature | Delegate | Event |
|---|---|---|
| Meaning | Reference to a method | Notification mechanism |
| Based On | Delegate type | Delegate type |
| Invocation | Can be invoked by anyone with access to the delegate | Normally only the declaring class can raise it |
| Subscription | Supports += and -= | Supports += and -= |
| Purpose | Call methods | Notify subscribers |
| Security | More flexible access | Controlled invocation |

**Important Interview Point:**

A delegate is used to reference methods, whereas an event is used to notify subscribers when something happens.

An event restricts external code from directly invoking it.

---

## 34. What are Lambda Expressions? <span class="study-question-id" data-study-id="cs-036" aria-hidden="true"></span>

**Answer:**

A lambda expression in C# is a short way of writing an anonymous function.

It is commonly used with delegates, LINQ, and collection operations.

Lambda expressions use the `=>` operator, which is called the lambda operator.

**Syntax:**

```csharp
(parameters) => expression
```

**Example:**

```csharp
using System;

class Program
{
    static void Main()
    {
        Func<int, int, int> add = (a, b) => a + b;

        Console.WriteLine(add(10, 20));
    }
}
```

**Output:**

```text
30
```

**Explanation:**

- Func is a built-in generic delegate.
- (a, b) represents input parameters.
- => separates parameters from the expression.
- a + b is the operation performed.
- The result is returned automatically.

**Example Using Lambda with List:**

```csharp
using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        List<int> numbers = new List<int>
        {
            10, 20, 30, 40, 50
        };

        var result = numbers.FindAll(n => n > 25);

        foreach (var number in result)
        {
            Console.WriteLine(number);
        }
    }
}
```

**Output:**

```text
30
40
50
```

**Advantages of Lambda Expressions:**

1. Reduces code length.
2. Improves readability for simple operations.
3. Commonly used in LINQ.
4. Supports delegates.
5. Useful for filtering and sorting collections.

**Important Interview Point:**

Lambda expressions are widely used in LINQ queries, Entity Framework, and collection operations.

---

## 35. What are Extension Methods? <span class="study-question-id" data-study-id="cs-037" aria-hidden="true"></span>

**Answer:**

Extension methods in C# allow us to add new methods to existing types without modifying their original source code or creating a derived class.

Extension methods are static methods defined inside a non-generic static class.

The first parameter uses the `this` keyword to specify the type being extended.

**Syntax:**

```csharp
public static returnType MethodName(this ExistingType value)
{
    // Logic
}
```

**Example:**

```csharp
using System;

static class StringExtensions
{
    public static string AddWelcome(this string name)
    {
        return "Welcome " + name;
    }
}

class Program
{
    static void Main()
    {
        string name = "Rahul";

        Console.WriteLine(name.AddWelcome());
    }
}
```

**Output:**

```text
Welcome Rahul
```

**Explanation:**

- StringExtensions is a static class.
- AddWelcome() is a static extension method.
- The this keyword specifies that the method extends the string type.
- We can call AddWelcome() directly on a string variable.

**Advantages of Extension Methods:**

1. Extend existing types without modifying them.
2. Improve code readability.
3. Promote code reusability.
4. Commonly used in LINQ.
5. Avoid unnecessary inheritance.

**Important Interview Point:**

Extension methods do not actually modify the original class. They are static methods that can be called using instance method syntax.

If an instance method with the same signature exists, the instance method takes precedence.

---

## 36. What are Anonymous Types? <span class="study-question-id" data-study-id="cs-038" aria-hidden="true"></span>

**Answer:**

Anonymous types in C# allow us to create objects without explicitly defining a class.

They are commonly used when we need temporary objects to store a set of read-only properties.

The `var` keyword is generally used to declare anonymous type variables.

**Example:**

```csharp
class Program
{
    static void Main()
    {
        var student = new
        {
            Name = "Rahul",
            Age = 25,
            City = "Mumbai"
        };

        Console.WriteLine(student.Name);
        Console.WriteLine(student.Age);
        Console.WriteLine(student.City);
    }
}
```

**Output:**

```text
Rahul
25
Mumbai
```

**Explanation:**

- We create an object without defining a separate class.
- The compiler automatically generates an anonymous type.
- Properties are inferred from the assigned values.
- Properties of anonymous types are read-only after initialization.

**Advantages of Anonymous Types:**

1. Reduces unnecessary class creation.
2. Useful for temporary data storage.
3. Commonly used in LINQ queries.
4. Improves code readability for simple projections.

**Important Interview Point:**

Anonymous types are mainly used for temporary data representation, especially in LINQ.

---

## 37. What are Generics? Why do we use them? <span class="study-question-id" data-study-id="cs-039" aria-hidden="true"></span>

**Answer:**

Generics in C# allow us to create classes, methods, interfaces, and delegates that work with different data types without writing separate code for each type.

Generics provide type safety, code reusability, and better performance by avoiding unnecessary boxing and unboxing in many scenarios.

**Advantages of Generics:**

1. Code reusability.
2. Type safety.
3. Better performance.
4. Reduces code duplication.
5. Avoids unnecessary boxing and unboxing.
6. Makes applications easier to maintain.

**Example Without Generics:**

```csharp
using System.Collections;

class Program
{
    static void Main()
    {
        ArrayList list = new ArrayList();

        list.Add(10);
        list.Add("Hello");

        int number = (int)list[0];
    }
}
```

Here, different data types can be added, and explicit casting may be required.

**Example Using Generics:**

```csharp
using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        List<int> numbers = new List<int>();

        numbers.Add(10);
        numbers.Add(20);
        numbers.Add(30);

        foreach (int number in numbers)
        {
            Console.WriteLine(number);
        }
    }
}
```

**Output:**

```text
10
20
30
```

**Example of Generic Class:**

```csharp
class Box<T>
{
    public T Value;

    public void Display()
    {
        Console.WriteLine(Value);
    }
}
```

**Using Generic Class:**

```csharp
Box<int> intBox = new Box<int>();

intBox.Value = 100;

intBox.Display();

Box<string> stringBox = new Box<string>();

stringBox.Value = "Hello";

stringBox.Display();
```

**Explanation:**

- T is a generic type parameter.
- Box<int> works with integer values.
- Box<string> works with string values.
- We can reuse the same class with different data types.

**Important Interview Point:**

Common generic collections include:

- List<T>
- Dictionary<TKey, TValue>
- Queue<T>
- Stack<T>
- HashSet<T>

---

## 38. What is the difference between IEnumerable and IQueryable? <span class="study-question-id" data-study-id="cs-040" aria-hidden="true"></span>

**Answer:**

Both IEnumerable and IQueryable are interfaces used to work with collections of data in C#.

However, they differ in how queries are executed and where filtering happens.

### 1. IEnumerable

- Belongs to the System.Collections.Generic namespace.
- Used to work with in-memory collections.
- LINQ operations generally execute using delegates.
- Filtering and processing generally happen in application memory.
- Commonly used with List, Array, and other in-memory collections.

### 2. IQueryable

- Belongs to the System.Linq namespace.
- Used to build queries against queryable data sources.
- Uses expression trees to represent queries.
- Query providers can translate supported expressions into queries such as SQL.
- Filtering can happen at the database level when using a suitable provider.

**Difference Between IEnumerable and IQueryable:**

| Feature | IEnumerable | IQueryable |
|---|---|---|
| Namespace | System.Collections.Generic | System.Linq |
| Query Representation | Delegates | Expression Trees |
| Execution | In-memory processing in typical use | Provider-dependent |
| Data Processing | Generally application memory | Can be database-side |
| Common Usage | Lists and arrays | Entity Framework queries |
| Query Translation | Not normally translated to SQL | Supported by query providers |

**Example Using IEnumerable:**

```csharp
using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        IEnumerable<int> numbers =
            new List<int> { 10, 20, 30, 40, 50 };

        var result = numbers.Where(n => n > 20);

        foreach (var number in result)
        {
            Console.WriteLine(number);
        }
    }
}
```

**Output:**

```text
30
40
50
```

**Example Using IQueryable:**

```csharp
using System;
using System.Linq;

class Program
{
    static void Main()
    {
        IQueryable<int> numbers =
            new int[] { 10, 20, 30, 40, 50 }.AsQueryable();

        var result = numbers.Where(n => n > 20);

        foreach (var number in result)
        {
            Console.WriteLine(number);
        }
    }
}
```

**Output:**

```text
30
40
50
```

**Real-World Example Using Entity Framework:**

```csharp
IQueryable<Student> students =
    context.Students.Where(s => s.Age > 18);
```

When executed by a suitable Entity Framework query provider, the filter can be translated into SQL and executed by the database.

**Important Interview Point:**

IEnumerable is commonly used for in-memory data processing, whereas IQueryable is useful when building queries that a provider can translate and execute against an external data source.

Note: IQueryable does not automatically guarantee database execution. Actual behavior depends on its query provider.

---

## 39. What is the difference between List, Array, and Dictionary? <span class="study-question-id" data-study-id="cs-041" aria-hidden="true"></span>

**Answer:**

Array, List, and Dictionary are collection types in C# used to store and manage multiple values.

However, they differ in size, structure, and data access.

### 1. Array

- Stores multiple values of the same type.
- Has a fixed size after creation.
- Elements are accessed using an index.
- Provides fast indexed access.

**Example:**

```csharp
int[] numbers = { 10, 20, 30, 40, 50 };

Console.WriteLine(numbers[0]);
```

**Output:**

```text
10
```

### 2. List

- Stores multiple values of the same type.
- Its size can grow or shrink dynamically.
- Elements are accessed using an index.
- Provides methods such as Add(), Remove(), and Contains().

**Example:**

```csharp
using System.Collections.Generic;

List<int> numbers = new List<int>();

numbers.Add(10);
numbers.Add(20);
numbers.Add(30);

Console.WriteLine(numbers[1]);
```

**Output:**

```text
20
```

### 3. Dictionary

- Stores data in key-value pairs.
- Each key must be unique.
- Values are accessed using keys.
- Provides efficient key-based lookup.

**Example:**

```csharp
using System;
using System.Collections.Generic;

Dictionary<int, string> students =
    new Dictionary<int, string>();

students.Add(1, "Rahul");
students.Add(2, "Amit");
students.Add(3, "Priya");

Console.WriteLine(students[1]);
```

**Output:**

```text
Rahul
```

**Difference Between Array, List, and Dictionary:**

| Feature | Array | List | Dictionary |
|---|---|---|---|
| Structure | Indexed collection | Dynamic indexed collection | Key-value collection |
| Size | Fixed | Dynamic | Dynamic |
| Access | Index | Index | Key |
| Duplicate Values | Allowed | Allowed | Allowed |
| Duplicate Keys | Not applicable | Not applicable | Not allowed |
| Performance | Fast indexed access | Fast indexed access | Fast key lookup |
| Namespace | System | System.Collections.Generic | System.Collections.Generic |

**When Should We Use Them?**

- Use Array when the number of elements is fixed.
- Use List when the number of elements can change.
- Use Dictionary when data needs to be accessed using unique keys.

**Important Interview Point:**

Array and List use indexes for accessing elements, whereas Dictionary uses keys to access values.

---

## 40. What is the difference between Task, Thread, and ThreadPool? <span class="study-question-id" data-study-id="cs-042" aria-hidden="true"></span>

**Answer:**

Task, Thread, and ThreadPool are concepts in C# used for executing work concurrently or asynchronously.

However, they serve different purposes.

### 1. Thread

A Thread represents an actual execution thread managed by the operating system.

**Features:**

- Represents an independent execution path.
- Can be created and controlled manually.
- Has its own stack.
- Has creation and management overhead.
- Useful when dedicated thread control is required.

**Example:**

```csharp
using System;
using System.Threading;

class Program
{
    static void Display()
    {
        Console.WriteLine("Thread is running");
    }

    static void Main()
    {
        Thread thread = new Thread(Display);

        thread.Start();

        thread.Join();
    }
}
```

**Output:**

```text
Thread is running
```

### 2. ThreadPool

ThreadPool is a collection of reusable worker threads managed by .NET.

**Features:**

- Reuses existing threads.
- Reduces thread creation overhead.
- Managed automatically by the runtime.
- Suitable for short-running background work.
- Does not provide the same level of dedicated thread control as manually created threads.

**Example:**

```csharp
using System;
using System.Threading;

class Program
{
    static void Display(object state)
    {
        Console.WriteLine("ThreadPool is running");
    }

    static void Main()
    {
        ThreadPool.QueueUserWorkItem(Display);

        Thread.Sleep(500);
    }
}
```

**Output:**

```text
ThreadPool is running
```

### 3. Task

Task represents an asynchronous operation or unit of work.

It is part of the Task Parallel Library (TPL).

**Features:**

- Supports asynchronous programming.
- Commonly uses ThreadPool threads for CPU-bound work.
- Supports async and await.
- Provides exception handling and cancellation support.
- Makes concurrent programming easier.

**Example:**

```csharp
using System;
using System.Threading.Tasks;

class Program
{
    static async Task Main()
    {
        Task task = Task.Run(() =>
        {
            Console.WriteLine("Task is running");
        });

        await task;
    }
}
```

**Output:**

```text
Task is running
```

**Difference Between Task, Thread, and ThreadPool:**

| Feature | Thread | ThreadPool | Task |
|---|---|---|---|
| Meaning | Actual execution thread | Collection of reusable threads | Represents an operation |
| Management | Manual or runtime | Runtime managed | Task scheduler |
| Thread Creation | Can create dedicated thread | Reuses existing threads | Usually scheduled on ThreadPool for CPU work |
| Performance | Higher creation overhead | Lower overhead for short work | Convenient abstraction |
| Async/Await | Not directly | Not directly | Fully supports |
| Cancellation | Requires coordination | Requires coordination | Supports CancellationToken |
| Best Use | Dedicated thread control | Short background work | Asynchronous and concurrent operations |

**When Should We Use Them?**

- Use Thread when you need direct control over a dedicated execution thread.
- Use ThreadPool for short-running background work.
- Use Task for modern asynchronous programming and CPU-bound parallel work.

**Important Interview Point:**

Task does not necessarily mean a new thread is created.

For example, Task.Run() generally schedules CPU-bound work on a ThreadPool thread, whereas an I/O-bound operation such as an asynchronous database or HTTP call can await completion without occupying a thread for the entire wait.

---





