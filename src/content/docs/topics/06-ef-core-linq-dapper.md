---
title: 'Entity Framework Core, LINQ and Dapper'
---

## 1. What is Entity Framework Core? <span class="study-question-id" data-study-id="ef-001" aria-hidden="true"></span>

Entity Framework Core (EF Core) is a cross-platform ORM for .NET. It maps C# objects to relational database tables, translates LINQ queries into SQL through a database provider, and can track changes to objects.

```csharp
var activeCustomers = await db.Customers
    .Where(customer => customer.IsActive)
    .ToListAsync();
```

For example, this query gets active customers from the database. EF Core also remembers changes to objects so you can save them later.

**Interview Answer:** EF Core maps C# objects to database tables, turns supported LINQ queries into SQL, and tracks changes so they can be saved.

---

## 2. What is an ORM? <span class="study-question-id" data-study-id="ef-002" aria-hidden="true"></span>

An ORM (object-relational mapper) maps objects and their properties to database tables and columns. It converts between C# objects and database data so we do not have to write every database operation by hand.

```csharp
var customer = await db.Customers.FindAsync(10);
if (customer is not null)
{
    customer.Name = "Asha Patel";
    await db.SaveChangesAsync();
}
```

We write less database code with an ORM. We still need to check that the SQL it creates is efficient.

**Interview Answer:** An ORM maps C# objects to database tables and handles much of the work of reading and saving their data.

---

## 3. What is the difference between EF Core and ADO.NET? <span class="study-question-id" data-study-id="ef-003" aria-hidden="true"></span>

ADO.NET is a lower-level .NET data-access API: we write SQL and handle commands and results ourselves. EF Core is an ORM that maps rows to objects and adds LINQ queries, change tracking, and migrations.

```csharp
// EF Core
var customer = await db.Customers
    .SingleOrDefaultAsync(c => c.Id == id);
```

The code above looks up a customer with EF Core. The ADO.NET version needs more setup, but gives us direct control over the SQL and returned data.

**Interview Answer:** ADO.NET gives direct control but needs more SQL and command code. EF Core provides object mapping, LINQ, and change tracking.

---

## 4. What is the difference between EF Core and Dapper? <span class="study-question-id" data-study-id="ef-004" aria-hidden="true"></span>

EF Core is a full ORM with LINQ queries, change tracking, and migrations. Dapper is a micro-ORM: we write SQL, and it maps the returned rows to C# objects; it does not track changes like EF Core.

```csharp
// Dapper: SQL is explicit
var customer = await connection.QuerySingleOrDefaultAsync<Customer>(
    "SELECT Id, Name FROM Customers WHERE Id = @Id",
    new { Id = id });
```

EF Core can be convenient for everyday data access. Dapper can be useful when we want to write and control the SQL ourselves. A project can use both.

**Interview Answer:** EF Core provides a full ORM with LINQ and change tracking. Dapper runs SQL we write and maps its results to C# objects.

---

## 5. What is `DbContext`? <span class="study-question-id" data-study-id="ef-005" aria-hidden="true"></span>

DbContext is EF Core's short-lived session with the database. It provides DbSet properties, tracks entity changes, and saves them with SaveChanges; it is not thread-safe.

```csharp
public sealed class AppDbContext(DbContextOptions<AppDbContext> options)
    : DbContext(options)
{
    public DbSet<Customer> Customers => Set<Customer>();
}
```

In ASP.NET Core, `AddDbContext` usually gives each web request its own context. Do not keep one context alive for the whole application.

**Interview Answer:** DbContext is EF Core's database session: it queries data, tracks changes, and saves them.

---

## 6. What is `DbSet`? <span class="study-question-id" data-study-id="ef-006" aria-hidden="true"></span>

DbSet<TEntity> represents a set of one entity type, commonly mapped to a database table. It is used to query that type and mark its objects for insert, update, or delete.

```csharp
public DbSet<Order> Orders => Set<Order>();

var recentOrders = await db.Orders
    .Where(order => order.CreatedAt >= DateTime.UtcNow.AddDays(-7))
    .ToListAsync();
```

The `DbSet` belongs to a `DbContext`. It is how we access that type of data; it is not a database connection by itself.

**Interview Answer:** DbSet<TEntity> is the context's queryable and updateable set for one entity type.

---

## 7. What is the Code First approach? <span class="study-question-id" data-study-id="ef-007" aria-hidden="true"></span>

Code First starts with C# entity classes and EF Core model configuration. Migrations then create or update the database schema (the tables and columns) to match the model.

```csharp
public sealed class Product
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public decimal Price { get; set; }
}
```

For example, this class can map to a `Products` table. When the class changes, we create a migration and review it before applying it to the database.

**Interview Answer:** Code First defines the model in C# and uses migrations to update the database schema.

---

## 8. What is the Database First approach? <span class="study-question-id" data-study-id="ef-008" aria-hidden="true"></span>

Database First starts with an existing database. EF Core scaffolding reads its schema and generates a DbContext and entity classes that match the tables.

```csharp
public sealed class Customer
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
}
```

**Interview Answer:** Database First uses an existing database to generate the EF Core context and entity classes.

---

## 9. What are migrations? <span class="study-question-id" data-study-id="ef-009" aria-hidden="true"></span>

EF Core migrations are versioned C# changes to the database schema. Each migration describes how to apply a model change and, when possible, how to reverse it.

```csharp
protected override void Up(MigrationBuilder migrationBuilder)
{
    migrationBuilder.AddColumn<string>(
        name: "Email",
        table: "Customers",
        type: "nvarchar(max)",
        nullable: true);
}
```

**Interview Answer:** A migration records a database schema change and provides a repeatable way to apply it.

## 10. What is the difference between Add, Update, Attach, and Remove? <span class="study-question-id" data-study-id="ef-010" aria-hidden="true"></span>

These methods set an entity's state in the change tracker: Add marks it for insert, Update marks it for update, Attach tracks it as unchanged, and Remove marks it for delete.

- `Add` marks it as `Added`; it will normally be inserted.
- `Update` marks its properties as modified; it will normally be updated.
- `Attach` begins tracking it as unchanged, useful when only selected properties will be marked modified.
- `Remove` marks it for deletion.

```csharp
db.Customers.Add(new Customer { Name = "New customer" });

var customer = new Customer { Id = 10, Name = "Updated name" };
db.Attach(customer);
db.Entry(customer).Property(c => c.Name).IsModified = true;
await db.SaveChangesAsync();
```

Be careful with `Update`: it can mark every property, including related objects, as changed. Use it only when that is what you intend.

**Interview Answer:** Add inserts, Update updates, Attach tracks as unchanged, and Remove deletes.

---

## 11. What is Change Tracking? <span class="study-question-id" data-study-id="ef-011" aria-hidden="true"></span>

Change tracking is EF Core's record of an entity's state and changed properties. When SaveChanges runs, EF Core uses that record to create the needed SQL statements.

```csharp
var product = await db.Products.FindAsync(id);
if (product is not null)
{
    product.Price = 19.99m;
    await db.SaveChangesAsync(); // EF Core detects the changed Price
}
```

Tracking is useful when we plan to update data. For read-only queries, we can turn it off to avoid extra work.

**Interview Answer:** Change tracking lets EF Core notice object changes and save them with SaveChanges.

---

## 12. What is `AsNoTracking()`? <span class="study-question-id" data-study-id="ef-012" aria-hidden="true"></span>

AsNoTracking() tells EF Core not to add query results to the context's change tracker. The objects can still be read, but their changes are not automatically saved by that context.

```csharp
var products = await db.Products
    .AsNoTracking()
    .Where(product => product.IsPublished)
    .ToListAsync();
```

Use it for data that we only need to read. This avoids tracking work that is not needed for that query.

**Interview Answer:** AsNoTracking() returns entities without tracking them for automatic updates.

---

## 13. When should you use `AsNoTracking()`? <span class="study-question-id" data-study-id="ef-013" aria-hidden="true"></span>

Use AsNoTracking() for read-only entity queries, such as lists and reports. Leave tracking on when you plan to edit the loaded entities and save those edits through the same context.

```csharp
var summaries = await db.Orders
    .AsNoTracking()
    .Where(order => order.CreatedAt >= startDate)
    .Select(order => new OrderSummary(order.Id, order.Total))
    .ToListAsync();
```

If we plan to update the loaded objects and save them with this context, leave tracking on. Choose no-tracking for read-only work.

**Interview Answer:** Use no-tracking for read-only queries; keep tracking on when you will update and save the entities.

---

## 14. What is lazy loading? <span class="study-question-id" data-study-id="ef-014" aria-hidden="true"></span>

Lazy loading fetches a related entity or collection when code first reads its navigation property. It can issue extra queries automatically, including one query per item in a loop (the N+1 problem).

```csharp
// With lazy-loading proxies configured, this access may issue another query.
var order = await db.Orders.SingleAsync(order => order.Id == id);
var customerName = order.Customer.Name;
```

This can send extra queries without it being obvious. If we access the related data for many orders in a loop, EF Core may send one query for the orders and another query for each customer. This is called the N+1 problem.

**Interview Answer:** Lazy loading fetches related data when it is first used, but can cause extra database queries.

---

## 15. What is eager loading? <span class="study-question-id" data-study-id="ef-015" aria-hidden="true"></span>

Eager loading fetches related data as part of the original query, usually with Include() and ThenInclude(). This makes the requested relationships visible in the query.

```csharp
var order = await db.Orders
    .Include(order => order.Customer)
    .Include(order => order.Items)
    .SingleOrDefaultAsync(order => order.Id == id);
```

For example, this loads an order together with its customer and items. Loading many large collections at once can make a query slow, so only include data the page needs.

**Interview Answer:** Eager loading fetches related data in the original query, commonly with Include().

---

## 16. What is explicit loading? <span class="study-question-id" data-study-id="ef-016" aria-hidden="true"></span>

Explicit loading fetches a related navigation after the main entity has been queried. We call Load() or LoadAsync() at the point where the related data is needed.

```csharp
var blog = await db.Blogs.SingleAsync(blog => blog.Id == id);

await db.Entry(blog)
    .Collection(item => item.Posts)
    .LoadAsync();
```

Use `Collection` for a list of related objects, like posts on a blog. Use `Reference` for one related object, like a customer on an order. Avoid doing this repeatedly in a loop because each call can send another query.

**Interview Answer:** Explicit loading means calling Load() when you decide the related data is needed.

---

## 17. What are `Include()` and `ThenInclude()`? <span class="study-question-id" data-study-id="ef-017" aria-hidden="true"></span>

Include() asks EF Core to load a related navigation with the main entity. ThenInclude() continues from that navigation to load another level of related data.

```csharp
var orders = await db.Orders
    .Include(order => order.Customer)
    .Include(order => order.Items)
        .ThenInclude(item => item.Product)
    .ToListAsync();
```

Here, EF Core loads each order's customer, items, and each item's product. If a page needs only a few fields, select just those fields instead of loading every related object.

**Interview Answer:** Include() loads a related object; ThenInclude() loads another relationship from it.

---

## 18. What is the difference between `FirstOrDefault()` and `SingleOrDefault()`? <span class="study-question-id" data-study-id="ef-018" aria-hidden="true"></span>

FirstOrDefault() returns the first match, or the default value when there are none. SingleOrDefault() returns the only match, returns the default when none exist, and throws if more than one exists.

```csharp
var latestOrder = await db.Orders
    .OrderByDescending(order => order.CreatedAt)
    .FirstOrDefaultAsync(order => order.CustomerId == customerId);

var customer = await db.Customers
    .SingleOrDefaultAsync(customer => customer.Email == email);
```

Use `FirstOrDefault` when you want one result from possibly many, such as the latest order. Use `SingleOrDefault` when there should only ever be one result, such as a unique email address.

**Interview Answer:** FirstOrDefault() returns the first match; SingleOrDefault() expects at most one and throws if there are more.

---

## 19. What is the difference between `Find()` and `FirstOrDefault()`? <span class="study-question-id" data-study-id="ef-019" aria-hidden="true"></span>

Find() looks up an entity by its primary key and checks the context's tracked entities first. FirstOrDefault() runs a query with a predicate and can search by other fields.

```csharp
var byPrimaryKey = await db.Customers.FindAsync(customerId);

var byEmail = await db.Customers
    .FirstOrDefaultAsync(customer => customer.Email == email);
```

Use `Find` when searching by the primary key. Use `FirstOrDefault` when searching by another value, such as email.

**Interview Answer:** Find() searches by primary key and checks tracked entities first; FirstOrDefault() can search with any condition.

---

## 20. What is LINQ? <span class="study-question-id" data-study-id="ef-020" aria-hidden="true"></span>

LINQ (Language Integrated Query) is a set of C# query operators and syntax for filtering, sorting, grouping, and selecting data from sources such as collections and EF Core.

```csharp
var names = customers
    .Where(customer => customer.IsActive)
    .OrderBy(customer => customer.Name)
    .Select(customer => customer.Name)
    .ToList();
```

This example keeps active customers, sorts them by name, and returns only their names. EF Core can turn similar queries into SQL.

**Interview Answer:** LINQ provides C# operators for querying and transforming data.

---

## 21. What is the difference between LINQ to Objects and LINQ to Entities? <span class="study-question-id" data-study-id="ef-021" aria-hidden="true"></span>

LINQ to Objects runs LINQ operators on data already in application memory. LINQ to Entities builds an EF Core query, and the provider translates supported operators into SQL for the database.

```csharp
// LINQ to Objects: filters an in-memory collection
var local = customerList.Where(customer => customer.IsActive);

// LINQ to Entities: EF Core translates this query to SQL
var database = db.Customers.Where(customer => customer.IsActive);
```

In the first example, the customers are already in memory. In the second, EF Core can ask the database to filter them. Filtering in the database is usually better when the table is large.

**Interview Answer:** LINQ to Objects works on data in memory; LINQ to Entities lets EF Core translate a query to SQL.

---

## 22. What is deferred execution? <span class="study-question-id" data-study-id="ef-022" aria-hidden="true"></span>

Deferred execution means a query is built now and runs later, when the results are enumerated or a terminal operator such as ToListAsync() is called.

```csharp
IQueryable<Customer> query = db.Customers
    .Where(customer => customer.IsActive); // not executed yet

var firstPage = await query
    .OrderBy(customer => customer.Id)
    .Take(20)
    .ToListAsync(); // executes the database query
```

We can keep adding filters or sorting before the database query runs. Running the same query again may contact the database again.

**Interview Answer:** A deferred query waits until we ask for its results before it runs.

---

## 23. What is immediate execution? <span class="study-question-id" data-study-id="ef-023" aria-hidden="true"></span>

Immediate execution means a terminal operator runs the query and returns a result now. Examples include ToListAsync(), AnyAsync(), CountAsync(), and FirstOrDefaultAsync().

```csharp
var hasOpenOrders = await db.Orders
    .AnyAsync(order => order.CustomerId == customerId && !order.IsClosed);
```

Use the operation that answers your question. If you only need to know whether an order exists, `AnyAsync` avoids loading a list of orders.

**Interview Answer:** Immediate execution runs the query now and returns its results.

---

## 24. What is the difference between `Select()` and `SelectMany()`? <span class="study-question-id" data-study-id="ef-024" aria-hidden="true"></span>

Select() maps each source item to one result. SelectMany() maps each source item to a collection and flattens those collections into one sequence.

```csharp
var itemGroups = orders.Select(order => order.Items); // sequence of collections
var allItems = orders.SelectMany(order => order.Items); // flattened sequence

var names = customers.Select(customer => customer.Name);
```

For example, `Select` gives us one item list for each order. `SelectMany` combines all those item lists into one list. Use `Select` to get only the fields you need.

**Interview Answer:** Select() makes one result per item; SelectMany() flattens nested collections.

---

## 25. What is `GroupBy()`? <span class="study-question-id" data-study-id="ef-025" aria-hidden="true"></span>

GroupBy() puts items with the same key into groups. Each group has a key and its items; aggregate operators such as Count() and Sum() can summarize each group.

```csharp
var totalsByCustomer = await db.Orders
    .GroupBy(order => order.CustomerId)
    .Select(group => new
    {
        CustomerId = group.Key,
        OrderCount = group.Count(),
        Total = group.Sum(order => order.Total)
    })
    .ToListAsync();
```

EF Core can run simple group totals in the database. The example returns each customer ID, how many orders they have, and the total value of those orders.

**Interview Answer:** GroupBy() groups items by a key so we can summarize each group.

---

## 26. What is the difference between `Any()` and `Count()`? <span class="study-question-id" data-study-id="ef-026" aria-hidden="true"></span>

Any() returns a Boolean showing whether at least one item matches. Count() returns the number of matching items.

```csharp
var hasPending = await db.Orders
    .AnyAsync(order => order.CustomerId == customerId && order.Status == "Pending");

var pendingCount = await db.Orders
    .CountAsync(order => order.CustomerId == customerId && order.Status == "Pending");
```

The first query answers, "Are there any pending orders?" The second query gives the number of pending orders.

**Interview Answer:** Use Any() for yes or no; use Count() when you need the number of matches.

---

## 27. What is the difference between `IEnumerable` and `IQueryable`? <span class="study-question-id" data-study-id="ef-027" aria-hidden="true"></span>

IEnumerable<T> represents a sequence that .NET enumerates, commonly in application memory. IQueryable<T> holds an expression and a query provider, which can translate operators into SQL.

```csharp
IQueryable<Customer> databaseQuery = db.Customers
    .Where(customer => customer.IsActive); // can be translated to SQL

IEnumerable<Customer> localSequence = databaseQuery.AsEnumerable();
```

Keep the query as `IQueryable` while adding database filters. After calling `AsEnumerable` or getting the results, later work runs in the application instead.

**Interview Answer:** IQueryable<T> can be translated by a provider, such as EF Core; IEnumerable<T> is enumerated by .NET.

---

## 28. What is Dapper? <span class="study-question-id" data-study-id="ef-028" aria-hidden="true"></span>

Dapper is a lightweight micro-ORM for .NET. It adds query and execute methods to database connections, runs SQL that we provide, and maps returned rows to C# objects.

```csharp
const string sql = "SELECT Id, Name FROM Customers WHERE IsActive = @IsActive";
var customers = await connection.QueryAsync<Customer>(
    sql, new { IsActive = true });
```

The example runs SQL to get active customers. Dapper also lets us pass values as parameters. We still need to manage the database connection and write good SQL.

**Interview Answer:** Dapper runs SQL we write and maps the returned rows to C# types.

---

## 29. Why would you choose Dapper over EF Core? <span class="study-question-id" data-study-id="ef-029" aria-hidden="true"></span>

Choose Dapper when direct SQL control is useful; it maps results but does not provide EF Core's change tracking or migrations. Choose EF Core when its LINQ, tracking, and model features fit the task.

```csharp
const string sql = """
    SELECT Id, Total
    FROM Orders
    WHERE CustomerId = @CustomerId AND CreatedAt >= @Since
    ORDER BY CreatedAt DESC
    """;

var rows = await connection.QueryAsync<OrderSummary>(
    sql, new { CustomerId = customerId, Since = since });
```

Choose EF Core when you want its LINQ queries, change tracking, and migration tools. Pick the one that makes the specific task clear and easy to maintain.

**Interview Answer:** Dapper is useful when we want to control SQL directly; EF Core provides more built-in ORM features.

---

## 30. How do you execute stored procedures using Dapper? <span class="study-question-id" data-study-id="ef-030" aria-hidden="true"></span>

With Dapper, call a query or execute method with the stored procedure name, its parameters, and CommandType.StoredProcedure. Query methods map returned rows; execute methods are for commands without rows.

```csharp
var parameters = new DynamicParameters();
parameters.Add("CustomerId", customerId);

var orders = await connection.QueryAsync<OrderSummary>(
    "GetOrdersForCustomer",
    parameters,
    commandType: CommandType.StoredProcedure);
```

The example calls a procedure named `GetOrdersForCustomer` and maps its returned rows to `OrderSummary` objects. Use parameters to pass values safely.

**Interview Answer:** Pass the procedure name and parameters to Dapper, and set commandType to StoredProcedure.

---

## 31. How do you prevent SQL injection when using Dapper? <span class="study-question-id" data-study-id="ef-031" aria-hidden="true"></span>

To prevent SQL injection with Dapper, use parameters for values instead of joining user input into SQL text. For dynamic table or column names, choose only from a fixed allowlist.

```csharp
const string sql = "SELECT Id, Name FROM Customers WHERE Email = @Email";
var customer = await connection.QuerySingleOrDefaultAsync<Customer>(
    sql, new { Email = requestedEmail });
```

Never add user input directly into the SQL text. If a column name must change, choose it from a fixed list of allowed names; SQL parameters cannot be used for column names.

**Interview Answer:** Use SQL parameters for values, and never concatenate untrusted input into SQL text.

---

## 32. How do you handle transactions in EF Core? <span class="study-question-id" data-study-id="ef-032" aria-hidden="true"></span>

A transaction groups database operations so they either all succeed or all roll back. EF Core wraps a single SaveChanges() in a transaction when supported; use an explicit transaction for multiple operations.

```csharp
await using var transaction = await db.Database.BeginTransactionAsync();
try
{
    db.Orders.Add(order);
    await db.SaveChangesAsync();

    db.AuditEntries.Add(auditEntry);
    await db.SaveChangesAsync();

    await transaction.CommitAsync();
}
catch
{
    await transaction.RollbackAsync();
    throw;
}
```

The example saves an order and an audit record together. If either save fails, the changes are rolled back. Keep transactions short. On SQL Server, a deadlock can make SQL Server roll back this transaction as the victim; the application gets an error and may retry the whole operation if it is safe.

**Interview Answer:** Use a transaction when several database operations must all succeed or all roll back.

---

## 33. What is Unit of Work? <span class="study-question-id" data-study-id="ef-033" aria-hidden="true"></span>

Unit of Work is a pattern that groups related data changes and saves them together. EF Core's DbContext already tracks those changes and commits them with SaveChanges().

```csharp
db.Orders.Add(order);
db.InventoryItems.Attach(item);
item.Quantity -= order.Quantity;

await db.SaveChangesAsync(); // persist the tracked changes together
```

You do not always need to create a separate Unit of Work class when using EF Core, because `DbContext` already provides this feature.

**Interview Answer:** Unit of Work saves related changes together; EF Core's DbContext already provides this behavior.

---

## 34. What is Repository Pattern? <span class="study-question-id" data-study-id="ef-034" aria-hidden="true"></span>

Repository Pattern puts data-access operations behind a class or interface with methods named for the application's needs. A repository can hide query details, but should add useful behavior beyond DbSet.

```csharp
public interface IOrderRepository
{
    Task<Order?> FindOpenOrderAsync(int id, CancellationToken cancellationToken);
}
```

Do not add a repository just to repeat methods that `DbSet` already has. Add one when it gives the app useful, easy-to-understand operations.

**Interview Answer:** A repository puts useful data-access operations behind clear methods.

---

## 35. How do you optimize EF Core queries? <span class="study-question-id" data-study-id="ef-035" aria-hidden="true"></span>

To optimize EF Core queries, measure first, inspect the SQL, and return only needed rows and columns. Filter and page in the database, avoid unnecessary tracking and extra relationship queries, then check that changes improve performance.

```csharp
var page = await db.Orders
    .AsNoTracking()
    .Where(order => order.CustomerId == customerId)
    .OrderByDescending(order => order.CreatedAt)
    .Select(order => new OrderSummary(order.Id, order.Total, order.CreatedAt))
    .Take(50)
    .ToListAsync();
```

Add indexes that help with the filters and sorting the app uses. Check that each change actually improves the query. Use raw SQL only when measurements show it helps.

**Interview Answer:** Measure first, return only needed data, filter in SQL, avoid extra queries, and verify that each change helps.
