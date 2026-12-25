---
layout: study
study_mode: sections
title: '.NET Full Stack Developer Interview Question Bank'
---

# .NET Full Stack Developer Interview Question Bank

**Candidate profile:** 2.5+ years of experience\
**Core stack:** C#, .NET / ASP.NET Core, ASP.NET MVC, Web API, Angular,
SQL Server, Azure

This question bank is tailored to the resume provided. It includes
commonly asked questions for a 2--3 years experienced .NET Full Stack
Developer, plus project-specific follow-up questions based on the
technologies and achievements listed in the resume.

------------------------------------------------------------------------

## 1. C# -- Most Important Questions

### Core concepts

1.  What is C#? What are its main features?
2.  What is the difference between .NET Framework, .NET Core, and modern
    .NET?
3.  What is the difference between value types and reference types?
4.  What is the difference between `var`, `dynamic`, and `object`?
5.  What is boxing and unboxing?
6.  What is the difference between `const`, `readonly`, and `static`?
7.  What are access modifiers in C#?
8.  What is the difference between `public`, `private`, `protected`, and
    `internal`?
9.  What is the difference between an abstract class and an interface?
10. What is method overloading and method overriding?
11. What is the difference between compile-time and runtime
    polymorphism?
12. What is inheritance? Does C# support multiple inheritance?
13. What is encapsulation?
14. What is abstraction?
15. What is the difference between `virtual`, `override`, and `new`?
16. What is a sealed class?
17. What is a static class? Can we inherit a static class?
18. What is a constructor? Explain different types of constructors.
19. What is a destructor in C#?
20. What is the difference between `==` and `.Equals()`?
21. What is the difference between `String` and `StringBuilder`?
22. Why is a string immutable in C#?
23. What is the difference between `ref`, `out`, and `in`?
24. What is a nullable type in C#?
25. What is exception handling? Explain `try`, `catch`, `finally`, and
    `throw`.
26. What is the difference between `throw` and `throw ex`?
27. What is garbage collection in .NET?
28. Explain the generations in Garbage Collection.
29. What is `IDisposable`?
30. What is the difference between `Dispose()` and `Finalize()`?
31. What is the `using` statement?
32. What are delegates in C#?
33. What are events? How are they different from delegates?
34. What are lambda expressions?
35. What are extension methods?
36. What are anonymous types?
37. What are generics? Why do we use them?
38. What is the difference between `IEnumerable` and `IQueryable`?
39. What is the difference between `List`, `Array`, and `Dictionary`?
40. What is the difference between `Task`, `Thread`, and `ThreadPool`?

### Practical coding questions

41. Reverse a string without using the built-in Reverse method.
42. Find duplicate characters in a string.
43. Find the second-highest number in an array.
44. Find duplicate elements in an array.
45. Check whether a string is a palindrome.
46. Write a program to find prime numbers.
47. Find the frequency of each character in a string.
48. Remove duplicate elements from a list.
49. Swap two numbers without using a third variable.
50. Find the missing number in an array.

------------------------------------------------------------------------

## 2. OOP Concepts and SOLID Principles

1.  What are the four pillars of OOP?
2.  Explain encapsulation with a real-world example.
3.  Explain abstraction with a practical example.
4.  Explain inheritance and polymorphism.
5.  What is the difference between abstraction and encapsulation?
6.  What is the difference between an interface and an abstract class?
7.  Can an interface contain implemented methods?
8.  Can an abstract class have constructors?
9.  What is dependency injection?
10. What is dependency inversion?
11. What are SOLID principles?
12. Explain the Single Responsibility Principle.
13. Explain the Open/Closed Principle.
14. Explain the Liskov Substitution Principle.
15. Explain the Interface Segregation Principle.
16. Explain the Dependency Inversion Principle.
17. How do you apply SOLID principles in real-world applications?
18. What is tight coupling and loose coupling?
19. What is composition over inheritance?
20. What is the difference between association, aggregation, and
    composition?

------------------------------------------------------------------------

## 3. ASP.NET Core / ASP.NET MVC

1.  What is ASP.NET Core?
2.  What is the difference between ASP.NET MVC and ASP.NET Core MVC?
3.  Explain the ASP.NET Core request pipeline.
4.  What is middleware?
5.  How do you create custom middleware?
6.  What is the difference between middleware and filters?
7.  What is dependency injection in ASP.NET Core?
8.  What are the three DI lifetimes: Transient, Scoped, and Singleton?
9.  What is the difference between `AddTransient`, `AddScoped`, and
    `AddSingleton`?
10. What happens if you inject a scoped service into a singleton?
11. What is the `Program.cs` file?
12. What was `Startup.cs` used for in older ASP.NET Core versions?
13. What is routing in ASP.NET Core?
14. What is attribute routing?
15. What is conventional routing?
16. What is model binding?
17. What is model validation?
18. What are Data Annotations?
19. What is `IActionResult`?
20. What is the difference between `IActionResult` and `ActionResult`?
21. What is the difference between ViewBag, ViewData, and TempData?
22. What is the difference between a View and a Partial View?
23. What is Razor syntax?
24. What is the difference between GET and POST?
25. What is session management?
26. How do you implement global exception handling?
27. What is the difference between `app.Use()`, `app.Run()`, and
    `app.Map()`?
28. What is CORS? How do you configure CORS?
29. What is `appsettings.json`?
30. How do you manage environment-specific configurations?
31. How do you implement logging in ASP.NET Core?
32. What is Serilog?
33. How do you secure an ASP.NET Core application?
34. What is an anti-forgery token?
35. What is the difference between authentication and authorization?

------------------------------------------------------------------------

## 4. Web API and REST API

1.  What is Web API?
2.  What is REST architecture?
3.  What are the principles of REST?
4.  What is the difference between REST and SOAP?
5.  What are HTTP methods?
6.  Explain GET, POST, PUT, PATCH, and DELETE.
7.  What is the difference between PUT and PATCH?
8.  What are HTTP status codes?
9.  Explain status codes 200, 201, 204, 400, 401, 403, 404, 409, 415,
    429, and 500.
10. What is the difference between 401 and 403?
11. What is the difference between 200 and 201?
12. What is content negotiation?
13. What is serialization and deserialization?
14. What is JSON?
15. What is a DTO?
16. Why do we use DTOs instead of directly exposing database entities?
17. What is API versioning?
18. How do you implement API versioning?
19. What is JWT authentication?
20. Explain the structure of a JWT token.
21. How does JWT authentication work?
22. Where should JWT tokens be stored?
23. What is refresh token authentication?
24. What is role-based authorization?
25. What is policy-based authorization?
26. How do you implement pagination in Web API?
27. How do you implement sorting and filtering?
28. How do you handle exceptions in Web API?
29. What is Swagger/OpenAPI?
30. How do you test APIs using Postman?
31. What is idempotency?
32. What is rate limiting?
33. What is API throttling?
34. How do you secure third-party API integrations?
35. How do you handle API timeout and retry scenarios?

------------------------------------------------------------------------

## 5. Entity Framework Core, LINQ and Dapper

1.  What is Entity Framework Core?
2.  What is ORM?
3.  What is the difference between EF Core and ADO.NET?
4.  What is the difference between EF Core and Dapper?
5.  What is `DbContext`?
6.  What is `DbSet`?
7.  What is the Code First approach?
8.  What is the Database First approach?
9.  What are migrations?
10. What is the difference between Add, Update, Attach, and Remove?
11. What is Change Tracking?
12. What is `AsNoTracking()`?
13. When should you use `AsNoTracking()`?
14. What is lazy loading?
15. What is eager loading?
16. What is explicit loading?
17. What are `Include()` and `ThenInclude()`?
18. What is the difference between `FirstOrDefault()` and
    `SingleOrDefault()`?
19. What is the difference between `Find()` and `FirstOrDefault()`?
20. What is LINQ?
21. What is the difference between LINQ to Objects and LINQ to Entities?
22. What is deferred execution?
23. What is immediate execution?
24. What is the difference between `Select()` and `SelectMany()`?
25. What is `GroupBy()`?
26. What is the difference between `Any()` and `Count()`?
27. What is the difference between `IEnumerable` and `IQueryable`?
28. What is Dapper?
29. Why would you choose Dapper over EF Core?
30. How do you execute stored procedures using Dapper?
31. How do you prevent SQL injection when using Dapper?
32. How do you handle transactions in EF Core?
33. What is Unit of Work?
34. What is Repository Pattern?
35. How do you optimize EF Core queries?

------------------------------------------------------------------------

## 6. SQL Server -- Important Questions

### SQL fundamentals

1.  What is SQL Server?
2.  What is a primary key?
3.  What is a foreign key?
4.  What is a unique key?
5.  What is the difference between a Primary Key and a Unique Key?
6.  What is a clustered index?
7.  What is a non-clustered index?
8.  Can a table have multiple clustered indexes?
9.  What is a composite index?
10. What is a covering index?
11. What is the difference between DELETE, TRUNCATE, and DROP?
12. What is the difference between WHERE and HAVING?
13. What is the difference between UNION and UNION ALL?
14. What are SQL joins?
15. Explain INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN.
16. What is a self join?
17. What is a cross join?
18. What is a subquery?
19. What is a correlated subquery?
20. What is a CTE?
21. What is a temporary table?
22. What is the difference between a CTE and a temporary table?
23. What is a view?
24. What is an indexed view?
25. What is a stored procedure?
26. What is the difference between a stored procedure and a function?
27. What is a trigger?
28. What is a transaction?
29. Explain ACID properties.
30. What is the difference between COMMIT and ROLLBACK?
31. What is a deadlock?
32. What is database normalization?
33. Explain 1NF, 2NF, and 3NF.
34. What is denormalization?
35. What is a query execution plan?

### SQL practical questions

36. Write a query to find the second-highest salary.
37. Find the highest salary department-wise.
38. Find duplicate records in a table.
39. Delete duplicate records while keeping one record.
40. Find employees who do not belong to any department.
41. Find the top 3 highest-paid employees in each department.
42. Find employees earning more than their department's average salary.
43. Find the count of employees department-wise.
44. Find the nth highest salary.
45. Find records created in the last 7 days.
46. Fetch the latest record for each user.
47. Write a query using `ROW_NUMBER()`.
48. Explain `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()`.
49. Write a query using a CTE.
50. How would you optimize a slow-running SQL query?

------------------------------------------------------------------------

## 7. SQL Query Optimization -- Resume-Based Questions

1.  You mentioned optimizing stored procedures. What exactly did you
    optimize?
2.  How do you identify a slow-running SQL query?
3.  How do you analyze an execution plan?
4.  What is an index seek versus an index scan?
5.  What is a table scan?
6.  How do indexes improve query performance?
7.  Can indexes reduce performance? Why?
8.  What is index fragmentation?
9.  How do you identify missing indexes?
10. What is a SARGable query?
11. Why should we avoid `SELECT *`?
12. What is parameter sniffing?
13. How do you optimize a stored procedure?
14. How do you optimize queries involving multiple joins?
15. How do you handle large datasets?
16. How do you avoid unnecessary database calls from an application?
17. What is connection pooling?
18. How do you reduce page load time caused by database queries?
19. How do you identify whether a performance issue is from the
    application or database?
20. Explain one real example of SQL optimization from your project.

**Preparation note:** Be ready to explain the before-and-after
performance improvement with actual numbers if you measured them. Do not
invent performance metrics.

------------------------------------------------------------------------

## 8. Angular and TypeScript

1.  What is Angular?
2.  What is the difference between Angular and AngularJS?
3.  What is a component?
4.  What is a module?
5.  What is a service?
6.  What is dependency injection in Angular?
7.  What is data binding?
8.  Explain one-way and two-way data binding.
9.  What is interpolation?
10. What is property binding?
11. What is event binding?
12. What is `[(ngModel)]`?
13. What are Angular directives?
14. What is the difference between structural and attribute directives?
15. Explain `*ngIf` and `*ngFor`.
16. What are Angular lifecycle hooks?
17. Explain `ngOnInit`, `ngOnChanges`, and `ngOnDestroy`.
18. What is RxJS?
19. What is an Observable?
20. What is the difference between Promise and Observable?
21. What is the difference between Subject and BehaviorSubject?
22. What is the difference between `subscribe()` and `pipe()`?
23. What is the purpose of the async pipe?
24. What is an HTTP interceptor?
25. How do you attach JWT tokens to HTTP requests?
26. How do you handle API errors in Angular?
27. What is lazy loading?
28. What is routing in Angular?
29. What is route guarding?
30. What is a reactive form?
31. What is a template-driven form?
32. What is the difference between FormGroup and FormControl?
33. How do you share data between components?
34. What is the difference between `@Input` and `@Output`?
35. What is change detection in Angular?
36. What is the difference between Default and OnPush change detection?
37. What are standalone components?
38. What is TypeScript?
39. What is the difference between interface and type in TypeScript?
40. What is the difference between let, const, and var?

------------------------------------------------------------------------

## 9. Azure Cloud Services

1.  What is Microsoft Azure?
2.  What is the difference between IaaS, PaaS, and SaaS?
3.  What is Azure App Service?
4.  How do you deploy an ASP.NET Core application to Azure App Service?
5.  What is Azure Functions?
6.  What is the difference between Azure Functions and Web API?
7.  What are triggers in Azure Functions?
8.  Explain HTTP Trigger.
9.  Explain Timer Trigger.
10. Explain Queue Trigger.
11. What is Azure Blob Storage?
12. What are the different types of Blob Storage?
13. What is the difference between Blob Storage and File Storage?
14. How do you upload a file to Azure Blob Storage using .NET?
15. What is Azure Queue Storage?
16. How does Azure Queue Storage work?
17. What is the difference between Queue Storage and Service Bus?
18. What is a connection string in Azure?
19. How do you securely store connection strings?
20. What is Azure Key Vault?
21. What is a SAS token?
22. What is Managed Identity?
23. What is Application Insights?
24. How do you monitor an application hosted on Azure?
25. What is Azure DevOps?
26. What is a build pipeline?
27. What is a release pipeline?
28. What is CI/CD?
29. How do you deploy an application from Azure DevOps to Azure App
    Service?
30. What happens if an Azure Function fails while processing a queue
    message?

------------------------------------------------------------------------

## 10. Design Patterns -- Directly From Your Resume

### Singleton Pattern

1.  What is Singleton Design Pattern?
2.  Why do we use Singleton?
3.  How do you implement Singleton in C#?
4.  What is thread-safe Singleton?
5.  What is the difference between Singleton Pattern and Singleton DI
    lifetime?
6.  What are the disadvantages of Singleton?
7.  Where did you implement Singleton in your project?
8.  Why did you choose Singleton instead of Scoped or Transient?

### Factory Pattern

9.  What is Factory Design Pattern?
10. What problem does Factory Pattern solve?
11. Explain Factory Pattern with a real-world example.
12. How did you implement Factory Pattern in your notification
    architecture?
13. What is the difference between Factory and Abstract Factory?
14. What are the advantages of Factory Pattern?

### Strategy Pattern

15. What is Strategy Design Pattern?
16. How does Strategy Pattern support the Open/Closed Principle?
17. Explain Strategy Pattern with a practical example.
18. How did you use Strategy Pattern for FCM and OneSignal?
19. How can you add a new notification provider without modifying
    existing code?
20. What is the difference between Strategy and Factory Pattern?

### Adapter Pattern

21. What is Adapter Design Pattern?
22. Why do we need Adapter Pattern?
23. Explain Adapter Pattern with a real-world example.
24. How did you use Adapter Pattern to integrate notification services?
25. What is the difference between Adapter and Facade Pattern?

### Scenario-based design pattern questions

26. If you need to integrate WhatsApp notifications, how would you
    extend your existing notification architecture?
27. What if FCM and OneSignal have different request and response
    formats?
28. How do you handle provider-specific failures?
29. How would you select a notification provider dynamically?
30. Can you explain the complete flow from application request to
    notification delivery?

------------------------------------------------------------------------

## 11. Azure Functions, SendGrid and Email Automation

1.  What are Azure Functions?
2.  Why did you choose Azure Functions for email automation?
3.  Explain the complete email automation workflow.
4.  How do you trigger an Azure Function?
5.  How did you integrate SendGrid with Azure Functions?
6.  What is SendGrid?
7.  How do you send dynamic emails using SendGrid?
8.  How do you create reusable email templates?
9.  How did you implement cached email templates?
10. What caching mechanism did you use?
11. How do you personalize emails based on purchase history?
12. How do you fetch user purchase history?
13. How do you handle 30,000+ users?
14. Do you send emails synchronously or asynchronously?
15. What happens if the SendGrid API fails?
16. How do you implement retry logic?
17. How do you avoid sending duplicate emails?
18. How do you track email delivery and failures?
19. What is the difference between email sent, delivered, bounced, and
    opened?
20. How do you handle rate limits from SendGrid?
21. How do you secure SendGrid API keys?
22. What would happen if an Azure Function times out?
23. How would you process emails in batches?
24. How would you design this system for 1 lakh users?

------------------------------------------------------------------------

## 12. Third-Party API Integrations

### YouTube Data API v3

1.  What is YouTube Data API v3?
2.  How did you integrate YouTube API with your .NET application?
3.  How does authentication work with YouTube API?
4.  What is OAuth 2.0?
5.  What is the difference between OAuth and API key authentication?
6.  What is resumable upload?
7.  Why did you use resumable upload?
8.  What happens if a video upload gets interrupted?
9.  How do you resume an interrupted video upload?
10. How do you handle YouTube API quota limits?
11. How do you handle upload errors?
12. How do you store uploaded video IDs and metadata?

### Barcode Lookup API and general integrations

13. What is Barcode Lookup API?
14. How do you consume third-party APIs in .NET?
15. What is `HttpClient`?
16. Why should `HttpClient` not be instantiated repeatedly?
17. What is `IHttpClientFactory`?
18. How do you handle API timeouts?
19. How do you handle invalid API responses?
20. What happens if a third-party API is unavailable?

------------------------------------------------------------------------

## 13. FCM, OneSignal and Push Notifications

1.  What is Firebase Cloud Messaging (FCM)?
2.  What is OneSignal?
3.  What is the difference between FCM and OneSignal?
4.  How does push notification delivery work?
5.  What is a device token?
6.  How do you register a device token?
7.  How do you store device tokens in SQL Server?
8.  How do you send push notifications from a .NET backend?
9.  How do you send notifications to multiple devices?
10. What is a topic-based notification?
11. What is the difference between notification payload and data
    payload?
12. How do you handle expired device tokens?
13. How do you implement notification retries?
14. How do you track notification delivery?
15. How do you support both Android and iOS?
16. How do you handle notification permissions?
17. What happens when a user uninstalls the application?
18. How would you integrate another notification provider?

------------------------------------------------------------------------

## 14. Ionic, Angular and Mobile Application Development

1.  What is Ionic?
2.  What is the difference between Ionic and Angular?
3.  What is Capacitor?
4.  What is the difference between Cordova and Capacitor?
5.  How does an Ionic application work on Android and iOS?
6.  How do you consume REST APIs in Ionic?
7.  How do you store data locally in Ionic?
8.  What is local storage?
9.  What is the difference between local storage and session storage?
10. How do you handle network failures in mobile applications?
11. How do you manage authentication in Ionic?
12. How do you implement push notifications in Ionic?
13. How do you debug Ionic applications?
14. What are the differences between web applications and hybrid
    applications?
15. How do you build an Ionic application for Android and iOS?
16. How do you handle different screen sizes?
17. How do you handle application lifecycle events?

------------------------------------------------------------------------

## 15. SignalR and Real-Time Communication

1.  What is SignalR?
2.  Why do we use SignalR?
3.  What is real-time communication?
4.  What is a SignalR Hub?
5.  What is the difference between SignalR and REST API?
6.  How does SignalR establish a connection?
7.  What is WebSocket?
8.  What is the difference between WebSocket and HTTP?
9.  What are the different transports supported by SignalR?
10. How do you implement a SignalR Hub in ASP.NET Core?
11. How does Angular connect to SignalR?
12. How do you send messages to a specific user?
13. What are SignalR groups?
14. How do you handle disconnected clients?
15. Can SignalR be used for live auction updates?

------------------------------------------------------------------------

## 16. Git, GitHub, Docker and CI/CD

1.  What is Git?
2.  What is the difference between Git and GitHub?
3.  What is a Git repository?
4.  What is the difference between `git pull` and `git fetch`?
5.  What is `git merge`?
6.  What is `git rebase`?
7.  What is a merge conflict?
8.  How do you resolve merge conflicts?
9.  What is branching?
10. What is the difference between main and develop branches?
11. What is a pull request?
12. What is code review?
13. What is Docker?
14. What is a Docker image?
15. What is a Docker container?
16. What is the difference between a Docker image and container?
17. What is a Dockerfile?
18. What is Docker Compose?
19. How do you containerize an ASP.NET Core application?
20. What is CI/CD?
21. Explain the complete CI/CD workflow.
22. What are GitHub Actions?
23. How do you configure GitHub Actions for a .NET application?
24. How do you deploy code automatically after merging code?
25. What is the difference between continuous integration and continuous
    deployment?

------------------------------------------------------------------------

## 17. Project-Based Questions -- Most Important for Your Resume

### A. Enterprise application development

1.  Explain your current project architecture.
2.  What is the business purpose of your application?
3.  What technologies are used in your project?
4.  Explain the overall flow from Angular frontend to SQL Server
    database.
5.  How does Angular communicate with ASP.NET Core?
6.  How do you structure your .NET application?
7.  Do you follow a layered architecture?
8.  What is the responsibility of Controller, Service, and Repository
    layers?
9.  How do you implement role-based access control?
10. How do you manage different user roles?
11. How do you restrict APIs based on user permissions?
12. How do you manage authentication and authorization?
13. How do you handle global exceptions?
14. How do you validate incoming requests?
15. What challenges have you faced in your current project?

### B. Role-Based Access Control (RBAC)

16. What is RBAC?
17. How do you design tables for role-based access control?
18. What is the difference between roles and permissions?
19. Can one user have multiple roles?
20. How do you implement dynamic permissions?
21. How do you authorize an API based on user roles?
22. How do you restrict Angular routes based on roles?
23. Is frontend authorization sufficient for application security?
24. How do you handle unauthorized API requests?

### C. Plan-based feature flag system

25. What is a feature flag?
26. Why did you implement a plan-based feature flag system?
27. How does your system identify the user's subscription plan?
28. How do you enable or disable features based on plans?
29. How did you implement this using the Singleton Pattern?
30. Where do you store feature configurations?
31. How do you handle feature changes without redeploying?
32. How do you prevent unauthorized users from accessing disabled
    features?
33. How do you handle caching of feature configurations?
34. What happens if a new subscription plan is introduced?
35. What is the difference between feature flags and role-based
    authorization?

### D. YouTube resumable upload service

36. Explain the architecture of your YouTube upload service.
37. Why did you use .NET Framework instead of ASP.NET Core?
38. How does resumable upload work?
39. How do you manage large video files?
40. How do you handle upload interruptions?
41. How do you maintain upload session information?
42. How do you handle API authentication?
43. How do you manage YouTube API quota?
44. How does your website access uploaded video information?
45. What challenges did you face during integration?

### E. Auction listing workflow

46. Explain the auction listing workflow in your Ionic application.
47. How does the mobile application communicate with your backend?
48. How do you fetch auction listings?
49. How do you handle listing creation and updates?
50. How do you handle API errors in mobile applications?
51. How do you maintain data consistency between mobile and web
    applications?
52. How would you prevent two users from successfully bidding based on
    the same outdated auction state?
53. How would you implement real-time auction updates using SignalR?
54. How do you handle network interruptions during an auction?

------------------------------------------------------------------------

## 18. HR and Managerial Questions

1.  Tell me about yourself.
2.  Explain your current role and responsibilities.
3.  Explain your current project.
4.  Why are you looking for a job change?
5.  What are your strengths?
6.  What are your weaknesses?
7.  What is your biggest technical achievement?
8.  Tell me about a challenging bug you resolved.
9.  Tell me about a time you optimized application performance.
10. How do you handle tight deadlines?
11. How do you manage multiple tasks?
12. How do you handle disagreements with team members?
13. How do you handle production issues?
14. How do you ensure code quality?
15. How do you approach learning new technologies?
16. Where do you see yourself in the next 3 years?
17. Why should we hire you?
18. What are your salary expectations?
19. What is your notice period?
20. Are you comfortable working on both frontend and backend?

------------------------------------------------------------------------

## 19. Top 30 Questions -- Prepare These First

These are the highest-priority questions based on your experience and
resume.

1.  Explain your current project architecture and request flow.
2.  Tell me about yourself as a .NET Full Stack Developer.
3.  Explain the four pillars of OOP with examples.
4.  What is the difference between .NET Framework, .NET Core, and modern
    .NET?
5.  Explain Dependency Injection and its three lifetimes.
6.  What is the difference between `AddSingleton`, `AddScoped`, and
    `AddTransient`?
7.  Explain middleware and the ASP.NET Core request pipeline.
8.  What is the difference between `IEnumerable` and `IQueryable`?
9.  What is the difference between `FirstOrDefault()` and
    `SingleOrDefault()`?
10. Explain `async` and `await` in C#.
11. What is the difference between Task and Thread?
12. Explain JWT authentication and authorization.
13. What is the difference between PUT and PATCH?
14. Explain EF Core and Dapper.
15. Explain lazy loading, eager loading, and explicit loading.
16. What is the difference between clustered and non-clustered indexes?
17. Explain SQL query optimization with a real example.
18. What is the difference between `ROW_NUMBER()`, `RANK()`, and
    `DENSE_RANK()`?
19. Write a query to find the second-highest salary.
20. Explain stored procedure optimization from your project.
21. Explain Singleton, Factory, Strategy, and Adapter patterns.
22. How does your notification architecture work?
23. How did you integrate FCM and OneSignal?
24. Explain your personalized email automation using Azure Functions and
    SendGrid.
25. How did you support 30,000+ users in the email workflow?
26. Explain YouTube resumable video uploads.
27. What is the difference between Azure Functions and Azure App
    Service?
28. Explain Angular Observables and Promises.
29. Explain your plan-based feature flag implementation.
30. Describe a challenging production issue and how you solved it.

------------------------------------------------------------------------

## 20. Recommended Preparation Order

  Priority   Topic             Preparation focus
  ---------- ----------------- -----------------------------
  1          C#                Concepts and coding
  2          ASP.NET Core      Practical implementation
  3          Web API           Authentication and REST
  4          SQL Server        Queries and optimization
  5          EF Core + LINQ    Practical scenarios
  6          OOP + SOLID       Real-world examples
  7          Design Patterns   Your actual implementation
  8          Angular           Components and RxJS
  9          Azure             Functions, Blob, and Queue
  10         Projects          Architecture and challenges

## Final Preparation Advice

For every major technology on your resume, prepare these three things:

1.  **What is it, and why is it used?**
2.  **How have you implemented it in your project?**
3.  **What problems or challenges did you face, and how did you solve
    them?**

Pay special attention to Singleton, Factory, Strategy, Adapter, Azure
Functions, SendGrid, SQL optimization, FCM, OneSignal, and YouTube
resumable uploads. Interviewers may ask detailed follow-up questions
because these are specific achievements listed on your resume.

**Important:** Use real project details when answering. Do not invent
performance metrics, user counts, architecture decisions, or
implementation details that you cannot explain.



