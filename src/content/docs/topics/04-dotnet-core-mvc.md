---
title: 'ASP.NET Core and ASP.NET MVC'
---

## 1. What is ASP.NET Core? <span class="study-question-id" data-study-id="mvc-001" aria-hidden="true"></span>

**ASP.NET Core** is an open-source, cross-platform, high-performance web development framework developed by Microsoft.

It is used to build:
- Web applications
- RESTful APIs
- Microservices
- Real-time applications using SignalR
- Cloud-based applications

ASP.NET Core is the redesigned version of the traditional ASP.NET framework.

### Key Features

1. **Cross-platform:** Runs on Windows, Linux, and macOS.
2. **High Performance:** Optimized for building fast web applications.
3. **Open Source:** Its source code is publicly available.
4. **Built-in Dependency Injection:** Supports DI by default.
5. **Middleware-based Pipeline:** Handles HTTP requests through middleware components.
6. **Unified Framework:** Supports MVC, Web API, Razor Pages, and Minimal APIs.
7. **Cloud Friendly:** Suitable for Docker, Kubernetes, and cloud deployments.

### Example

Creating a simple API endpoint in ASP.NET Core:

```csharp
var builder = WebApplication.CreateBuilder(args);

var app = builder.Build();

app.MapGet("/", () => "Hello ASP.NET Core!");

app.Run();
```

**Interview Answer:** ASP.NET Core is a cross-platform, open-source framework used to build modern web applications and APIs. It provides high performance, built-in dependency injection, middleware support, and cloud-friendly development.

---

## 2. What is the difference between ASP.NET MVC and ASP.NET Core MVC? <span class="study-question-id" data-study-id="mvc-002" aria-hidden="true"></span>

ASP.NET MVC is based on the traditional .NET Framework, whereas ASP.NET Core MVC is based on the modern .NET platform.

### Differences

| ASP.NET MVC | ASP.NET Core MVC |
|---|---|
| Runs on .NET Framework | Runs on modern .NET |
| Primarily Windows-based | Cross-platform |
| Supports System.Web | Does not depend on System.Web |
| Uses Global.asax | Uses Program.cs |
| Uses Web.config for configuration | Uses appsettings.json and other configuration providers |
| Does not have built-in DI by default | Built-in dependency injection |
| Uses traditional HTTP modules and handlers | Uses middleware |
| Less suitable for modern cloud-native applications | Designed for modern cloud-native applications |
| Web API and MVC were separate frameworks | MVC and Web API are unified |
| Generally heavier architecture | Modular and lightweight architecture |

### Example: ASP.NET MVC

In traditional ASP.NET MVC:

```csharp
public class HomeController : Controller
{
    public ActionResult Index()
    {
        return View();
    }
}
```

### Example: ASP.NET Core MVC

```csharp
public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }
}
```

**Interview Answer:** ASP.NET Core MVC is the modern, cross-platform version of ASP.NET MVC. It provides built-in dependency injection, middleware-based request processing, better performance, and support for modern .NET applications.

---

## 3. Explain the ASP.NET Core Request Pipeline. <span class="study-question-id" data-study-id="mvc-003" aria-hidden="true"></span>

The **ASP.NET Core request pipeline** is the sequence of middleware components through which an HTTP request passes before generating an HTTP response.

Each middleware component can:

1. Process the incoming request.
2. Pass the request to the next middleware.
3. Stop further request processing.
4. Process the outgoing response.

The request pipeline is configured in Program.cs.

### Example

```csharp
var builder = WebApplication.CreateBuilder(args);

var app = builder.Build();

app.UseHttpsRedirection();

app.UseRouting();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();
```

### Request Pipeline Flow

```text
HTTP Request
     |
     v
HTTPS Redirection
     |
     v
Routing
     |
     v
Authentication
     |
     v
Authorization
     |
     v
Controller / Endpoint
     |
     v
HTTP Response
```

### Important Middleware Methods

| Method | Purpose |
|---|---|
| UseHttpsRedirection() | Redirects HTTP requests to HTTPS |
| UseRouting() | Matches incoming requests to endpoints |
| UseAuthentication() | Identifies the user |
| UseAuthorization() | Checks user permissions |
| UseStaticFiles() | Serves static files such as CSS, JS, and images |
| UseExceptionHandler() | Handles unhandled exceptions |
| MapControllers() | Maps controller endpoints |
| Run() | Adds terminal middleware that ends the pipeline |

### Important Point

Middleware executes in the order in which it is registered.

For example:

```csharp
app.Use(async (context, next) =>
{
    Console.WriteLine("Before Middleware 1");

    await next();

    Console.WriteLine("After Middleware 1");
});

app.Use(async (context, next) =>
{
    Console.WriteLine("Before Middleware 2");

    await next();

    Console.WriteLine("After Middleware 2");
});
```

Output:

```text
Before Middleware 1
Before Middleware 2
After Middleware 2
After Middleware 1
```

**Interview Answer:** The ASP.NET Core request pipeline is a sequence of middleware components that process HTTP requests and responses. Middleware executes in registration order for requests and generally in reverse order when processing responses.

---

## 4. What is Middleware? <span class="study-question-id" data-study-id="mvc-004" aria-hidden="true"></span>

**Middleware** is a software component in ASP.NET Core that handles HTTP requests and responses.

Middleware components are executed one after another in the request pipeline.

Each middleware can:

- Perform some operation on the request.
- Modify the request or response.
- Call the next middleware.
- Stop the request pipeline.

### Common Examples of Middleware

1. Authentication Middleware
2. Authorization Middleware
3. Exception Handling Middleware
4. HTTPS Redirection Middleware
5. Static Files Middleware
6. Routing Middleware
7. CORS Middleware

### Example

```csharp
app.Use(async (context, next) =>
{
    Console.WriteLine("Request received");

    await next();

    Console.WriteLine("Response generated");
});
```

Here:

- `context` represents the current HTTP request and response.
- `next` represents the next middleware in the pipeline.
- `await next()` passes execution to the next middleware.

### Use() vs Run() vs Map()

| Method | Description |
|---|---|
| Use() | Adds middleware and can call the next middleware |
| Run() | Adds terminal middleware; does not call the next middleware |
| Map() | Creates a separate pipeline for a matching request path |

**Interview Answer:** Middleware is a component that sits in the ASP.NET Core request pipeline and handles HTTP requests and responses. It can execute logic, pass control to the next middleware, or terminate the pipeline.

---

## 5. How do you create Custom Middleware? <span class="study-question-id" data-study-id="mvc-005" aria-hidden="true"></span>

Custom middleware is middleware created by developers to implement application-specific functionality.

For example:
- Request logging
- Exception handling
- Request validation
- Custom authentication logic
- Measuring request execution time

There are multiple ways to create custom middleware. One common approach is using a separate middleware class.

### Step 1: Create Custom Middleware Class

Create a class named `RequestLoggingMiddleware.cs`.

```csharp
public class RequestLoggingMiddleware
{
    private readonly RequestDelegate _next;

    public RequestLoggingMiddleware(RequestDelegate next)
    {
        _next = next;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        Console.WriteLine("Request started: " +
            context.Request.Path);

        await _next(context);

        Console.WriteLine("Request completed: " +
            context.Request.Path);
    }
}
```

### Step 2: Create Middleware Extension Method

Create a static class:

```csharp
public static class MiddlewareExtensions
{
    public static IApplicationBuilder
        UseRequestLogging(this IApplicationBuilder app)
    {
        return app.UseMiddleware<RequestLoggingMiddleware>();
    }
}
```

### Step 3: Register Middleware in Program.cs

```csharp
var builder = WebApplication.CreateBuilder(args);

var app = builder.Build();

app.UseRequestLogging();

app.MapGet("/", () => "Hello World!");

app.Run();
```

### Output

When a request comes to the application:

```text
Request started: /
Request completed: /
```

### Important Points

- `RequestDelegate` represents the next middleware.
- `HttpContext` contains request and response information.
- `InvokeAsync()` executes the middleware logic.
- `_next(context)` passes control to the next middleware.
- `UseMiddleware<T>()` registers custom middleware.

**Interview Answer:** We can create custom middleware by creating a class that accepts RequestDelegate in its constructor and implements an InvokeAsync method. We then register it in Program.cs using UseMiddleware<T>().

---

## 6. What is the difference between Middleware and Filters? <span class="study-question-id" data-study-id="mvc-006" aria-hidden="true"></span>

Both middleware and filters are used to execute common logic, but they work at different levels of the ASP.NET Core application.

**Middleware works at the HTTP request pipeline level, whereas filters work inside the MVC action execution pipeline.**

### Differences

| Middleware | Filters |
|---|---|
| Works at the HTTP request pipeline level | Works inside the MVC pipeline |
| Executes before MVC action execution | Executes around specific MVC stages |
| Can handle all HTTP requests | Primarily applies to MVC controllers and actions |
| Configured in Program.cs | Configured globally, at controller level, or action level |
| Does not directly depend on MVC action execution | Has access to MVC action context |
| Used for logging, authentication, exception handling, etc. | Used for action validation, result processing, and action-specific authorization |
| Can handle requests that do not reach MVC | Applies to MVC requests that enter the filter pipeline |

### Types of MVC Filters

ASP.NET Core MVC provides five main types of filters:

1. **Authorization Filters:** Execute early to check authorization.
2. **Resource Filters:** Execute before and after the rest of the MVC filter pipeline.
3. **Action Filters:** Execute before and after controller action methods.
4. **Exception Filters:** Handle exceptions from MVC action execution.
5. **Result Filters:** Execute before and after action results are processed.

### Middleware Example

```csharp
app.Use(async (context, next) =>
{
    Console.WriteLine("Middleware Before");

    await next();

    Console.WriteLine("Middleware After");
});
```

### Action Filter Example

```csharp
using Microsoft.AspNetCore.Mvc.Filters;

public class CustomActionFilter : IActionFilter
{
    public void OnActionExecuting(
        ActionExecutingContext context)
    {
        Console.WriteLine("Before Action Execution");
    }

    public void OnActionExecuted(
        ActionExecutedContext context)
    {
        Console.WriteLine("After Action Execution");
    }
}
```

Register the filter globally:

```csharp
builder.Services.AddControllersWithViews(options =>
{
    options.Filters.Add<CustomActionFilter>();
});
```

**Interview Answer:** Middleware is used for handling common HTTP request and response operations across the application, whereas filters are used to execute logic at specific stages of MVC controller and action execution.

---

## 7. What is Dependency Injection in ASP.NET Core? <span class="study-question-id" data-study-id="mvc-007" aria-hidden="true"></span>

**Dependency Injection (DI)** is a design pattern used to achieve loose coupling between classes.

Instead of creating dependent objects inside a class, dependencies are provided from outside, usually through a constructor.

ASP.NET Core provides a built-in dependency injection container.

### Without Dependency Injection

Here, the controller creates its own service object.

```csharp
public class HomeController : Controller
{
    private readonly UserService _userService;

    public HomeController()
    {
        _userService = new UserService();
    }

    public IActionResult Index()
    {
        var users = _userService.GetUsers();

        return View(users);
    }
}
```

**Problem:**

- Tight coupling between controller and service.
- Difficult to perform unit testing.
- Difficult to replace implementations.

### With Dependency Injection

First, create an interface:

```csharp
public interface IUserService
{
    string GetUser();
}
```

Implement the interface:

```csharp
public class UserService : IUserService
{
    public string GetUser()
    {
        return "John";
    }
}
```

Register the service in Program.cs:

```csharp
builder.Services.AddScoped<IUserService, UserService>();
```

Inject the dependency into the controller:

```csharp
public class HomeController : Controller
{
    private readonly IUserService _userService;

    public HomeController(IUserService userService)
    {
        _userService = userService;
    }

    public IActionResult Index()
    {
        var user = _userService.GetUser();

        return Content(user);
    }
}
```

Now ASP.NET Core automatically creates and provides the required `UserService` object.

### Advantages of Dependency Injection

1. Loose coupling.
2. Better unit testing.
3. Easy maintenance.
4. Better code reusability.
5. Easy replacement of implementations.

**Interview Answer:** Dependency Injection is a design pattern in which dependencies are provided to a class instead of the class creating them internally. ASP.NET Core provides a built-in DI container that manages object creation and their lifetimes.

---

## 8. What are the three DI lifetimes: Transient, Scoped, and Singleton? <span class="study-question-id" data-study-id="mvc-008" aria-hidden="true"></span>

ASP.NET Core provides three main dependency injection service lifetimes.

### 1. Transient

A new instance is created every time the service is requested from the DI container.

**Example:**

```csharp
builder.Services.AddTransient<IUserService, UserService>();
```

If the service is requested multiple times, a new instance is created for each resolution.

**Use Cases:**
- Lightweight services.
- Stateless services.
- Services that do not need to maintain state.

### 2. Scoped

A single instance is created per scope.

In a typical ASP.NET Core web application, a scope is created for each HTTP request.

All requests for that service within the same request share the same instance.

**Example:**

```csharp
builder.Services.AddScoped<IUserService, UserService>();
```

**Use Cases:**
- Database operations.
- Entity Framework Core DbContext.
- Request-specific services.

### 3. Singleton

Only one instance is created and shared throughout the application's lifetime.

**Example:**

```csharp
builder.Services.AddSingleton<IUserService, UserService>();
```

All requests use the same service instance.

**Use Cases:**
- Application-wide configuration services.
- Shared caches.
- Thread-safe services.

### Comparison

| Lifetime | Instance Creation | Instance Sharing |
|---|---|---|
| Transient | Every resolution | Not shared by the container |
| Scoped | Once per scope | Shared within the same scope |
| Singleton | Once per service registration | Shared across all scopes |

### Simple Example

```csharp
builder.Services.AddTransient<TransientService>();

builder.Services.AddScoped<ScopedService>();

builder.Services.AddSingleton<SingletonService>();
```

**Interview Answer:**

- Transient: Creates a new instance every time it is resolved.
- Scoped: Creates one instance per request scope.
- Singleton: Creates one instance for the entire application lifetime.

---

## 9. What is the difference between AddTransient, AddScoped, and AddSingleton? <span class="study-question-id" data-study-id="mvc-009" aria-hidden="true"></span>

These three methods register services in the ASP.NET Core dependency injection container, but they differ in how instances are created and reused.

### AddTransient()

Creates a new service instance every time it is requested from the container.

```csharp
builder.Services.AddTransient<IUserService, UserService>();
```

Example:

If the service is requested three times, three separate instances are created.

### AddScoped()

Creates one instance per scope.

```csharp
builder.Services.AddScoped<IUserService, UserService>();
```

Example:

If the service is requested three times during the same HTTP request, the same instance is returned.

For another HTTP request, a new instance is created.

### AddSingleton()

Creates one instance for the entire application lifetime.

```csharp
builder.Services.AddSingleton<IUserService, UserService>();
```

Example:

If the service is requested multiple times across different HTTP requests, the same instance is returned.

### Practical Example

Consider the following service:

```csharp
public interface IMyService
{
    Guid GetId();
}

public class MyService : IMyService
{
    private readonly Guid _id = Guid.NewGuid();

    public Guid GetId()
    {
        return _id;
    }
}
```

Register all three lifetimes:

```csharp
builder.Services.AddTransient<TransientService>();

builder.Services.AddScoped<ScopedService>();

builder.Services.AddSingleton<SingletonService>();
```

For testing, you can use `IMyService` with three separate registrations and expose their IDs through an API endpoint.

### Comparison Table

| Feature | AddTransient | AddScoped | AddSingleton |
|---|---|---|---|
| Instance creation | Every resolution | Once per scope | Once per registration |
| Same HTTP request | New instance per resolution | Same instance | Same instance |
| Different HTTP requests | New instance | New instance | Same instance |
| Memory usage | Depends on number of resolutions | One per scope | One shared instance |
| Thread safety | Depends on implementation | Usually request-isolated, but not automatically thread-safe | Must be thread-safe when accessed concurrently |
| Best use | Lightweight services | Request-specific services | Shared application-wide services |

### Important Interview Point

Entity Framework Core's `DbContext` is registered as Scoped by default when using:

```csharp
builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection"));
});
```

**Interview Answer:** AddTransient creates a new instance every time the service is resolved. AddScoped creates one instance per request scope. AddSingleton creates one instance that is shared throughout the application's lifetime.

---

## 10. What happens if you inject a Scoped service into a Singleton? <span class="study-question-id" data-study-id="mvc-010" aria-hidden="true"></span>

Injecting a Scoped service directly into a Singleton service is generally not recommended because it creates a lifetime mismatch.

A Singleton lives for the entire application lifetime, whereas a Scoped service lives only for a particular scope, typically one HTTP request.

### Example

Consider the following services:

```csharp
public interface IUserService
{
    string GetUser();
}

public class UserService : IUserService
{
    public string GetUser()
    {
        return "John";
    }
}
```

Register the services:

```csharp
builder.Services.AddScoped<IUserService, UserService>();

builder.Services.AddSingleton<MySingletonService>();
```

Singleton service:

```csharp
public class MySingletonService
{
    private readonly IUserService _userService;

    public MySingletonService(IUserService userService)
    {
        _userService = userService;
    }
}
```

### What Happens? <span class="study-question-id" data-study-id="mvc-011" aria-hidden="true"></span>
When ASP.NET Core attempts to create `MySingletonService`, it also tries to resolve the scoped `IUserService`.

With scope validation enabled, the application throws an exception similar to:

```text
InvalidOperationException:
Cannot consume scoped service 'IUserService'
from singleton 'MySingletonService'.
```

If scope validation is disabled, the scoped dependency can effectively be retained by the Singleton for its lifetime.

This causes the scoped service to behave like a long-lived dependency, which can lead to:

1. Incorrect sharing of request-specific data.
2. Unexpected application behavior.
3. Thread-safety problems.
4. Memory and resource management issues.

### How to Solve This Problem? <span class="study-question-id" data-study-id="mvc-012" aria-hidden="true"></span>
**Solution 1: Use IServiceScopeFactory**

Instead of directly injecting a scoped service, inject `IServiceScopeFactory` into the Singleton.

Example:

```csharp
public class MySingletonService
{
    private readonly IServiceScopeFactory _scopeFactory;

    public MySingletonService(IServiceScopeFactory scopeFactory)
    {
        _scopeFactory = scopeFactory;
    }

    public void Process()
    {
        using (var scope = _scopeFactory.CreateScope())
        {
            var userService =
                scope.ServiceProvider.GetRequiredService<IUserService>();

            var user = userService.GetUser();

            Console.WriteLine(user);
        }
    }
}
```

Register the services:

```csharp
builder.Services.AddScoped<IUserService, UserService>();

builder.Services.AddSingleton<MySingletonService>();
```

Here:
- `IServiceScopeFactory` creates a new scope.
- `GetRequiredService()` resolves the scoped service from that scope.
- The scoped service is disposed when the scope is disposed, assuming it is disposable.

**Solution 2: Change the Singleton to Scoped**

If the service needs request-specific dependencies, register it as Scoped instead.

```csharp
builder.Services.AddScoped<MySingletonService>();
```

Now both services have compatible lifetimes.

### Important Interview Point

A Singleton should not directly depend on a Scoped service. If a Singleton needs a Scoped service, use `IServiceScopeFactory` to create a scope and resolve the dependency inside that scope.

**Interview Answer:** Injecting a Scoped service directly into a Singleton creates a captive dependency. With scope validation enabled, ASP.NET Core throws an exception. To solve this, we can use IServiceScopeFactory to create a scope and resolve the Scoped service, or change the Singleton's lifetime to Scoped if appropriate.

---

## 11. What is the Program.cs file? <span class="study-question-id" data-study-id="mvc-013" aria-hidden="true"></span>

**Program.cs** is the entry point of an ASP.NET Core application.

It is responsible for:
- Creating the application builder.
- Registering services in the Dependency Injection container.
- Configuring middleware.
- Configuring routing and endpoints.
- Starting the web application.

In modern ASP.NET Core versions (.NET 6 and later), Program.cs combines the responsibilities that were previously handled by Program.cs and Startup.cs.

### Example

```csharp
var builder = WebApplication.CreateBuilder(args);

// Register services
builder.Services.AddControllersWithViews();

builder.Services.AddScoped<IUserService, UserService>();

// Build application
var app = builder.Build();

// Configure middleware
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();

app.UseStaticFiles();

app.UseRouting();

app.UseAuthentication();

app.UseAuthorization();

// Configure routing
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();
```

### Important Methods

| Method | Purpose |
|---|---|
| WebApplication.CreateBuilder() | Creates the application builder |
| builder.Services | Registers application services |
| builder.Build() | Builds the application |
| app.Use() | Adds middleware |
| app.Map() | Maps endpoints or branches the pipeline |
| app.Run() | Starts the application |

### Interview Answer

Program.cs is the entry point of an ASP.NET Core application. It is used to configure services, dependency injection, middleware, routing, and application startup.

---

## 12. What was Startup.cs used for in older ASP.NET Core versions? <span class="study-question-id" data-study-id="mvc-014" aria-hidden="true"></span>

**Startup.cs** was used in older ASP.NET Core versions to configure application services and the HTTP request pipeline.

It mainly contained two important methods:

1. ConfigureServices()
2. Configure()

### 1. ConfigureServices()

This method was used to register services in the Dependency Injection container.

Example:

```csharp
public void ConfigureServices(IServiceCollection services)
{
    services.AddControllersWithViews();

    services.AddScoped<IUserService, UserService>();
}
```

### 2. Configure()

This method was used to configure the HTTP request pipeline by registering middleware.

Example:

```csharp
public void Configure(IApplicationBuilder app,
                      IWebHostEnvironment env)
{
    if (env.IsDevelopment())
    {
        app.UseDeveloperExceptionPage();
    }
    else
    {
        app.UseExceptionHandler("/Home/Error");
    }

    app.UseHttpsRedirection();

    app.UseStaticFiles();

    app.UseRouting();

    app.UseAuthentication();

    app.UseAuthorization();

    app.UseEndpoints(endpoints =>
    {
        endpoints.MapControllerRoute(
            name: "default",
            pattern: "{controller=Home}/{action=Index}/{id?}");
    });
}
```

### Difference Between Program.cs and Startup.cs

| Program.cs | Startup.cs |
|---|---|
| Application entry point | Used to configure services and middleware |
| Creates and starts the application | Configures application behavior |
| Exists in both older and modern versions | Commonly used in older ASP.NET Core hosting models |
| Modern versions contain most startup configuration directly | Used separate ConfigureServices() and Configure() methods |

### What Changed in .NET 6? <span class="study-question-id" data-study-id="mvc-015" aria-hidden="true"></span>
Starting with .NET 6, ASP.NET Core introduced the minimal hosting model.

The responsibilities of Startup.cs can now be handled directly in Program.cs.

### Interview Answer

Startup.cs was used in older ASP.NET Core versions to configure application services using ConfigureServices() and configure the HTTP request pipeline using Configure(). In .NET 6 and later, these responsibilities are generally handled in Program.cs.

---

## 13. What is Routing in ASP.NET Core? <span class="study-question-id" data-study-id="mvc-016" aria-hidden="true"></span>

**Routing** is the process of matching an incoming HTTP request URL to a specific controller action or endpoint.

It determines which action method should handle a particular request.

For example:

```text
https://localhost:5001/Home/Index
```

Here:
- Home is the controller.
- Index is the action method.

### Example

Controller:

```csharp
public class HomeController : Controller
{
    public IActionResult Index()
    {
        return Content("Home Page");
    }

    public IActionResult About()
    {
        return Content("About Page");
    }
}
```

Configure routing in Program.cs:

```csharp
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");
```

### URL Examples

| URL | Controller | Action |
|---|---|---|
| /Home/Index | Home | Index |
| /Home/About | Home | About |
| /Home/Details/10 | Home | Details |
| / | Home | Index |

### Types of Routing

ASP.NET Core MVC supports two common routing approaches:

1. Conventional Routing
2. Attribute Routing

**Interview Answer:**

Routing is the mechanism that maps incoming HTTP requests to the appropriate controller action or endpoint based on the URL and HTTP method.

---

## 14. What is Attribute Routing? <span class="study-question-id" data-study-id="mvc-017" aria-hidden="true"></span>

**Attribute Routing** is a routing technique in which we define routes directly on controllers and action methods using attributes.

It provides more control over URL patterns.

### Example

```csharp
[Route("api/users")]
[ApiController]
public class UsersController : ControllerBase
{
    [HttpGet]
    public IActionResult GetUsers()
    {
        return Ok("All Users");
    }

    [HttpGet("{id}")]
    public IActionResult GetUser(int id)
    {
        return Ok($"User ID: {id}");
    }

    [HttpPost]
    public IActionResult CreateUser()
    {
        return Ok("User Created");
    }
}
```

### URLs

| HTTP Method | URL | Action |
|---|---|---|
| GET | /api/users | GetUsers() |
| GET | /api/users/10 | GetUser(10) |
| POST | /api/users | CreateUser() |

### Common Routing Attributes

| Attribute | Purpose |
|---|---|
| [Route] | Defines a route |
| [HttpGet] | Handles GET requests |
| [HttpPost] | Handles POST requests |
| [HttpPut] | Handles PUT requests |
| [HttpDelete] | Handles DELETE requests |
| [HttpPatch] | Handles PATCH requests |

### Advantages

- Easy to define custom URLs.
- Suitable for REST APIs.
- Provides better control over routes.
- Supports route parameters and constraints.

**Interview Answer:**

Attribute routing allows us to define URL patterns directly on controllers and action methods using attributes such as [Route], [HttpGet], and [HttpPost].

---

## 15. What is Conventional Routing? <span class="study-question-id" data-study-id="mvc-018" aria-hidden="true"></span>

**Conventional Routing** is a routing technique in which we define a common URL pattern centrally, usually in Program.cs.

ASP.NET Core uses this pattern to identify the controller, action, and optional route parameters.

### Example

Program.cs:

```csharp
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");
```

### Understanding the Pattern

```text
{controller=Home}/{action=Index}/{id?}
```

| Part | Meaning |
|---|---|
| controller | Controller name |
| action | Action method name |
| id | Optional parameter |
| Home | Default controller |
| Index | Default action |

### Controller Example

```csharp
public class ProductController : Controller
{
    public IActionResult Index()
    {
        return Content("Product List");
    }

    public IActionResult Details(int id)
    {
        return Content($"Product ID: {id}");
    }
}
```

### URL Examples

```text
/Product/Index
/Product/Details/10
/Product/Details/20
```

### Attribute Routing vs Conventional Routing

| Attribute Routing | Conventional Routing |
|---|---|
| Routes are defined using attributes | Routes are defined centrally |
| Applied to controllers and actions | Uses a common URL pattern |
| Provides more control over URLs | Follows a predefined pattern |
| Commonly used in Web APIs | Commonly used in MVC applications |
| Uses [Route], [HttpGet], etc. | Uses MapControllerRoute() |

### Interview Answer

Conventional routing defines a common URL pattern in Program.cs using MapControllerRoute(). The framework uses this pattern to identify the controller, action, and route parameters.

---

## 16. What is Model Binding? <span class="study-question-id" data-study-id="mvc-019" aria-hidden="true"></span>

**Model Binding** is the process of automatically mapping incoming HTTP request data to action method parameters or model properties.

Instead of manually reading request data, ASP.NET Core automatically binds the values.

Model binding can retrieve data from:
- Query strings.
- Route values.
- Form fields.
- Request bodies (using input formatters, commonly with [FromBody]).

### Example 1: Query String Binding

URL:

```text
/Student/Details?id=10
```

Controller:

```csharp
public class StudentController : Controller
{
    public IActionResult Details(int id)
    {
        return Content($"Student ID: {id}");
    }
}
```

ASP.NET Core automatically assigns `10` to the id parameter.

### Example 2: Route Binding

URL:

```text
/Student/Details/10
```

Controller:

```csharp
[Route("Student")]
public class StudentController : Controller
{
    [HttpGet("Details/{id}")]
    public IActionResult Details(int id)
    {
        return Content($"Student ID: {id}");
    }
}
```

### Example 3: Model Binding

Create a model:

```csharp
public class Student
{
    public int Id { get; set; }

    public string Name { get; set; }

    public int Age { get; set; }
}
```

Controller:

```csharp
[HttpPost]
public IActionResult Create(Student student)
{
    return Content($"Name: {student.Name}, Age: {student.Age}");
}
```

When form data is submitted, ASP.NET Core automatically maps the submitted values to the Student object.

### Important Binding Attributes

| Attribute | Purpose |
|---|---|
| [FromQuery] | Gets data from query string |
| [FromRoute] | Gets data from route values |
| [FromForm] | Gets data from form fields |
| [FromBody] | Gets data from the request body |
| [FromHeader] | Gets data from HTTP headers |

Example:

```csharp
[HttpGet]
public IActionResult GetStudent([FromQuery] int id)
{
    return Ok(id);
}
```

**Interview Answer:**

Model Binding is the process of automatically mapping incoming HTTP request data, such as query strings, route values, form fields, and request bodies, to action method parameters or model properties.

---

## 17. What is Model Validation? <span class="study-question-id" data-study-id="mvc-020" aria-hidden="true"></span>

**Model Validation** is the process of checking whether the data received from the user satisfies the defined validation rules.

It helps ensure that valid data enters the application.

ASP.NET Core supports model validation using Data Annotations and custom validation logic.

### Example

Create a Student model:

```csharp
using System.ComponentModel.DataAnnotations;

public class Student
{
    [Required]
    public string Name { get; set; }

    [Required]
    [Range(18, 60)]
    public int Age { get; set; }

    [EmailAddress]
    public string Email { get; set; }
}
```

Controller:

```csharp
[HttpPost]
public IActionResult Create(Student student)
{
    if (ModelState.IsValid)
    {
        return Ok("Student Created Successfully");
    }

    return BadRequest(ModelState);
}
```

### Common Validation Attributes

| Attribute | Purpose |
|---|---|
| [Required] | Field is mandatory |
| [StringLength] | Specifies maximum and minimum string length |
| [Range] | Specifies allowed numeric range |
| [EmailAddress] | Validates email format |
| [Phone] | Validates phone number format |
| [RegularExpression] | Validates using a regular expression |
| [Compare] | Compares two properties |
| [MinLength] | Specifies minimum length |
| [MaxLength] | Specifies maximum length |

### How Does Model Validation Work? <span class="study-question-id" data-study-id="mvc-021" aria-hidden="true"></span>
1. User submits data.
2. ASP.NET Core performs model binding.
3. Validation rules are executed.
4. Validation errors are added to ModelState.
5. The application checks ModelState.IsValid.
6. If valid, the application processes the data.
7. If invalid, validation errors are returned or displayed.

### Important Point: [ApiController]

When using [ApiController] on an API controller, ASP.NET Core automatically returns HTTP 400 Bad Request when model validation fails.

Example:

```csharp
[ApiController]
[Route("api/[controller]")]
public class StudentsController : ControllerBase
{
    [HttpPost]
    public IActionResult Create(Student student)
    {
        return Ok("Student Created");
    }
}
```

Here, explicit ModelState.IsValid checking is generally unnecessary for automatic validation responses.

**Interview Answer:**

Model Validation checks whether incoming model data satisfies defined validation rules. ASP.NET Core supports validation through Data Annotations, custom validation attributes, and ModelState.IsValid.

---

## 18. What are Data Annotations? <span class="study-question-id" data-study-id="mvc-022" aria-hidden="true"></span>

**Data Annotations** are attributes used to define validation rules and metadata on model properties.

They are available in the System.ComponentModel.DataAnnotations namespace.

They are commonly used for:
- Required field validation.
- String length validation.
- Numeric range validation.
- Email validation.
- Display names.
- Database-related metadata.

### Example

```csharp
using System.ComponentModel.DataAnnotations;

public class Employee
{
    [Required(ErrorMessage = "Name is required")]
    [StringLength(50, MinimumLength = 3)]
    public string Name { get; set; }

    [Required]
    [Range(18, 60, ErrorMessage = "Age must be between 18 and 60")]
    public int Age { get; set; }

    [Required]
    [EmailAddress(ErrorMessage = "Invalid email address")]
    public string Email { get; set; }

    [Display(Name = "Mobile Number")]
    [Phone]
    public string Mobile { get; set; }
}
```

### Common Data Annotation Attributes

| Attribute | Description |
|---|---|
| [Required] | Makes a property mandatory |
| [StringLength] | Defines string length limits |
| [Range] | Defines numeric limits |
| [EmailAddress] | Validates email format |
| [Phone] | Validates phone format |
| [RegularExpression] | Validates using a pattern |
| [Compare] | Compares two properties |
| [Display] | Defines display name |
| [DataType] | Specifies data type metadata |
| [Key] | Defines a primary key in Entity Framework |
| [NotMapped] | Excludes a property from EF Core mapping |

### Custom Data Annotation Example

We can also create our own validation attribute.

```csharp
using System.ComponentModel.DataAnnotations;

public class NotAllowedAttribute : ValidationAttribute
{
    private readonly string _value;

    public NotAllowedAttribute(string value)
    {
        _value = value;
    }

    public override bool IsValid(object value)
    {
        if (value == null)
            return true;

        return value.ToString() != _value;
    }
}
```

Usage:

```csharp
public class User
{
    [NotAllowed("Admin",
        ErrorMessage = "Admin is not allowed")]
    public string Role { get; set; }
}
```

**Interview Answer:**

Data Annotations are attributes used to define validation rules and metadata on model properties. Examples include Required, Range, StringLength, EmailAddress, and Compare.

---

## 19. What is IActionResult? <span class="study-question-id" data-study-id="mvc-023" aria-hidden="true"></span>

**IActionResult** is an interface in ASP.NET Core MVC that represents the result of an action method.

It allows a controller action to return different types of HTTP responses.

For example:
- View()
- Json()
- RedirectToAction()
- NotFound()
- Ok()
- BadRequest()
- Content()

### Example

```csharp
public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }

    public IActionResult GetUser()
    {
        return Ok("User Found");
    }

    public IActionResult NotFoundExample()
    {
        return NotFound();
    }

    public IActionResult RedirectExample()
    {
        return RedirectToAction("Index");
    }
}
```

### Common IActionResult Implementations

| Return Method | Purpose |
|---|---|
| View() | Returns an MVC view |
| Json() | Returns JSON data |
| Ok() | Returns HTTP 200 |
| Created() | Returns HTTP 201 |
| BadRequest() | Returns HTTP 400 |
| NotFound() | Returns HTTP 404 |
| Unauthorized() | Returns HTTP 401 |
| Forbid() | Returns HTTP 403 |
| RedirectToAction() | Redirects to another action |
| Content() | Returns plain text content |

### Interview Answer

IActionResult is an interface used as the return type of controller action methods. It allows an action to return different HTTP responses, such as ViewResult, JsonResult, OkResult, NotFoundResult, and RedirectToActionResult.

---

## 20. What is the difference between IActionResult and ActionResult? <span class="study-question-id" data-study-id="mvc-024" aria-hidden="true"></span>

Both are used as return types for ASP.NET Core MVC action methods, but they have different characteristics.

### IActionResult

IActionResult is an interface that represents an action result.

It allows an action method to return different types of responses.

Example:

```csharp
public IActionResult GetUser(int id)
{
    if (id <= 0)
    {
        return BadRequest("Invalid ID");
    }

    return Ok("User Found");
}
```

### ActionResult

ActionResult is a base class that implements IActionResult.

It represents an action result and provides a base class for concrete result types.

Example:

```csharp
public ActionResult GetUser()
{
    return View();
}
```

### ActionResult<T>

ASP.NET Core also provides `ActionResult<T>`, which is particularly useful for Web APIs.

It allows an action to return either a strongly typed value or an HTTP action result.

Example:

```csharp
[HttpGet("{id}")]
public ActionResult<User> GetUser(int id)
{
    if (id <= 0)
    {
        return BadRequest("Invalid ID");
    }

    var user = new User
    {
        Id = id,
        Name = "John"
    };

    return Ok(user);
}
```

### Comparison

| IActionResult | ActionResult |
|---|---|
| Interface | Abstract base class |
| Represents an action result | Implements IActionResult |
| Allows different result types | Provides a base for concrete result types |
| Commonly used for flexible action responses | Can be used as a controller action return type |
| Does not provide a strongly typed response body | ActionResult<T> supports strongly typed responses |

### When Should We Use Them? <span class="study-question-id" data-study-id="mvc-025" aria-hidden="true"></span>
- Use IActionResult when an action may return different types of responses.
- Use ActionResult for MVC actions returning action results.
- Use ActionResult<T> when building APIs that return a specific model along with possible HTTP error results.

**Interview Answer:**

IActionResult is an interface, whereas ActionResult is an abstract class that implements IActionResult. ActionResult<T> provides a strongly typed response option, which is especially useful when developing Web APIs.

---

## 21. What is the difference between ViewBag, ViewData, and TempData? <span class="study-question-id" data-study-id="mvc-026" aria-hidden="true"></span>

ViewBag, ViewData, and TempData are used to transfer data between different parts of an ASP.NET Core MVC application.

However, they differ in their implementation and lifetime.

### 1. ViewBag

ViewBag is a dynamic property that is used to transfer data from a controller to a view.

It is a wrapper around ViewData.

Example:

Controller:

```csharp
public IActionResult Index()
{
    ViewBag.Name = "John";

    return View();
}
```

View (Index.cshtml):

```html
<h2>Welcome @ViewBag.Name</h2>
```

Output:

```text
Welcome John
```

### 2. ViewData

ViewData is a dictionary object that stores data as key-value pairs.

It uses string keys and object values.

Example:

Controller:

```csharp
public IActionResult Index()
{
    ViewData["Name"] = "John";

    return View();
}
```

View:

```html
<h2>Welcome @ViewData["Name"]</h2>
```

### 3. TempData

TempData is used to transfer data between requests.

It is commonly used when redirecting from one action to another.

Example:

First Controller Action:

```csharp
public IActionResult Save()
{
    TempData["Message"] = "Data Saved Successfully";

    return RedirectToAction("Success");
}
```

Second Controller Action:

```csharp
public IActionResult Success()
{
    return View();
}
```

Success.cshtml:

```html
<h2>@TempData["Message"]</h2>
```

Output:

```text
Data Saved Successfully
```

### Comparison

| Feature | ViewBag | ViewData | TempData |
|---|---|---|---|
| Type | Dynamic property | Dictionary | Dictionary-like storage |
| Data transfer | Controller to view | Controller to view | Across requests |
| Data type | Dynamic | Object | Object |
| Access | ViewBag.Name | ViewData["Name"] | TempData["Name"] |
| Redirect support | No | No | Yes |
| Lifetime | Current request | Current request | Until read or expiration, subject to provider and retention behavior |

### Important Point

ViewBag and ViewData are available during the current request.

TempData can preserve data for the next request, making it useful for redirect scenarios.

TempData normally marks an item for deletion when it is read. Use `TempData.Peek()` to read without marking it for deletion, or `TempData.Keep()` to retain it.

### Example: TempData.Peek()

```csharp
public IActionResult Success()
{
    var message = TempData.Peek("Message");

    return Content(message?.ToString());
}
```

**Interview Answer:**

ViewBag and ViewData are used to pass data from a controller to a view during the current request. ViewBag uses dynamic properties, whereas ViewData uses key-value pairs. TempData is used to transfer data between requests, especially when redirecting from one action to another.

---

## 22. What is the difference between a View and a Partial View? <span class="study-question-id" data-study-id="mvc-027" aria-hidden="true"></span>

In ASP.NET Core MVC, both View and Partial View are used to display UI content, but they serve different purposes.

### 1. View

A **View** is a complete page that is generally returned by a controller action.

It usually contains the main content of a page and can use a shared layout.

Example:

HomeController.cs:

```csharp
public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }
}
```

Views/Home/Index.cshtml:

```html
@{
    ViewData["Title"] = "Home Page";
}

<h1>Welcome to Home Page</h1>

<p>This is the main page.</p>
```

### 2. Partial View

A **Partial View** is a reusable piece of UI that can be included inside another view.

It is useful when the same UI component needs to be displayed in multiple pages.

Examples:
- Header
- Footer
- Navigation menu
- User profile section
- Product list
- Address section

### Example

Create a partial view:

Views/Shared/_UserDetails.cshtml:

```html
<div>
    <h3>User Details</h3>
    <p>Name: John</p>
    <p>Age: 25</p>
</div>
```

Include it inside a main view:

Views/Home/Index.cshtml:

```html
<h1>Home Page</h1>

<partial name="_UserDetails" />
```

The partial view will be rendered inside the main view.

### Passing Model to Partial View

Partial view:

Views/Shared/_UserDetails.cshtml:

```html
@model User

<div>
    <h3>User Details</h3>

    <p>Name: @Model.Name</p>

    <p>Age: @Model.Age</p>
</div>
```

Main view:

```html
@model User

<h1>Home Page</h1>

<partial name="_UserDetails" model="Model" />
```

### View vs Partial View

| View | Partial View |
|---|---|
| Represents a complete page | Represents a reusable UI component |
| Usually returned from a controller action | Usually included inside another view |
| Can use a layout page | Does not independently use a layout page |
| Contains the main page content | Contains a smaller portion of UI |
| Can contain multiple partial views | Can be reused in multiple views |
| Commonly uses View() | Commonly uses the partial tag helper or PartialAsync() |

### Important Point: Partial View vs View Component

A Partial View is primarily used to reuse UI markup.

A View Component is more powerful because it supports its own C# logic and dependency injection.

Example of a View Component invocation:

```html
@await Component.InvokeAsync("ShoppingCart")
```

**Interview Answer:**

A View represents a complete page in an MVC application, whereas a Partial View represents a reusable section of UI that can be included inside multiple views. Partial Views help reduce code duplication and improve maintainability.

---

## 23. What is Razor Syntax? <span class="study-question-id" data-study-id="mvc-028" aria-hidden="true"></span>

**Razor Syntax** is a markup syntax used in ASP.NET Core MVC to combine HTML with C# code inside `.cshtml` files.

It allows developers to dynamically generate HTML using server-side C# code.

Razor uses the `@` symbol to switch between HTML and C#.

### Example 1: Displaying a Variable

```cshtml
@{
    string name = "John";
}

<h2>Welcome @name</h2>
```

Output:

```html
<h2>Welcome John</h2>
```

### Example 2: Using Conditions

```cshtml
@{
    int age = 25;
}

@if (age >= 18)
{
    <h2>Eligible to Vote</h2>
}
else
{
    <h2>Not Eligible</h2>
}
```

### Example 3: Using Loops

```cshtml
@{
    var names = new List<string>
    {
        "John",
        "David",
        "Smith"
    };
}

<ul>
    @foreach (var name in names)
    {
        <li>@name</li>
    }
</ul>
```

### Example 4: Strongly Typed Views

Controller:

```csharp
public IActionResult Index()
{
    var user = new User
    {
        Id = 1,
        Name = "John"
    };

    return View(user);
}
```

View (Index.cshtml):

```cshtml
@model User

<h2>User Details</h2>

<p>Id: @Model.Id</p>

<p>Name: @Model.Name</p>
```

### Common Razor Syntax

| Syntax | Purpose |
|---|---|
| `@` | Switches to C# |
| `@model` | Defines the model type |
| `@Model` | Accesses the model object |
| `@if` | Conditional statements |
| `@foreach` | Iteration |
| `@{ }` | C# code block |
| `@Html` | HTML helper methods |
| `@await` | Awaits asynchronous operations |

**Interview Answer:** Razor is a server-side markup syntax used in ASP.NET Core MVC to combine HTML and C# code in `.cshtml` files. It allows developers to generate dynamic HTML using variables, conditions, loops, and model data.

---

## 24. What is the difference between GET and POST? <span class="study-question-id" data-study-id="mvc-029" aria-hidden="true"></span>

GET and POST are HTTP methods used to communicate between a client and a server.

### 1. GET Method

GET is used to retrieve data from the server.

Example:

```csharp
[HttpGet]
public IActionResult GetUser(int id)
{
    return Ok($"User ID: {id}");
}
```

URL:

```text
/api/users/10
```

### 2. POST Method

POST is used to submit data to the server, commonly to create a new resource.

Example:

```csharp
[HttpPost]
public IActionResult CreateUser(User user)
{
    return Ok("User Created Successfully");
}
```

Request Body:

```json
{
    "name": "John",
    "email": "john@gmail.com"
}
```

### GET vs POST

| GET | POST |
|---|---|
| Used to retrieve data | Used to submit data |
| Parameters commonly appear in URL | Data commonly appears in request body |
| Usually safe and idempotent | Not necessarily safe or idempotent |
| Can be cached | Not normally cached by default |
| Can be bookmarked | Cannot normally be bookmarked with submitted body data |
| Has URL length limitations depending on client/server | Can submit larger request bodies, subject to server limits |
| Should not be used to modify server state | Commonly used to create or submit data |

### Important HTTP Concepts

**Safe:** A request is safe when it is not intended to modify server state.

**Idempotent:** A request is idempotent when repeating the same request has the same intended effect as making it once.

Examples:

- GET: Safe and idempotent.
- POST: Generally not safe and not idempotent.
- PUT: Idempotent.
- DELETE: Idempotent in HTTP semantics.

### Interview Answer

GET is used to retrieve data from the server, whereas POST is used to submit data to the server. GET parameters are commonly passed through the URL, while POST data is commonly sent through the request body.

---

## 25. What is Session Management? <span class="study-question-id" data-study-id="mvc-030" aria-hidden="true"></span>

**Session Management** is a mechanism used to maintain user-specific information across multiple HTTP requests.

HTTP is a stateless protocol. This means the server does not automatically remember previous requests from the same user.

Session management helps maintain information such as:

- User ID
- Shopping cart details
- Temporary user preferences
- Login-related application state

ASP.NET Core provides session management using session middleware and distributed cache.

### Step 1: Register Session Services

In Program.cs:

```csharp
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDistributedMemoryCache();

builder.Services.AddSession(options =>
{
    options.IdleTimeout = TimeSpan.FromMinutes(20);

    options.Cookie.HttpOnly = true;

    options.Cookie.IsEssential = true;
});

var app = builder.Build();
```

### Step 2: Configure Session Middleware

```csharp
app.UseRouting();

app.UseSession();

app.UseAuthorization();

app.MapDefaultControllerRoute();

app.Run();
```

Session middleware must be placed before endpoints that need to access session.

### Step 3: Store Data in Session

Controller:

```csharp
public class HomeController : Controller
{
    public IActionResult SetSession()
    {
        HttpContext.Session.SetString("Username", "John");

        HttpContext.Session.SetInt32("UserId", 101);

        return Content("Session Created");
    }

    public IActionResult GetSession()
    {
        string username =
            HttpContext.Session.GetString("Username");

        int? userId =
            HttpContext.Session.GetInt32("UserId");

        return Content($"Name: {username}, ID: {userId}");
    }
}
```

### Common Session Methods

| Method | Purpose |
|---|---|
| SetString() | Stores string data |
| GetString() | Retrieves string data |
| SetInt32() | Stores integer data |
| GetInt32() | Retrieves integer data |
| Remove() | Removes a session value |
| Clear() | Removes all session values |

### Advantages

1. Maintains user-specific information.
2. Useful for temporary application data.
3. Supports multiple HTTP requests.
4. Can use distributed caching for multi-server deployments.

### Important Point

Session is not a replacement for authentication.

For distributed applications, distributed session storage such as Redis can be used instead of in-memory distributed caching.

**Interview Answer:** Session Management is used to maintain user-specific information across multiple HTTP requests. ASP.NET Core provides session middleware and supports storing session data using distributed caching providers.

---

## 26. How do you implement Global Exception Handling? <span class="study-question-id" data-study-id="mvc-031" aria-hidden="true"></span>

**Global Exception Handling** is a mechanism used to catch and handle unhandled exceptions across the application from a centralized location.

Instead of writing try-catch blocks in every controller action, we can configure centralized exception handling.

ASP.NET Core provides several approaches:

1. UseExceptionHandler() middleware.
2. Custom exception-handling middleware.
3. IExceptionHandler in modern ASP.NET Core versions.

### Approach 1: Using UseExceptionHandler()

Program.cs:

```csharp
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllersWithViews();

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");

    app.UseHsts();
}

app.UseHttpsRedirection();

app.UseRouting();

app.UseAuthorization();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();
```

Create an Error action:

```csharp
public class HomeController : Controller
{
    public IActionResult Error()
    {
        return View();
    }
}
```

### Approach 2: Custom Exception Middleware

Create a middleware class:

```csharp
public class ExceptionMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<ExceptionMiddleware> _logger;

    public ExceptionMiddleware(
        RequestDelegate next,
        ILogger<ExceptionMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "An unexpected error occurred");

            context.Response.Clear();

            context.Response.StatusCode =
                StatusCodes.Status500InternalServerError;

            context.Response.ContentType = "application/json";

            await context.Response.WriteAsJsonAsync(new
            {
                status = 500,
                message = "Internal Server Error"
            });
        }
    }
}
```

Register in Program.cs:

```csharp
app.UseMiddleware<ExceptionMiddleware>();
```

Register this middleware early in the pipeline so that it can catch exceptions from subsequent middleware and endpoints.

### Approach 3: Using IExceptionHandler

Modern ASP.NET Core versions support `IExceptionHandler` for centralized exception handling.

Example:

```csharp
using Microsoft.AspNetCore.Diagnostics;

public class GlobalExceptionHandler : IExceptionHandler
{
    private readonly ILogger<GlobalExceptionHandler> _logger;

    public GlobalExceptionHandler(
        ILogger<GlobalExceptionHandler> logger)
    {
        _logger = logger;
    }

    public async ValueTask<bool> TryHandleAsync(
        HttpContext httpContext,
        Exception exception,
        CancellationToken cancellationToken)
    {
        _logger.LogError(exception, "Unhandled exception");

        httpContext.Response.StatusCode =
            StatusCodes.Status500InternalServerError;

        await httpContext.Response.WriteAsJsonAsync(
            new
            {
                message = "Something went wrong"
            },
            cancellationToken);

        return true;
    }
}
```

Register it:

```csharp
builder.Services.AddExceptionHandler<GlobalExceptionHandler>();

builder.Services.AddProblemDetails();
```

Configure middleware:

```csharp
app.UseExceptionHandler();
```

### Advantages

- Centralized exception handling.
- Avoids repetitive try-catch blocks.
- Makes error logging easier.
- Provides consistent error responses.
- Prevents exposing internal exception details to users.

**Interview Answer:** Global Exception Handling is used to handle unhandled exceptions centrally across the application. We can implement it using UseExceptionHandler(), custom middleware, or IExceptionHandler in modern ASP.NET Core.

---

## 27. What is the difference between app.Use(), app.Run(), and app.Map()? <span class="study-question-id" data-study-id="mvc-032" aria-hidden="true"></span>

These are methods used to configure the ASP.NET Core middleware pipeline.

### 1. app.Use()

Use() adds middleware to the request pipeline.

It can call the next middleware using `await next()`.

Example:

```csharp
app.Use(async (context, next) =>
{
    Console.WriteLine("Before Middleware");

    await next();

    Console.WriteLine("After Middleware");
});
```

### 2. app.Run()

Run() adds terminal middleware.

It does not call the next middleware.

Example:

```csharp
app.Run(async context =>
{
    await context.Response.WriteAsync("Hello World");
});
```

Once Run() executes, subsequent middleware will not execute for that request.

### 3. app.Map()

Map() branches the middleware pipeline based on a matching request path.

Example:

```csharp
app.Map("/admin", adminApp =>
{
    adminApp.Run(async context =>
    {
        await context.Response.WriteAsync("Admin Page");
    });
});
```

When the user accesses:

```text
/admin
```

The admin branch executes.

### Comparison

| app.Use() | app.Run() | app.Map() |
|---|---|---|
| Adds middleware | Adds terminal middleware | Creates a pipeline branch |
| Can call next middleware | Does not call next middleware | Executes a matching branch |
| Continues pipeline if next is called | Stops pipeline | Branches based on path |
| Used for logging, authentication, etc. | Used to terminate processing | Used for separate path-based pipelines |

### Important Note

There are two commonly confused methods:

- `app.Run()` registers terminal middleware.
- `app.Run()` also exists as a method on WebApplication to start the application.

They serve different purposes depending on the overload being used.

**Interview Answer:** Use() adds middleware that can call the next component, Run() adds terminal middleware that stops the pipeline, and Map() creates a separate middleware branch for a matching request path.

---

## 28. What is CORS? How do you configure CORS? <span class="study-question-id" data-study-id="mvc-033" aria-hidden="true"></span>

**CORS (Cross-Origin Resource Sharing)** is a browser security mechanism that controls whether a web application from one origin can access resources from another origin.

An origin consists of:

- Scheme (HTTP or HTTPS)
- Hostname
- Port

For example:

```text
Frontend: https://localhost:3000

Backend: https://localhost:7000
```

These are different origins because their ports are different.

If the frontend calls the backend, the browser may block the response unless the backend allows the cross-origin request through CORS.

### Why Do We Need CORS? <span class="study-question-id" data-study-id="mvc-034" aria-hidden="true"></span>
CORS is commonly required when:

- React frontend communicates with ASP.NET Core API.
- Angular frontend communicates with ASP.NET Core API.
- Different domains communicate with each other.
- Frontend and backend are hosted separately.

### How to Configure CORS? <span class="study-question-id" data-study-id="mvc-035" aria-hidden="true"></span>
Step 1: Register CORS in Program.cs.

```csharp
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("https://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
```

Step 2: Add CORS middleware.

```csharp
var app = builder.Build();

app.UseRouting();

app.UseCors("AllowFrontend");

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();
```

### Common CORS Methods

| Method | Purpose |
|---|---|
| WithOrigins() | Allows specific origins |
| AllowAnyOrigin() | Allows requests from any origin |
| AllowAnyHeader() | Allows any request header |
| AllowAnyMethod() | Allows any HTTP method |
| AllowCredentials() | Allows credentials such as cookies |
| WithMethods() | Allows specific HTTP methods |
| WithHeaders() | Allows specific request headers |

### Allow Multiple Origins

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins(
            "https://localhost:3000",
            "https://example.com"
        )
        .AllowAnyHeader()
        .AllowAnyMethod();
    });
});
```

### Important Security Point

Avoid using AllowAnyOrigin() together with AllowCredentials().

When credentials are required, configure explicit trusted origins.

Also, CORS is enforced by browsers. It is not an authentication or authorization mechanism.

**Interview Answer:** CORS stands for Cross-Origin Resource Sharing. It allows a backend API to specify which external origins can access its resources. In ASP.NET Core, we configure CORS using AddCors() and UseCors().

---

## 29. What is appsettings.json? <span class="study-question-id" data-study-id="mvc-036" aria-hidden="true"></span>

**appsettings.json** is a configuration file used in ASP.NET Core to store application settings.

It is commonly used to store:

- Database connection strings.
- Logging configuration.
- API settings.
- Application-specific configuration.
- Feature settings.

### Example

appsettings.json:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=.;Database=MyDB;Trusted_Connection=True;TrustServerCertificate=True"
  },
  "AppSettings": {
    "ApplicationName": "My ASP.NET Core Application",
    "Version": "1.0"
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*"
}
```

### How to Read Configuration? <span class="study-question-id" data-study-id="mvc-037" aria-hidden="true"></span>
Using IConfiguration:

```csharp
public class HomeController : Controller
{
    private readonly IConfiguration _configuration;

    public HomeController(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public IActionResult Index()
    {
        string appName =
            _configuration["AppSettings:ApplicationName"];

        return Content(appName);
    }
}
```

### Reading Connection Strings

```csharp
string connectionString =
    builder.Configuration.GetConnectionString("DefaultConnection");
```

### Using Configuration in Program.cs

```csharp
var builder = WebApplication.CreateBuilder(args);

var connectionString =
    builder.Configuration.GetConnectionString("DefaultConnection");
```

### Important Points

- Configuration is stored in JSON format.
- ASP.NET Core automatically loads appsettings.json.
- Configuration values can be accessed using IConfiguration.
- Environment-specific JSON files can override default settings.
- Environment variables and other configuration providers can also override values.

**Interview Answer:** appsettings.json is a configuration file in ASP.NET Core used to store application settings such as connection strings, logging settings, and custom application configurations. We can access these values using IConfiguration.

---

## 30. How do you manage environment-specific configurations? <span class="study-question-id" data-study-id="mvc-038" aria-hidden="true"></span>

ASP.NET Core supports different configurations for different environments, such as:

1. Development
2. Staging
3. Production

This allows us to maintain separate settings for each environment.

### Common Configuration Files

```text
appsettings.json

appsettings.Development.json

appsettings.Staging.json

appsettings.Production.json
```

### Example: appsettings.json

```json
{
  "AppSettings": {
    "EnvironmentName": "Default"
  }
}
```

### Example: appsettings.Development.json

```json
{
  "AppSettings": {
    "EnvironmentName": "Development"
  }
}
```

### Example: appsettings.Production.json

```json
{
  "AppSettings": {
    "EnvironmentName": "Production"
  }
}
```

### How Does It Work? <span class="study-question-id" data-study-id="mvc-039" aria-hidden="true"></span>
ASP.NET Core reads the environment name from the `ASPNETCORE_ENVIRONMENT` environment variable.

For example:

```text
ASPNETCORE_ENVIRONMENT=Development
```

When the application runs in Development mode, ASP.NET Core loads:

- appsettings.json
- appsettings.Development.json

Environment-specific settings override matching settings in appsettings.json.

### Reading Environment Name

Program.cs:

```csharp
var builder = WebApplication.CreateBuilder(args);

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    Console.WriteLine("Development Environment");
}
else if (app.Environment.IsProduction())
{
    Console.WriteLine("Production Environment");
}
else if (app.Environment.IsStaging())
{
    Console.WriteLine("Staging Environment");
}

app.Run();
```

### Using Environment Variables

We can also configure settings through environment variables.

Example:

```text
ConnectionStrings__DefaultConnection=YourConnectionString
```

The double underscore `__` represents a configuration hierarchy separator.

### Important Security Point

Do not store production passwords, API secrets, or sensitive credentials directly in source-controlled appsettings.json files.

Use Secret Manager during local development and secure environment variables or a secret-management service in production.

**Interview Answer:** ASP.NET Core supports environment-specific configuration using appsettings.Development.json, appsettings.Staging.json, and appsettings.Production.json. The application identifies the current environment using ASPNETCORE_ENVIRONMENT and loads the corresponding configuration.

---

## 31. How do you implement Logging in ASP.NET Core? <span class="study-question-id" data-study-id="mvc-040" aria-hidden="true"></span>

**Logging** is the process of recording application events, errors, warnings, and information for monitoring and debugging.

ASP.NET Core provides built-in logging through ILogger.

### Common Log Levels

| Log Level | Purpose |
|---|---|
| Trace | Very detailed diagnostic information |
| Debug | Debugging information |
| Information | General application information |
| Warning | Unexpected situations |
| Error | Application errors |
| Critical | Serious failures |
| None | Disables logging |

### Step 1: Inject ILogger

```csharp
public class HomeController : Controller
{
    private readonly ILogger<HomeController> _logger;

    public HomeController(
        ILogger<HomeController> logger)
    {
        _logger = logger;
    }

    public IActionResult Index()
    {
        _logger.LogInformation("Index action called");

        _logger.LogWarning("This is a warning");

        _logger.LogError("This is an error");

        return View();
    }
}
```

### Step 2: Configure Logging in appsettings.json

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  }
}
```

### Logging an Exception

```csharp
try
{
    int a = 10;
    int b = 0;

    int result = a / b;
}
catch (Exception ex)
{
    _logger.LogError(ex, "An error occurred");
}
```

### Logging with Parameters

```csharp
_logger.LogInformation(
    "User {UserId} logged in successfully",
    101);
```

Structured logging allows log values to be stored and queried separately.

### Where Can Logs Be Stored? <span class="study-question-id" data-study-id="mvc-041" aria-hidden="true"></span>
Logs can be sent to:

- Console
- Debug output
- Files
- Database
- Cloud monitoring platforms
- Centralized logging systems

Additional logging providers can be configured depending on application requirements.

**Interview Answer:** ASP.NET Core provides built-in logging through ILogger and ILogger<T>. We can log different levels of information, such as Information, Warning, Error, and Critical, and configure logging providers to store logs in files, databases, or monitoring systems.

---

## 32. What is Serilog? <span class="study-question-id" data-study-id="mvc-042" aria-hidden="true"></span>

**Serilog** is a third-party logging library used in .NET applications for structured logging.

It provides more advanced logging capabilities than basic console logging.

Serilog supports writing logs to different destinations called Sinks.

### Features of Serilog

1. Structured logging.
2. File-based logging.
3. Console logging.
4. Database logging.
5. Cloud logging integrations.
6. Log filtering.
7. Log rotation and retention through appropriate sinks.

### Step 1: Install NuGet Packages

Install the following packages:

```powershell
Install-Package Serilog.AspNetCore

Install-Package Serilog.Sinks.Console

Install-Package Serilog.Sinks.File
```

### Step 2: Configure Serilog in Program.cs

```csharp
using Serilog;

var builder = WebApplication.CreateBuilder(args);

Log.Logger = new LoggerConfiguration()
    .MinimumLevel.Information()
    .WriteTo.Console()
    .WriteTo.File(
        "Logs/log-.txt",
        rollingInterval: RollingInterval.Day)
    .CreateLogger();

builder.Host.UseSerilog();

builder.Services.AddControllersWithViews();

var app = builder.Build();

app.UseSerilogRequestLogging();

app.MapDefaultControllerRoute();

app.Run();
```

### Step 3: Use ILogger

```csharp
public class HomeController : Controller
{
    private readonly ILogger<HomeController> _logger;

    public HomeController(ILogger<HomeController> logger)
    {
        _logger = logger;
    }

    public IActionResult Index()
    {
        _logger.LogInformation(
            "Home page accessed by user {UserId}",
            101);

        return View();
    }
}
```

### Example Log Output

```text
[INF] Home page accessed by user 101
```

### ILogger vs Serilog

| ILogger | Serilog |
|---|---|
| Built-in .NET logging abstraction | Third-party logging library |
| Provides a common logging interface | Provides logging implementation and sinks |
| Supports multiple providers | Supports structured logging and many sinks |
| Used for application logging | Used for advanced logging requirements |
| Does not itself define a specific storage destination | Can write logs to files, console, databases, etc. |

### Important Point

We can use ILogger in our controllers and services while Serilog works as the underlying logging provider.

This means we can change the logging implementation without changing the logging code throughout the application.

**Interview Answer:** Serilog is a popular third-party logging library for .NET applications. It supports structured logging and allows logs to be written to different destinations such as console, files, databases, and cloud services.

---

## 33. How do you secure an ASP.NET Core application? <span class="study-question-id" data-study-id="mvc-043" aria-hidden="true"></span>

Application security means protecting an application from unauthorized access, attacks, data leakage, and malicious requests.

ASP.NET Core provides several built-in security features.

### Important Security Practices

### 1. Use HTTPS

HTTPS encrypts communication between the client and server.

```csharp
app.UseHttpsRedirection();
```

### 2. Implement Authentication

Authentication verifies the identity of the user.

ASP.NET Core supports:

- Cookie Authentication
- JWT Bearer Authentication
- OpenID Connect
- Identity

### 3. Implement Authorization

Authorization checks whether the authenticated user has permission to access a resource.

Example:

```csharp
[Authorize]
public IActionResult Dashboard()
{
    return View();
}
```

### 4. Use Role-Based Authorization

```csharp
[Authorize(Roles = "Admin")]
public IActionResult AdminDashboard()
{
    return View();
}
```

Only users with the Admin role can access this action.

### 5. Protect Against CSRF Attacks

Use anti-forgery tokens for cookie-authenticated MVC form submissions.

```cshtml
<form asp-action="Create" method="post">

    @Html.AntiForgeryToken()

    <input name="Name" />

    <button type="submit">Submit</button>

</form>
```

### 6. Validate User Input

Use Data Annotations and server-side validation.

```csharp
public class User
{
    [Required]
    [StringLength(50)]
    public string Name { get; set; }

    [EmailAddress]
    public string Email { get; set; }
}
```

### 7. Prevent SQL Injection

Use parameterized queries or Entity Framework Core instead of concatenating user input into SQL statements.

Example:

```csharp
var user = await context.Users
    .FirstOrDefaultAsync(x => x.Id == userId);
```

### 8. Store Passwords Securely

Never store plain-text passwords.

Use ASP.NET Core Identity or a suitable password-hashing implementation.

### 9. Protect Sensitive Information

- Do not hardcode passwords.
- Use secure configuration providers.
- Protect API keys.
- Avoid exposing exception details in production.

### 10. Configure CORS Properly

Allow only trusted frontend origins.

### 11. Use Secure Cookies

For authentication cookies, configure suitable security options such as:

- HttpOnly
- Secure
- SameSite

### 12. Keep Dependencies Updated

Regularly update .NET packages and address known security vulnerabilities.

**Interview Answer:** We can secure an ASP.NET Core application using HTTPS, authentication, authorization, input validation, anti-forgery tokens, parameterized SQL queries, secure password hashing, proper CORS configuration, and secure cookie settings.

---

## 34. What is an Anti-Forgery Token? <span class="study-question-id" data-study-id="mvc-044" aria-hidden="true"></span>

An **Anti-Forgery Token** is a security mechanism used to protect web applications against Cross-Site Request Forgery (CSRF) attacks.

CSRF is an attack in which a malicious website tricks an authenticated user's browser into sending an unwanted request to another website where the user is already logged in.

### How Does an Anti-Forgery Token Work? <span class="study-question-id" data-study-id="mvc-045" aria-hidden="true"></span>
1. The server generates an anti-forgery token.
2. The token is included in the HTML form.
3. The browser submits the form along with the token.
4. The server validates the submitted token.
5. If the token is invalid or missing, the request is rejected.

ASP.NET Core commonly uses a pair of tokens:

- A cookie token.
- A request token, usually submitted as a hidden form field or request header.

### Example

Controller:

```csharp
public class AccountController : Controller
{
    [HttpGet]
    public IActionResult Create()
    {
        return View();
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Create(User user)
    {
        if (!ModelState.IsValid)
        {
            return View(user);
        }

        return RedirectToAction("Index", "Home");
    }
}
```

View (Create.cshtml):

```cshtml
@model User

<form asp-action="Create" method="post">

    @Html.AntiForgeryToken()

    <input asp-for="Name" />

    <span asp-validation-for="Name"></span>

    <button type="submit">Create</button>

</form>
```

The Form Tag Helper normally generates the anti-forgery token automatically for eligible POST forms when antiforgery is enabled. The explicit helper shown above is an alternative.

### Important Attributes and Methods

| Attribute / Method | Purpose |
|---|---|
| [ValidateAntiForgeryToken] | Validates the anti-forgery token |
| @Html.AntiForgeryToken() | Generates a hidden token field |
| [AutoValidateAntiforgeryToken] | Automatically validates eligible unsafe MVC requests |
| AddAntiforgery() | Configures anti-forgery services |

### Important Point

Anti-forgery tokens are particularly important when using cookie-based authentication because browsers automatically send authentication cookies with requests.

They are not a replacement for authentication or authorization.

**Interview Answer:** An anti-forgery token protects ASP.NET Core applications against CSRF attacks. The server generates a token, the client submits it with the request, and the server validates it before processing the request.

---

## 35. What is the difference between Authentication and Authorization? <span class="study-question-id" data-study-id="mvc-046" aria-hidden="true"></span>

Authentication and Authorization are two important security concepts in ASP.NET Core.

### 1. Authentication

**Authentication** is the process of verifying the identity of a user.

It answers the question:

**Who are you?**

Examples:

- Username and password login.
- JWT token validation.
- Cookie authentication.
- Microsoft or Google login.

Example:

```csharp
[Authorize]
public IActionResult Profile()
{
    return View();
}
```

Here, the user must be authenticated to access the action.

### 2. Authorization

**Authorization** is the process of determining whether an authenticated user has permission to access a particular resource.

It answers the question:

**What are you allowed to access?**

Example:

```csharp
[Authorize(Roles = "Admin")]
public IActionResult AdminDashboard()
{
    return View();
}
```

Only users with the Admin role can access this action.

### Authentication vs Authorization

| Authentication | Authorization |
|---|---|
| Verifies user identity | Checks user permissions |
| Answers: Who are you? | Answers: What can you access? |
| Happens before authorization decisions | Usually follows authentication |
| Uses credentials or tokens | Uses roles, claims, and policies |
| Example: Login | Example: Admin-only page |
| Failure generally results in 401 | Failure for an authenticated user generally results in 403 |

### HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | OK |
| 401 | Unauthorized: Authentication is missing or invalid |
| 403 | Forbidden: User is authenticated but lacks permission |

### Practical Example

```csharp
[Authorize]
public IActionResult UserDashboard()
{
    return View();
}

[Authorize(Roles = "Admin")]
public IActionResult AdminDashboard()
{
    return View();
}

[AllowAnonymous]
public IActionResult Login()
{
    return View();
}
```

Explanation:

- UserDashboard: Requires authentication.
- AdminDashboard: Requires authentication and Admin role.
- Login: Accessible without authentication.

### Authentication and Authorization Middleware

In Program.cs:

```csharp
app.UseRouting();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();
```

Authentication middleware must generally execute before authorization middleware.

**Interview Answer:** Authentication verifies the identity of a user, whereas Authorization determines whether that user has permission to access a particular resource. Authentication answers "Who are you?" and Authorization answers "What are you allowed to access?"

---




