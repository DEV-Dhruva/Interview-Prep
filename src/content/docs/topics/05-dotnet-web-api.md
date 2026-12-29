---
title: 'Web API and REST API'
---

## 1. What is a Web API? <span class="study-question-id" data-study-id="api-001" aria-hidden="true"></span>

A **Web API (Application Programming Interface)** allows two different applications to communicate with each other over a network, usually using HTTP or HTTPS.

For example:
- A Angular application communicates with an ASP.NET Core Web API.
- A mobile application gets data from a Web API.
- One backend service communicates with another backend service.

### Example

Request:
```http
GET /api/products
```

Response:
```json
[
  {
    "id": 1,
    "name": "Laptop",
    "price": 55000
  }
]
```

### C# Example â€“ ASP.NET Core

```csharp
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/api/products", () =>
{
    return Results.Ok(new[]
    {
        new Product(1, "Laptop", 55000),
        new Product(2, "Mouse", 750)
    });
});

app.Run();

record Product(int Id, string Name, decimal Price);
```

**Interview Answer:** A Web API is an interface that allows different applications to communicate and exchange data over HTTP/HTTPS.

---

## 2. What is REST architecture? <span class="study-question-id" data-study-id="api-002" aria-hidden="true"></span>

**REST (Representational State Transfer)** is an architectural style used to design network-based applications and APIs.

REST APIs work with resources. A resource can be a:
- Product
- Customer
- Employee
- Order

Each resource is identified by a URL.

Example:

```http
GET    /api/products
GET    /api/products/10
POST   /api/products
PUT    /api/products/10
DELETE /api/products/10
```

REST commonly uses JSON to exchange information between client and server.

**Interview Answer:** REST is an architectural style that uses resources, standard HTTP methods, and representations such as JSON to enable communication between client and server.

---

## 3. What are the principles of REST? <span class="study-question-id" data-study-id="api-003" aria-hidden="true"></span>

REST has six architectural constraints.

### 1. Client-Server

Client and server are separate.

- Client handles the user interface.
- Server handles business logic and database operations.

### 2. Stateless

Every request must contain all the information required to process it.

The server should not depend on previous client requests or session context.

For example, authentication tokens are generally sent with every API request.

### 3. Cacheable

API responses can be cached to improve performance.

Example:

```http
Cache-Control: public, max-age=60
```

### 4. Uniform Interface

REST APIs use a consistent way to access resources.

Example:

```http
GET /api/products/10
```

### 5. Layered System

The client does not need to know whether it communicates directly with the application server or through a proxy, gateway, or load balancer.

### 6. Code on Demand

The server can optionally send executable code to the client, such as JavaScript.

**Interview Answer:** The six REST principles are Client-Server, Stateless, Cacheable, Uniform Interface, Layered System, and Code on Demand.

---

## 4. What is the difference between REST and SOAP? <span class="study-question-id" data-study-id="api-004" aria-hidden="true"></span>

REST and SOAP are approaches used for communication between applications.

REST is an architectural style, whereas SOAP is a messaging protocol.

| Feature | REST | SOAP |
|---|---|---|
| Type | Architectural style | Protocol |
| Data format | JSON, XML, etc. | XML |
| Performance | Generally lightweight | Generally more verbose |
| Transport | Commonly HTTP | HTTP and other transports |
| Security | Commonly HTTPS and token-based security | Can use WS-Security |
| Complexity | Simple | More complex |
| Contract | Commonly OpenAPI | Commonly WSDL |
| Usage | Web and mobile APIs | Enterprise integrations |

### REST Example

Request:

```http
GET /api/products/10
Accept: application/json
```

Response:

```json
{
  "id": 10,
  "name": "Laptop"
}
```

### SOAP Example

```xml
<soap:Envelope>
    <soap:Body>
        <GetProduct>
            <ProductId>10</ProductId>
        </GetProduct>
    </soap:Body>
</soap:Envelope>
```

**Interview Answer:** REST is lightweight and commonly uses JSON, while SOAP is a protocol that uses structured XML messages and formal messaging standards.

---

## 5. What are HTTP methods? <span class="study-question-id" data-study-id="api-005" aria-hidden="true"></span>

HTTP methods define what operation a client wants to perform on a server resource.

Common HTTP methods:

| Method | Purpose |
|---|---|
| GET | Retrieve data |
| POST | Create data or submit information |
| PUT | Replace existing data |
| PATCH | Partially update data |
| DELETE | Delete data |

Example:

```http
GET /api/employees
POST /api/employees
PUT /api/employees/10
PATCH /api/employees/10
DELETE /api/employees/10
```

---

## 6. Explain GET, POST, PUT, PATCH, and DELETE. <span class="study-question-id" data-study-id="api-006" aria-hidden="true"></span>

### GET

GET is used to retrieve data from the server.

Example:

```http
GET /api/products/10
```

C#:

```csharp
app.MapGet("/api/products/{id:int}", (int id) =>
{
    var product = products.FirstOrDefault(p => p.Id == id);

    return product is null
        ? Results.NotFound()
        : Results.Ok(product);
});
```

### POST

POST is used to create a new resource or submit data for processing.

Example:

```http
POST /api/products
```

Request body:

```json
{
  "name": "Keyboard",
  "price": 1200
}
```

C#:

```csharp
app.MapPost("/api/products", (CreateProductRequest request) =>
{
    var product = new Product(3, request.Name, request.Price);

    return Results.Created(
        $"/api/products/{product.Id}",
        product);
});

record CreateProductRequest(string Name, decimal Price);
```

### PUT

PUT is used to replace a resource representation.

Example:

```http
PUT /api/products/10
```

Request body:

```json
{
  "name": "Updated Laptop",
  "price": 60000
}
```

C#:

```csharp
app.MapPut("/api/products/{id:int}", (int id, UpdateProductRequest request) =>
{
    var updatedProduct = new Product(
        id,
        request.Name,
        request.Price);

    return Results.Ok(updatedProduct);
});

record UpdateProductRequest(string Name, decimal Price);
```

This is a simplified example. In a real application, retrieve the existing record, check whether it exists, validate the input, and save the changes.

### PATCH

PATCH is used to update only selected properties of a resource.

Example:

```http
PATCH /api/products/10
```

Request body:

```json
{
  "price": 62000
}
```

C#:

```csharp
public class PatchProductRequest
{
    public decimal? Price { get; set; }
}

app.MapPatch("/api/products/{id:int}",
    (int id, PatchProductRequest request) =>
{
    // Load the product from the database.
    // Update only the supplied price.
    // Save changes.

    return Results.NoContent();
});
```

### DELETE

DELETE is used to delete an existing resource.

Example:

```http
DELETE /api/products/10
```

C#:

```csharp
app.MapDelete("/api/products/{id:int}", (int id) =>
{
    // Delete product from database.

    return Results.NoContent();
});
```

---

## 7. What is the difference between PUT and PATCH? <span class="study-question-id" data-study-id="api-007" aria-hidden="true"></span>

| PUT | PATCH |
|---|---|
| Replaces the resource representation | Partially updates a resource |
| Usually sends complete data | Sends only changed fields |
| Defined as idempotent | Not necessarily idempotent |
| Used for full updates | Used for partial updates |

### Example

Existing product:

```json
{
  "id": 10,
  "name": "Laptop",
  "price": 55000,
  "category": "Electronics"
}
```

PUT request:

```json
{
  "name": "Gaming Laptop",
  "price": 75000,
  "category": "Electronics"
}
```

PATCH request:

```json
{
  "price": 75000
}
```

**Interview Answer:** PUT replaces the resource, whereas PATCH updates only specific properties of the resource.

---

## 8. What are HTTP status codes? <span class="study-question-id" data-study-id="api-008" aria-hidden="true"></span>

HTTP status codes are three-digit numbers returned by the server to indicate the result of an HTTP request.

There are five categories:

| Status Range | Category | Meaning |
|---|---|---|
| 1xx | Informational | Request received |
| 2xx | Success | Request successful |
| 3xx | Redirection | Further action required |
| 4xx | Client Error | Client request problem |
| 5xx | Server Error | Server-side problem |

---

## 9. Explain status codes 200, 201, 204, 400, 401, 403, 404, 409, 415, 429, and 500. <span class="study-question-id" data-study-id="api-009" aria-hidden="true"></span>

| Code | Name | Meaning |
|---|---|---|
| 200 | OK | Request successful |
| 201 | Created | New resource created |
| 204 | No Content | Successful request with no response body |
| 400 | Bad Request | Invalid request |
| 401 | Unauthorized | Missing or invalid authentication |
| 403 | Forbidden | User is not allowed to access the resource |
| 404 | Not Found | Resource does not exist |
| 409 | Conflict | Conflict with current resource state |
| 415 | Unsupported Media Type | Unsupported request content type |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Unexpected server error |

### C# Examples

```csharp
// 200 OK
return Results.Ok(product);

// 201 Created
return Results.Created("/api/products/10", product);

// 204 No Content
return Results.NoContent();

// 400 Bad Request
return Results.BadRequest("Invalid request");

// 401 Unauthorized
return Results.Unauthorized();

// 403 Forbidden
return Results.Forbid();

// 404 Not Found
return Results.NotFound();

// 409 Conflict
return Results.Conflict("Duplicate product");

// 415 Unsupported Media Type
return Results.StatusCode(415);

// 429 Too Many Requests
return Results.StatusCode(429);

// 500 Internal Server Error
return Results.StatusCode(500);
```

---

## 10. What is the difference between 401 and 403? <span class="study-question-id" data-study-id="api-010" aria-hidden="true"></span>

### 401 Unauthorized

The client is not properly authenticated.

Examples:
- Missing authentication token.
- Invalid token.
- Expired token.

### 403 Forbidden

The client is authenticated but does not have permission to access the resource.

Example:

A normal user tries to access an admin-only API.

**Easy way to remember:**

- 401 = Who are you?
- 403 = You are not allowed to access this resource.

---

## 11. What is the difference between 200 and 201? <span class="study-question-id" data-study-id="api-011" aria-hidden="true"></span>

### 200 OK

Indicates that the request was successful.

Example:

```http
GET /api/products/10
```

Response:

```http
200 OK
```

### 201 Created

Indicates that a new resource was successfully created.

Example:

```http
POST /api/products
```

Response:

```http
201 Created
Location: /api/products/10
```

**Interview Answer:** 200 indicates successful processing, whereas 201 indicates successful creation of a new resource.

---

## 12. What is content negotiation? <span class="study-question-id" data-study-id="api-012" aria-hidden="true"></span>

Content negotiation is an HTTP mechanism that allows the client and server to agree on the response data format.

For example, the client can request JSON or XML.

### Accept Header

The Accept header specifies the response format the client supports.

Example:

```http
GET /api/products
Accept: application/json
```

The server responds:

```http
Content-Type: application/json
```

### Common content types

| Content-Type | Format |
|---|---|
| application/json | JSON |
| application/xml | XML |
| text/plain | Plain text |
| text/html | HTML |

### Difference between Accept and Content-Type

**Accept:** What response format does the client want?

**Content-Type:** What format is being sent in the request or response body?

### C# Example

In ASP.NET Core, XML format support can be configured using:

```csharp
builder.Services
    .AddControllers()
    .AddXmlSerializerFormatters();
```

Controller:

```csharp
[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    [HttpGet("{id:int}")]
    public IActionResult Get(int id)
    {
        var product = new ProductDto(
            id,
            "Laptop",
            55000);

        return Ok(product);
    }
}

public record ProductDto(
    int Id,
    string Name,
    decimal Price);
```

ASP.NET Core can select a supported output formatter based on the Accept header and configured formatters.

---

## 13. What is serialization and deserialization? <span class="study-question-id" data-study-id="api-013" aria-hidden="true"></span>

### Serialization

Serialization is the process of converting a C# object into a format such as JSON or XML so that it can be stored or transferred.

Example:

C# object:

```csharp
var product = new Product(10, "Laptop", 55000);
```

Serialized JSON:

```json
{
  "id": 10,
  "name": "Laptop",
  "price": 55000
}
```

### Deserialization

Deserialization is the reverse process. It converts JSON or XML data back into a C# object.

### C# Example Using System.Text.Json

```csharp
using System.Text.Json;

public record Product(
    int Id,
    string Name,
    decimal Price);

var product = new Product(10, "Laptop", 55000);

// Serialization
string json = JsonSerializer.Serialize(product);

Console.WriteLine(json);

// Deserialization
Product? deserializedProduct =
    JsonSerializer.Deserialize<Product>(json);

Console.WriteLine(deserializedProduct?.Name);
```

### How ASP.NET Core uses serialization

1. Client sends a JSON request.
2. ASP.NET Core deserializes JSON into a C# DTO.
3. Controller or endpoint processes the request.
4. API returns a C# object.
5. ASP.NET Core serializes the object into JSON.

**Interview Answer:** Serialization converts a C# object into JSON or XML, while deserialization converts JSON or XML back into a C# object.

---

## 14. What is JSON? <span class="study-question-id" data-study-id="api-014" aria-hidden="true"></span>

**JSON (JavaScript Object Notation)** is a lightweight data-interchange format used to exchange data between applications.

It is commonly used in REST APIs because it is easy to read, write, and process.

JSON supports the following data types:

- String
- Number
- Boolean
- Array
- Object
- Null

### Example JSON

```json
{
  "id": 1,
  "name": "John",
  "salary": 50000,
  "isActive": true,
  "skills": ["C#", "SQL", "ASP.NET Core"],
  "address": {
    "city": "Mumbai",
    "country": "India"
  }
}
```

### C# Example

We can use `System.Text.Json` to convert C# objects into JSON.

```csharp
using System.Text.Json;

public class Employee
{
    public int Id { get; set; }
    public string Name { get; set; }
    public decimal Salary { get; set; }
}

var employee = new Employee
{
    Id = 1,
    Name = "John",
    Salary = 50000
};

// Convert C# object to JSON
string json = JsonSerializer.Serialize(employee);

Console.WriteLine(json);

// Convert JSON to C# object
Employee? result =
    JsonSerializer.Deserialize<Employee>(json);
```

**Interview Answer:** JSON is a lightweight data-interchange format commonly used by REST APIs to exchange data between client and server.

---

## 15. What is a DTO? <span class="study-question-id" data-study-id="api-015" aria-hidden="true"></span>

DTO stands for **Data Transfer Object**.

A DTO is an object used to transfer data between different layers or applications.

It defines which data should be sent or received by an API.

### Example

Suppose we have an Employee entity:

```csharp
public class Employee
{
    public int Id { get; set; }

    public string Name { get; set; }

    public decimal Salary { get; set; }

    public string Password { get; set; }

    public DateTime CreatedDate { get; set; }
}
```

We don't want to expose every property through the API.

Instead, we create a DTO:

```csharp
public class EmployeeDto
{
    public int Id { get; set; }

    public string Name { get; set; }

    public decimal Salary { get; set; }
}
```

### Controller Example

```csharp
[HttpGet("{id}")]
public IActionResult GetEmployee(int id)
{
    var employee = _context.Employees
        .FirstOrDefault(e => e.Id == id);

    if (employee == null)
        return NotFound();

    var employeeDto = new EmployeeDto
    {
        Id = employee.Id,
        Name = employee.Name,
        Salary = employee.Salary
    };

    return Ok(employeeDto);
}
```

The API returns only the properties defined in `EmployeeDto`.

**Interview Answer:** A DTO is an object used to transfer data between applications or layers while controlling which properties are exposed.

---

## 16. Why do we use DTOs instead of directly exposing database entities? <span class="study-question-id" data-study-id="api-016" aria-hidden="true"></span>

We use DTOs to separate the database structure from the API contract.

### Main reasons

**1. Security**

We can prevent sensitive database properties from being exposed.

Example: Password, internal notes, or confidential information.

**2. Data Control**

We can expose only the properties required by the client.

**3. Loose Coupling**

Changes in database entities do not necessarily affect API consumers.

**4. Validation**

We can define different validation rules for create and update requests.

**5. Performance**

We can select and return only the required data instead of transferring unnecessary properties.

**6. Different Request and Response Models**

We can use separate DTOs for creating, updating, and retrieving data.

### Example

Database Entity:

```csharp
public class Employee
{
    public int Id { get; set; }

    public string Name { get; set; }

    public decimal Salary { get; set; }

    public string Password { get; set; }

    public DateTime CreatedDate { get; set; }
}
```

Create DTO:

```csharp
public class CreateEmployeeDto
{
    public string Name { get; set; }

    public decimal Salary { get; set; }
}
```

Response DTO:

```csharp
public class EmployeeResponseDto
{
    public int Id { get; set; }

    public string Name { get; set; }

    public decimal Salary { get; set; }
}
```

**Interview Answer:** DTOs improve security, maintainability, loose coupling, and control over the data exposed by an API.

---

## 17. What is API versioning? <span class="study-question-id" data-study-id="api-017" aria-hidden="true"></span>

API versioning allows developers to maintain multiple versions of an API.

It is useful when we make changes to an existing API without breaking applications that are already using it.

For example, suppose an existing API returns:

```json
{
  "firstName": "John",
  "lastName": "Smith"
}
```

In a new version, we want to return:

```json
{
  "fullName": "John Smith"
}
```

If we change the existing API directly, older applications may stop working.

Instead, we create a new API version.

Example:

```http
/api/v1/employees
/api/v2/employees
```

- V1 supports existing applications.
- V2 supports new applications.

**Interview Answer:** API versioning allows us to introduce changes to APIs while maintaining backward compatibility with existing clients.

---

## 18. How do you implement API versioning? <span class="study-question-id" data-study-id="api-018" aria-hidden="true"></span>

ASP.NET Core supports API versioning through the `Asp.Versioning.Mvc` and `Asp.Versioning.Http` packages.

One common approach is URL-based versioning.

### Step 1: Install NuGet Packages

For controller-based APIs:

```bash
dotnet add package Asp.Versioning.Mvc
```

### Step 2: Configure API Versioning

In Program.cs:

```csharp
using Asp.Versioning;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services
    .AddApiVersioning(options =>
    {
        options.DefaultApiVersion = new ApiVersion(1, 0);

        options.AssumeDefaultVersionWhenUnspecified = true;

        options.ReportApiVersions = true;
    });

var app = builder.Build();

app.MapControllers();

app.Run();
```

### Step 3: Create Version 1 Controller

```csharp
using Asp.Versioning;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/v{version:apiVersion}/employees")]
[ApiVersion(1.0)]
public class EmployeesV1Controller : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new
        {
            FirstName = "John",
            LastName = "Smith"
        });
    }
}
```

### Step 4: Create Version 2 Controller

```csharp
[ApiController]
[Route("api/v{version:apiVersion}/employees")]
[ApiVersion(2.0)]
public class EmployeesV2Controller : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new
        {
            FullName = "John Smith"
        });
    }
}
```

### API URLs

```http
GET /api/v1/employees
GET /api/v2/employees
```

### Other API Versioning Approaches

1. URL-based versioning: `/api/v1/employees`
2. Query string versioning: `/api/employees?api-version=1.0`
3. Header-based versioning: `X-API-Version: 1.0`
4. Media type versioning: Version specified through the Accept header.

**Interview Answer:** We can implement API versioning in ASP.NET Core using the Asp.Versioning packages. Common approaches include URL, query string, header, and media type versioning.

---

## 19. What is JWT authentication? <span class="study-question-id" data-study-id="api-019" aria-hidden="true"></span>

JWT stands for **JSON Web Token**.

JWT is a token-based authentication mechanism commonly used to secure REST APIs.

When a user successfully logs in, the server generates a JWT token and sends it to the client.

The client sends this token with subsequent API requests.

Example:

```http
GET /api/employees
Authorization: Bearer eyJhbGciOi...
```

The server validates the token before allowing access to protected endpoints.

### Why do we use JWT? <span class="study-question-id" data-study-id="api-020" aria-hidden="true"></span>
- Stateless authentication.
- No need to maintain traditional server-side session state.
- Suitable for distributed applications and microservices.
- Supports claims and roles.
- Can be used across different platforms.

**Interview Answer:** JWT is a token-based authentication mechanism that allows clients to securely access protected APIs by sending a signed token with each request.

---

## 20. Explain the structure of a JWT token. <span class="study-question-id" data-study-id="api-021" aria-hidden="true"></span>

A JWT token consists of three parts:

1. Header
2. Payload
3. Signature

These three parts are separated by dots (`.`).

Format:

```text
Header.Payload.Signature
```

### 1. Header

The header contains information about the token type and signing algorithm.

Example:

```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

- `alg` indicates the signing algorithm.
- `typ` indicates the token type.

### 2. Payload

The payload contains claims about the user and token.

Example:

```json
{
  "sub": "101",
  "name": "John",
  "role": "Admin",
  "exp": 1893456000
}
```

Common claims:

| Claim | Meaning |
|---|---|
| sub | Subject or user identifier |
| name | User name |
| role | User role |
| exp | Expiration time |
| iss | Token issuer |
| aud | Token audience |
| iat | Issued-at time |

### 3. Signature

The signature is used to verify that the token has not been modified.

It is generated using the encoded header, encoded payload, and signing key.

### JWT Format Example

```text
xxxxx.yyyyy.zzzzz
```

Important: JWT payloads are normally Base64URL encoded, not encrypted. Anyone who obtains the token can decode its header and payload. Never store passwords or other secrets in JWT claims.

**Interview Answer:** JWT contains three parts: Header, Payload, and Signature. The header identifies the signing algorithm, the payload contains claims, and the signature helps verify token integrity.

---

## 21. How does JWT authentication work? <span class="study-question-id" data-study-id="api-022" aria-hidden="true"></span>

JWT authentication generally works in the following steps.

### Step 1: User Login

The user sends login credentials.

```http
POST /api/auth/login
```

Request:

```json
{
  "username": "john",
  "password": "password123"
}
```

### Step 2: Validate Credentials

The server checks the username and password against stored user credentials.

Passwords should be stored using a secure password hashing mechanism, never as plain text.

### Step 3: Generate JWT Token

If the credentials are valid, the server generates a signed JWT token.

### Step 4: Return Token

The server sends the token to the client.

```json
{
  "accessToken": "eyJhbGciOi..."
}
```

### Step 5: Client Sends Token

The client sends the token in the Authorization header for protected API requests.

```http
GET /api/employees
Authorization: Bearer eyJhbGciOi...
```

### Step 6: Server Validates Token

The authentication middleware validates:

- Token signature.
- Token expiration.
- Issuer.
- Audience.

### Step 7: Allow or Reject Request

If the token is valid, the request proceeds to the endpoint.

Otherwise, the API returns an authentication error, commonly 401 Unauthorized.

### C# Example â€“ JWT Configuration

Install the package:

```bash
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer
```

Configure authentication in Program.cs:

```csharp
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

var secretKey = builder.Configuration["Jwt:Key"]!;

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters =
            new TokenValidationParameters
            {
                ValidateIssuer = true,
                ValidateAudience = true,
                ValidateLifetime = true,
                ValidateIssuerSigningKey = true,

                ValidIssuer = builder.Configuration["Jwt:Issuer"],
                ValidAudience = builder.Configuration["Jwt:Audience"],

                IssuerSigningKey = new SymmetricSecurityKey(
                    Encoding.UTF8.GetBytes(secretKey))
            };
    });

builder.Services.AddAuthorization();

var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/api/employees", () =>
{
    return Results.Ok("Protected employee data");
})
.RequireAuthorization();

app.Run();
```

Store JWT configuration securely using configuration providers such as user secrets or a secret manager. Do not hardcode production signing keys.

**Interview Answer:** The user logs in, the server validates credentials and generates a JWT, and the client sends the token in the Authorization header. The server validates the token before allowing access to protected resources.

---

## 22. Where should JWT tokens be stored? <span class="study-question-id" data-study-id="api-023" aria-hidden="true"></span>

JWT tokens must be stored securely on the client side.

The appropriate storage depends on the application type.

### 1. Browser Applications

For browser applications, a common secure approach is to store tokens in cookies configured with:

- HttpOnly
- Secure
- SameSite

HttpOnly prevents JavaScript from reading the cookie.

Secure ensures the cookie is sent over HTTPS.

SameSite helps reduce cross-site request risks.

Cookie-based authentication also requires appropriate CSRF protection.

### 2. Mobile Applications

For mobile applications, use secure platform storage.

Examples:

- Android Keystore-backed secure storage.
- iOS Keychain.

### 3. In-Memory Storage

A browser application can keep an access token in memory.

This reduces persistent exposure but the token is lost when the application reloads.

### Avoid Local Storage for Sensitive Tokens

Local Storage is accessible to JavaScript. If an attacker exploits an XSS vulnerability, tokens stored there can be stolen.

### C# Example â€“ Cookie Configuration

```csharp
Response.Cookies.Append(
    "access_token",
    token,
    new CookieOptions
    {
        HttpOnly = true,
        Secure = true,
        SameSite = SameSiteMode.Strict,
        Expires = DateTimeOffset.UtcNow.AddMinutes(15)
    });
```

This example illustrates cookie configuration. A production application should also implement CSRF defenses and appropriate cookie policies.

**Interview Answer:** JWT storage depends on the client application. Secure HttpOnly cookies are commonly used in browser applications, while mobile applications should use secure platform storage. Avoid storing sensitive tokens in Local Storage.

---

## 23. What is refresh token authentication? <span class="study-question-id" data-study-id="api-024" aria-hidden="true"></span>

A refresh token is a long-lived credential used to obtain a new access token when the existing access token expires.

### Why do we need refresh tokens? <span class="study-question-id" data-study-id="api-025" aria-hidden="true"></span>
Access tokens usually have a short lifetime.

For example:

- Access token: 15 minutes.
- Refresh token: Several days or weeks, depending on security policy.

Without refresh tokens, users would need to log in again whenever the access token expires.

### How Refresh Token Authentication Works

1. User logs in.
2. Server generates an access token and refresh token.
3. Client stores both securely.
4. Access token expires.
5. Client sends the refresh token to the refresh endpoint.
6. Server validates the refresh token.
7. Server issues a new access token and usually rotates the refresh token.
8. Client uses the new access token.

### Example Login Response

```json
{
  "accessToken": "access_token_value",
  "refreshToken": "refresh_token_value"
}
```

### Refresh API Request

```http
POST /api/auth/refresh
Content-Type: application/json
```

```json
{
  "refreshToken": "refresh_token_value"
}
```

### C# Example

```csharp
[HttpPost("refresh")]
public IActionResult RefreshToken(RefreshTokenRequest request)
{
    // Validate refresh token against server-side storage.
    // Check expiration and revocation status.
    // Rotate the refresh token.
    // Generate a new access token.

    return Ok(new
    {
        AccessToken = "new_access_token",
        RefreshToken = "new_refresh_token"
    });
}

public record RefreshTokenRequest(string RefreshToken);
```

The example shows the endpoint structure only. A production implementation must securely validate, store, revoke, and rotate refresh tokens.

**Interview Answer:** A refresh token is used to generate a new access token after the previous access token expires, without requiring the user to log in again.

---

## 24. What is role-based authorization? <span class="study-question-id" data-study-id="api-026" aria-hidden="true"></span>

Role-based authorization (RBAC) is an authorization mechanism that grants permissions based on the user's assigned role.

Common roles:

- Admin
- Manager
- Employee
- Customer

For example:

| Role | Permission |
|---|---|
| Admin | Manage users and employees |
| Manager | View and update employees |
| Employee | View own information |

### C# Example

First, configure authorization:

```csharp
builder.Services.AddAuthorization();
```

Controller example:

```csharp
[ApiController]
[Route("api/[controller]")]
public class AdminController : ControllerBase
{
    [HttpGet("dashboard")]
    [Authorize(Roles = "Admin")]
    public IActionResult GetDashboard()
    {
        return Ok("Welcome Admin");
    }
}
```

Only users with the Admin role can access this endpoint.

### Multiple Roles

```csharp
[Authorize(Roles = "Admin,Manager")]
[HttpGet("employees")]
public IActionResult GetEmployees()
{
    return Ok("Employee list");
}
```

The user must belong to either Admin or Manager.

**Interview Answer:** Role-based authorization restricts access to API endpoints based on the roles assigned to authenticated users.

---

## 25. What is policy-based authorization? <span class="study-question-id" data-study-id="api-027" aria-hidden="true"></span>

Policy-based authorization is a flexible authorization mechanism that uses defined policies and requirements to control access to resources.

Unlike role-based authorization, policies can check multiple conditions.

For example:

- User must have an Admin role.
- User must have an active account.
- User must have a specific permission claim.
- User must meet a custom business condition.

### C# Example

### Step 1: Define Authorization Policy

In Program.cs:

```csharp
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("AdminOnly", policy =>
    {
        policy.RequireRole("Admin");
    });

    options.AddPolicy("MinimumAge", policy =>
    {
        policy.RequireClaim("Age", "18", "19", "20", "21");
    });
});
```

### Step 2: Apply Policy to Controller

```csharp
[ApiController]
[Route("api/[controller]")]
public class ReportsController : ControllerBase
{
    [HttpGet]
    [Authorize(Policy = "AdminOnly")]
    public IActionResult GetReports()
    {
        return Ok("Admin reports");
    }
}
```

### Another Example

```csharp
[Authorize(Policy = "MinimumAge")]
[HttpGet("restricted")]
public IActionResult GetRestrictedData()
{
    return Ok("Access granted");
}
```

**Interview Answer:** Policy-based authorization uses predefined policies and requirements to control access based on roles, claims, and custom business rules.

---

## 26. How do you implement pagination in Web API? <span class="study-question-id" data-study-id="api-028" aria-hidden="true"></span>

Pagination is used to divide a large dataset into smaller pages.

Instead of returning thousands of records in a single API response, we return a limited number of records per request.

### Why do we use pagination? <span class="study-question-id" data-study-id="api-029" aria-hidden="true"></span>
- Improves API performance.
- Reduces network traffic.
- Reduces memory consumption.
- Improves user experience.
- Avoids returning unnecessarily large datasets.

### Common Pagination Parameters

| Parameter | Meaning |
|---|---|
| pageNumber | Requested page |
| pageSize | Number of records per page |

Example:

```http
GET /api/employees?pageNumber=1&pageSize=10
```

This returns the first 10 employees.

### C# Example Using Entity Framework Core

```csharp
[HttpGet]
public async Task<IActionResult> GetEmployees(
    int pageNumber = 1,
    int pageSize = 10)
{
    if (pageNumber < 1 || pageSize < 1 || pageSize > 100)
        return BadRequest("Invalid pagination parameters");

    var query = _context.Employees.AsNoTracking();

    var totalRecords = await query.CountAsync();

    var employees = await query
        .OrderBy(e => e.Id)
        .Skip((pageNumber - 1) * pageSize)
        .Take(pageSize)
        .ToListAsync();

    return Ok(new
    {
        PageNumber = pageNumber,
        PageSize = pageSize,
        TotalRecords = totalRecords,
        TotalPages = (int)Math.Ceiling(
            totalRecords / (double)pageSize),
        Data = employees
    });
}
```

### Example Response

```json
{
  "pageNumber": 1,
  "pageSize": 10,
  "totalRecords": 100,
  "totalPages": 10,
  "data": [
    {
      "id": 1,
      "name": "John"
    },
    {
      "id": 2,
      "name": "David"
    }
  ]
}
```

### How Skip and Take Work

```csharp
.Skip((pageNumber - 1) * pageSize)
.Take(pageSize)
```

For page 1 and page size 10:

```text
Skip(0)
Take(10)
```

For page 2 and page size 10:

```text
Skip(10)
Take(10)
```

**Interview Answer:** Pagination divides large datasets into smaller pages using parameters such as pageNumber and pageSize. In EF Core, we commonly use Skip() and Take().

---

## 27. How do you implement sorting and filtering? <span class="study-question-id" data-study-id="api-030" aria-hidden="true"></span>

Sorting and filtering help clients retrieve specific data in the required order.

### Sorting

Sorting arranges records in ascending or descending order.

Example:

```http
GET /api/employees?sortBy=name&sortOrder=asc
```

### Filtering

Filtering retrieves records based on specified conditions.

Example:

```http
GET /api/employees?department=IT&minSalary=30000
```

### C# Example Using Entity Framework Core

```csharp
[HttpGet]
public async Task<IActionResult> GetEmployees(
    string? department,
    decimal? minSalary,
    string? sortBy = "name",
    string? sortOrder = "asc")
{
    var query = _context.Employees.AsNoTracking();

    // Filtering
    if (!string.IsNullOrWhiteSpace(department))
    {
        query = query.Where(e =>
            e.Department == department);
    }

    if (minSalary.HasValue)
    {
        query = query.Where(e =>
            e.Salary >= minSalary.Value);
    }

    // Sorting
    query = sortBy?.ToLower() switch
    {
        "salary" when sortOrder == "desc" =>
            query.OrderByDescending(e => e.Salary),

        "salary" =>
            query.OrderBy(e => e.Salary),

        "name" when sortOrder == "desc" =>
            query.OrderByDescending(e => e.Name),

        _ => query.OrderBy(e => e.Name)
    };

    var employees = await query.ToListAsync();

    return Ok(employees);
}
```

### Example Requests

Filter employees:

```http
GET /api/employees?department=IT
```

Sort by salary:

```http
GET /api/employees?sortBy=salary&sortOrder=desc
```

Combine filtering and sorting:

```http
GET /api/employees?department=IT&minSalary=30000&sortBy=salary&sortOrder=desc
```

**Interview Answer:** Filtering retrieves records based on conditions, while sorting arranges records in ascending or descending order. In EF Core, we commonly use Where(), OrderBy(), and OrderByDescending().

---

## 28. How do you handle exceptions in Web API? <span class="study-question-id" data-study-id="api-031" aria-hidden="true"></span>

Exception handling is used to catch unexpected errors and return appropriate error responses instead of exposing application details to clients.

ASP.NET Core supports centralized exception handling through middleware.

### Why do we need exception handling? <span class="study-question-id" data-study-id="api-032" aria-hidden="true"></span>
- Prevent application crashes.
- Return meaningful error responses.
- Avoid exposing internal implementation details.
- Maintain consistent error responses.
- Simplify debugging and logging.

### Method 1: Try-Catch

```csharp
[HttpGet("{id}")]
public IActionResult GetEmployee(int id)
{
    try
    {
        var employee = _context.Employees
            .FirstOrDefault(e => e.Id == id);

        if (employee == null)
            return NotFound();

        return Ok(employee);
    }
    catch (Exception ex)
    {
        // Log exception using ILogger in a real application.

        return StatusCode(
            500,
            "An unexpected error occurred.");
    }
}
```

### Method 2: Global Exception Handling Middleware

In Program.cs:

```csharp
var builder = WebApplication.CreateBuilder(args);

var app = builder.Build();

app.UseExceptionHandler(errorApp =>
{
    errorApp.Run(async context =>
    {
        context.Response.StatusCode = 500;
        context.Response.ContentType = "application/json";

        await context.Response.WriteAsJsonAsync(new
        {
            StatusCode = 500,
            Message = "An unexpected error occurred."
        });
    });
});

app.MapControllers();

app.Run();
```

### Method 3: Using ILogger

ILogger is used to log application errors.

```csharp
public class EmployeesController : ControllerBase
{
    private readonly ILogger<EmployeesController> _logger;

    public EmployeesController(
        ILogger<EmployeesController> logger)
    {
        _logger = logger;
    }

    [HttpGet]
    public IActionResult GetEmployees()
    {
        try
        {
            return Ok("Employee data");
        }
        catch (Exception ex)
        {
            _logger.LogError(
                ex,
                "Error occurred while fetching employees");

            return StatusCode(
                500,
                "An unexpected error occurred.");
        }
    }
}
```

**Interview Answer:** We handle exceptions using try-catch blocks or centralized exception-handling middleware. We also use ILogger to record errors and return appropriate HTTP status codes.

---

## 29. What is Swagger/OpenAPI? <span class="study-question-id" data-study-id="api-033" aria-hidden="true"></span>

**OpenAPI** is a standard specification used to describe REST APIs.

**Swagger** is a set of tools used to work with OpenAPI specifications.

Swagger helps developers:

- View available API endpoints.
- Understand request and response formats.
- See HTTP methods and status codes.
- Execute API requests from a browser.
- Generate API documentation.

### Example

Suppose we have the following endpoint:

```csharp
[HttpGet("{id}")]
public IActionResult GetEmployee(int id)
{
    return Ok(new
    {
        Id = id,
        Name = "John"
    });
}
```

Swagger can display:

```http
GET /api/employees/{id}
```

It also shows parameters and response information.

### C# Example â€“ ASP.NET Core

Install:

```bash
dotnet add package Swashbuckle.AspNetCore
```

Configure:

```csharp
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.MapControllers();

app.Run();
```

Run the application and open:

```text
https://localhost:<port>/swagger
```

**Interview Answer:** OpenAPI is a standard specification for describing APIs, while Swagger provides tools to generate, view, and test API documentation.

---

## 30. How do you test APIs using Postman? <span class="study-question-id" data-study-id="api-034" aria-hidden="true"></span>

Postman is a popular API testing tool used to send HTTP requests and inspect API responses.

We can test:

- GET
- POST
- PUT
- PATCH
- DELETE
- Authentication
- Headers
- Request body
- Status codes
- Response time

### Example 1: GET Request

Method:

```http
GET
```

URL:

```text
https://localhost:7001/api/employees
```

Click Send.

Check:
- Status code: 200 OK
- Response body
- Response time

### Example 2: POST Request

Method:

```http
POST
```

URL:

```text
https://localhost:7001/api/employees
```

Select Body â†’ raw â†’ JSON.

Request:

```json
{
  "name": "John",
  "salary": 50000
}
```

Expected response:

```http
201 Created
```

### Example 3: PUT Request

```http
PUT /api/employees/10
```

Body:

```json
{
  "name": "Updated John",
  "salary": 60000
}
```

### Example 4: DELETE Request

```http
DELETE /api/employees/10
```

Expected response:

```http
204 No Content
```

### Example 5: JWT Authentication

1. Call the login API.
2. Copy the access token.
3. Open the protected API request.
4. Select Authorization.
5. Choose Bearer Token.
6. Paste the token.
7. Click Send.

Postman automatically adds the Authorization header.

```http
Authorization: Bearer your_jwt_token
```

**Interview Answer:** Postman is used to test REST APIs by sending HTTP requests and checking response data, status codes, headers, authentication, and execution time.

---

## 31. What is idempotency? <span class="study-question-id" data-study-id="api-035" aria-hidden="true"></span>

Idempotency means that performing the same request multiple times has the same intended effect as performing it once.

For example, if we update an employee's salary to 50000 using PUT, sending the same request multiple times should leave the salary at 50000.

### HTTP Methods and Idempotency

| HTTP Method | Idempotent? |
|---|---|
| GET | Yes |
| PUT | Yes |
| DELETE | Yes |
| POST | No, generally |
| PATCH | Not guaranteed |

### Example

```http
PUT /api/employees/10
```

Request:

```json
{
  "name": "John",
  "salary": 50000
}
```

Sending the same request multiple times should produce the same intended employee state.

### Idempotency Key

For payment APIs, we can use an idempotency key to prevent duplicate payment processing when a client retries a request.

Example:

```http
POST /api/payments
Idempotency-Key: payment-12345
```

The server stores the key and the result of the operation. If the same request is retried with the same key, it should return the existing result instead of creating another payment.

**Interview Answer:** Idempotency means repeating the same request produces the same intended resource state. It is especially important when handling retries and payment operations.

---

## 32. What is rate limiting? <span class="study-question-id" data-study-id="api-036" aria-hidden="true"></span>

Rate limiting restricts the number of requests a client can send to an API within a specific time period.

For example:

An API allows 100 requests per minute per client.

If the client exceeds the limit, the API can return:

```http
429 Too Many Requests
```

### Why do we use rate limiting? <span class="study-question-id" data-study-id="api-037" aria-hidden="true"></span>
- Prevent API abuse.
- Protect server resources.
- Reduce excessive traffic.
- Improve API availability.
- Protect against certain denial-of-service patterns.

### C# Example â€“ ASP.NET Core Rate Limiting

In Program.cs:

```csharp
using System.Threading.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRateLimiter(options =>
{
    options.AddFixedWindowLimiter("FixedPolicy", limiter =>
    {
        limiter.PermitLimit = 5;

        limiter.Window = TimeSpan.FromMinutes(1);

        limiter.QueueLimit = 0;

        limiter.AutoReplenishment = true;
    });
});

var app = builder.Build();

app.UseRateLimiter();

app.MapGet("/api/employees", () =>
{
    return Results.Ok("Employee data");
})
.RequireRateLimiting("FixedPolicy");

app.Run();
```

In this example, an endpoint allows five requests per minute under the configured limiter.

**Interview Answer:** Rate limiting controls how many requests a client can make within a given time period to protect the API from excessive traffic and abuse.

---

## 33. What is API throttling? <span class="study-question-id" data-study-id="api-038" aria-hidden="true"></span>

API throttling is a mechanism used to control or slow down API requests when clients exceed configured usage limits or when the server is under heavy load.

It helps protect backend services from excessive traffic.

### Difference Between Rate Limiting and Throttling

| Rate Limiting | API Throttling |
|---|---|
| Restricts requests to a defined limit | Controls request processing when limits or capacity constraints are reached |
| Often rejects excess requests | May delay, queue, slow down, or reject requests |
| Commonly uses request quotas | Can use dynamic traffic-control strategies |

### Example

Suppose an API allows 100 requests per minute.

If a client exceeds the allowed usage, the API may:
- Return HTTP 429.
- Temporarily delay processing.
- Ask the client to retry later.

### C# Example

ASP.NET Core provides rate-limiting middleware that can be used to control excessive requests.

```csharp
using System.Threading.RateLimiting;

builder.Services.AddRateLimiter(options =>
{
    options.AddConcurrencyLimiter("ConcurrencyPolicy", limiter =>
    {
        limiter.PermitLimit = 3;
        limiter.QueueLimit = 2;
        limiter.QueueProcessingOrder =
            QueueProcessingOrder.OldestFirst;
    });
});

app.UseRateLimiter();

app.MapGet("/api/reports", () =>
{
    return Results.Ok("Report data");
})
.RequireRateLimiting("ConcurrencyPolicy");
```

This example limits concurrent requests and queues a small number of additional requests.

**Interview Answer:** API throttling controls the rate or concurrency of incoming requests to protect backend services and maintain performance under heavy traffic.

---

## 34. How do you secure third-party API integrations? <span class="study-question-id" data-study-id="api-039" aria-hidden="true"></span>

Third-party API integration means connecting our application with an external service.

Examples:
- Payment gateways.
- Email services.
- SMS providers.
- Cloud services.
- Shipping providers.

We must secure these integrations to protect sensitive data and prevent unauthorized access.

### Important Security Practices

**1. Use HTTPS**

Always communicate with third-party APIs using HTTPS.

**2. Secure API Keys**

Never hardcode API keys in source code.

Store secrets in:
- Environment variables.
- .NET User Secrets for development.
- Azure Key Vault or another secret manager for production.

**3. Use Authentication**

Use the authentication method required by the external API, such as:
- API keys.
- OAuth 2.0.
- JWT.
- Client credentials.

**4. Validate Responses**

Never blindly trust data received from an external API.

Validate response formats and required fields.

**5. Set Timeouts**

Configure request timeouts to avoid waiting indefinitely.

**6. Implement Retry Logic**

Retry temporary failures using controlled retry policies and exponential backoff.

**7. Avoid Logging Secrets**

Never log:
- API keys.
- Access tokens.
- Passwords.
- Sensitive customer data.

**8. Validate SSL Certificates**

Do not disable certificate validation in production.

### C# Example Using HttpClient

```csharp
public class PaymentService
{
    private readonly HttpClient _httpClient;

    public PaymentService(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<string> GetPaymentDetailsAsync(
        int paymentId)
    {
        var response = await _httpClient.GetAsync(
            $"payments/{paymentId}");

        response.EnsureSuccessStatusCode();

        return await response.Content.ReadAsStringAsync();
    }
}
```

Register HttpClient:

```csharp
builder.Services.AddHttpClient<PaymentService>(client =>
{
    client.BaseAddress =
        new Uri("https://api.example.com/");

    client.Timeout = TimeSpan.FromSeconds(10);
});
```

For authenticated APIs, add the appropriate credentials securely through a token provider or authentication handler.

**Interview Answer:** We secure third-party API integrations using HTTPS, secure secret management, authentication, input and response validation, timeouts, controlled retries, and proper logging.

---

## 35. How do you handle API timeout and retry scenarios? <span class="study-question-id" data-study-id="api-040" aria-hidden="true"></span>

When calling external APIs, requests may fail due to:

- Network problems.
- Server downtime.
- Slow responses.
- Temporary service unavailability.
- Request timeouts.
- Rate limits.

We handle these scenarios using timeouts, retries, and resilience patterns.

### 1. Timeout

A timeout specifies how long an application waits for a response.

Example:

```csharp
builder.Services.AddHttpClient<ExternalApiService>(client =>
{
    client.BaseAddress =
        new Uri("https://api.example.com/");

    client.Timeout = TimeSpan.FromSeconds(10);
});
```

If the external API does not respond within the configured timeout, the request is canceled.

### 2. Retry

Retry means attempting a failed request again.

For example, if an external API temporarily returns a 503 Service Unavailable response, we may retry the request.

However, we should not retry every error.

Common retry candidates include:
- Temporary network failures.
- HTTP 408 Request Timeout.
- HTTP 429 Too Many Requests, respecting Retry-After.
- HTTP 502 Bad Gateway.
- HTTP 503 Service Unavailable.
- HTTP 504 Gateway Timeout.

Avoid automatically retrying permanent client errors such as 400 or 404.

### 3. Exponential Backoff

Exponential backoff increases the waiting time between retry attempts.

Example:

| Attempt | Waiting Time |
|---|---|
| First retry | 1 second |
| Second retry | 2 seconds |
| Third retry | 4 seconds |
| Fourth retry | 8 seconds |

Jitter (random variation in delay) can also help prevent many clients from retrying simultaneously.

### 4. Circuit Breaker

A circuit breaker temporarily stops requests to an external service after repeated failures.

It has three common states:

- Closed: Requests are allowed.
- Open: Requests are temporarily blocked.
- Half-Open: A limited number of requests are allowed to check whether the service has recovered.

### C# Example Using Microsoft.Extensions.Http.Resilience

Install:

```bash
dotnet add package Microsoft.Extensions.Http.Resilience
```

Configure:

```csharp
builder.Services
    .AddHttpClient<ExternalApiService>(client =>
    {
        client.BaseAddress =
            new Uri("https://api.example.com/");

        client.Timeout = TimeSpan.FromSeconds(10);
    })
    .AddStandardResilienceHandler();
```

The standard resilience handler provides configurable resilience strategies, including:
- Total request timeout.
- Retry.
- Circuit breaker.
- Attempt timeout.

### External API Service

```csharp
public class ExternalApiService
{
    private readonly HttpClient _httpClient;

    public ExternalApiService(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<string> GetDataAsync()
    {
        var response = await _httpClient.GetAsync("employees");

        response.EnsureSuccessStatusCode();

        return await response.Content.ReadAsStringAsync();
    }
}
```

### Important Consideration

Retries must be used carefully.

For example, if a payment request times out, the payment might already have been processed by the external service.

Retrying without an idempotency mechanism could result in duplicate payments.

For operations that change data, use idempotency keys or another appropriate deduplication strategy.

**Interview Answer:** We handle API failures using timeouts, retry policies, exponential backoff, and circuit breakers. These techniques improve reliability when communicating with external services.



