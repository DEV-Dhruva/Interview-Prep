---
title: 'SQL Server'
---

The SQL examples use SQL Server T-SQL. For employee examples, assume `Employees` has `EmployeeId`, `FirstName`, `LastName`, `Email`, `DepartmentId`, `ManagerId`, `Salary`, `IsActive`, and `CreatedAt`, and `Departments` has `DepartmentId` and `DepartmentName`.

## 1. What is SQL Server? <span class="study-question-id" data-study-id="sql-001" aria-hidden="true"></span>

Microsoft SQL Server is a relational database management system (RDBMS). It stores data in tables and uses T-SQL, Microsoft's extension of SQL, to query and change that data.

```sql
SELECT EmployeeId, FirstName, Salary
FROM Employees
WHERE Salary >= 50000;
```

This query asks SQL Server for selected employee columns where the salary is at least 50,000.

**Interview Answer:** SQL Server is Microsoft's RDBMS for storing and managing relational data with T-SQL.

---

## 2. What is a primary key? <span class="study-question-id" data-study-id="sql-002" aria-hidden="true"></span>

A primary key is a column, or combination of columns, that uniquely identifies each row in a table. Its values must be unique and cannot be `NULL`. A table can have only one primary key constraint, though that key can contain several columns.

```sql
CREATE TABLE Departments
(
    DepartmentId int PRIMARY KEY,
    DepartmentName varchar(100) NOT NULL
);
```

Here, each department must have a different `DepartmentId`.

**Interview Answer:** A primary key uniquely identifies each row and does not allow duplicate or `NULL` key values.

---

## 3. What is a foreign key? <span class="study-question-id" data-study-id="sql-003" aria-hidden="true"></span>

A foreign key links a column in one table to a primary or unique key in another table. It helps enforce referential integrity, which means a row cannot refer to a parent row that does not exist. A foreign key can be `NULL` unless the column is also declared `NOT NULL`.

```sql
CREATE TABLE Employees
(
    EmployeeId int PRIMARY KEY,
    DepartmentId int NULL,
    CONSTRAINT FK_Employees_Departments
        FOREIGN KEY (DepartmentId) REFERENCES Departments(DepartmentId)
);
```

The foreign key prevents an employee from being assigned to a non-existent department.

**Interview Answer:** A foreign key links related tables and helps prevent references to missing rows.

---

## 4. What is a unique key? <span class="study-question-id" data-study-id="sql-004" aria-hidden="true"></span>

A `UNIQUE` constraint ensures that a column, or combination of columns, has no duplicate values. Unlike a primary key, a table can have several unique constraints. In SQL Server, a single-column unique constraint allows at most one `NULL` value.

```sql
ALTER TABLE Employees
ADD CONSTRAINT UQ_Employees_Email UNIQUE (Email);
```

This prevents two employees from having the same email address.

**Interview Answer:** A unique constraint prevents duplicate values in its key columns; a table can have more than one.

---

## 5. What is the difference between a Primary Key and a Unique Key? <span class="study-question-id" data-study-id="sql-005" aria-hidden="true"></span>

Both prevent duplicate key values. A primary key is the table's main row identifier and cannot contain `NULL`. A table can have one primary key constraint and several unique constraints. In SQL Server, a single-column unique constraint permits at most one `NULL`.

| Feature | Primary key | Unique key |
|---|---|---|
| Main purpose | Identifies each row | Prevents duplicates in other columns |
| Number per table | One constraint | Multiple constraints |
| `NULL` values | Not allowed | At most one in a single-column key |

```sql
CREATE TABLE Users
(
    UserId int PRIMARY KEY,
    Email varchar(255) NOT NULL UNIQUE
);
```

Here, `UserId` is the primary key and `Email` is also required to be unique.

**Interview Answer:** A primary key is the main non-null identifier. Unique keys also prevent duplicates, and a table can have several of them.

---

## 6. What is a clustered index? <span class="study-question-id" data-study-id="sql-006" aria-hidden="true"></span>

A clustered index stores the table's row data at the leaf level of the index, in the order of its key. This gives SQL Server an efficient path to retrieve ranges of rows by that key. A table can have only one clustered index because its rows can have only one stored order.

```sql
-- This example table has no clustered index yet.
CREATE TABLE EmployeeArchive
(
    EmployeeId int NOT NULL,
    LastName varchar(100) NOT NULL
);

CREATE CLUSTERED INDEX IX_EmployeeArchive_EmployeeId
ON EmployeeArchive(EmployeeId);
```

Choose a clustered key that fits common lookups and range queries; changing it later can be expensive on a large table.

**Interview Answer:** A clustered index stores the table rows in key order, so a table can have only one.

---

## 7. What is a non-clustered index? <span class="study-question-id" data-study-id="sql-007" aria-hidden="true"></span>

A non-clustered index is a separate structure containing index keys and a locator that points to the matching table row. It can speed up searches and sorting without changing how the table's row data is stored. A table can have multiple non-clustered indexes.

```sql
CREATE NONCLUSTERED INDEX IX_Employees_LastName
ON Employees(LastName);
```

SQL Server can use this index to find employees by last name instead of checking every row.

**Interview Answer:** A non-clustered index is a separate lookup structure that points to table rows and can speed up searches.

---

## 8. Can a table have multiple clustered indexes? <span class="study-question-id" data-study-id="sql-008" aria-hidden="true"></span>

No. A table can have only one clustered index because the table's row data is stored at the leaf level of that index and can follow only one key order. You can create multiple non-clustered indexes for other search needs.

```sql
CREATE TABLE EmployeeArchive
(
    EmployeeId int NOT NULL,
    LastName varchar(100) NOT NULL
);

CREATE CLUSTERED INDEX IX_EmployeeArchive_EmployeeId
ON EmployeeArchive(EmployeeId);

CREATE NONCLUSTERED INDEX IX_EmployeeArchive_LastName
ON EmployeeArchive(LastName);
```

This table has one clustered index and one non-clustered index. A second clustered index on `EmployeeArchive` would fail.

**Interview Answer:** A table can have one clustered index, but it can have multiple non-clustered indexes.

---

## 9. What is a composite index? <span class="study-question-id" data-study-id="sql-009" aria-hidden="true"></span>

A composite index uses two or more columns as its key. The order of the columns matters: SQL Server can efficiently use the index starting from its leftmost key column.

```sql
CREATE INDEX IX_Employees_Department_Salary
ON Employees(DepartmentId, Salary);
```

This index can help a query filtering by `DepartmentId`, or by both department and salary. It is generally less useful for filtering only by `Salary` because salary is not the first key column.

**Interview Answer:** A composite index contains multiple key columns, and its column order affects which queries can use it well.

---

## 10. What is a covering index? <span class="study-question-id" data-study-id="sql-010" aria-hidden="true"></span>

A covering index contains all the columns a query needs, including its search and output columns. SQL Server can then return the result from the index without looking up the full table row.

```sql
CREATE INDEX IX_Employees_Department
ON Employees(DepartmentId)
INCLUDE (FirstName, LastName, Salary);
```

This may cover a query that filters by department and returns those three included columns. Do not include every column: larger indexes use more space and make writes slower.

**Interview Answer:** A covering index has all columns needed by a query, which can avoid extra table lookups.

---

## 11. What is the difference between DELETE, TRUNCATE, and DROP? <span class="study-question-id" data-study-id="sql-011" aria-hidden="true"></span>

| Command | What it removes | Can filter rows? | Other key behavior |
|---|---|---|---|
| `DELETE` | Rows | Yes, with `WHERE` | Fires delete triggers; identity value is not reset |
| `TRUNCATE TABLE` | All rows | No | Resets identity; does not fire delete triggers |
| `DROP TABLE` | The table and its data | No | Removes the table definition |

```sql
-- Choose one operation; these are alternatives.
DELETE FROM Employees WHERE DepartmentId = 4;
-- TRUNCATE TABLE Employees;
-- DROP TABLE Employees;
```

`DELETE` is for removing selected rows. `TRUNCATE` empties a table, while `DROP` removes the table itself. SQL Server can roll these operations back when they run inside a transaction.

**Interview Answer:** `DELETE` removes selected rows, `TRUNCATE` empties a table, and `DROP` removes the table itself.

---

## 12. What is the difference between WHERE and HAVING? <span class="study-question-id" data-study-id="sql-012" aria-hidden="true"></span>

| Clause | Filters | When it applies | Example use |
|---|---|---|---|
| `WHERE` | Individual rows | Before `GROUP BY` | Keep employees with salary over 30,000 |
| `HAVING` | Groups | After `GROUP BY` | Keep departments with at least five employees |

```sql
SELECT DepartmentId, COUNT(*) AS EmployeeCount
FROM Employees
WHERE Salary > 30000
GROUP BY DepartmentId
HAVING COUNT(*) >= 5;
```

This first excludes employees earning 30,000 or less, then keeps departments with at least five remaining employees.

**Interview Answer:** Use `WHERE` to filter rows before grouping and `HAVING` to filter grouped results.

---

## 13. What is the difference between UNION and UNION ALL? <span class="study-question-id" data-study-id="sql-013" aria-hidden="true"></span>

| Operator | Removes duplicate result rows? | When to use it |
|---|---:|---|
| `UNION` | Yes | When duplicates should appear only once |
| `UNION ALL` | No | When duplicates should stay; it also avoids duplicate-removal work |

Both queries must return the same number of columns with compatible data types.

```sql
SELECT Email FROM CurrentCustomers
UNION ALL
SELECT Email FROM ArchivedCustomers;
```

Use `UNION ALL` when duplicates are allowed or should be retained; it avoids the extra work needed to remove them.

**Interview Answer:** `UNION` removes duplicate rows; `UNION ALL` keeps them.

---

## 14. What are SQL joins? <span class="study-question-id" data-study-id="sql-014" aria-hidden="true"></span>

A join combines rows from two or more tables using a related column or condition. For example, employees and departments can be joined using `DepartmentId`.

```sql
SELECT e.FirstName, d.DepartmentName
FROM Employees AS e
JOIN Departments AS d ON d.DepartmentId = e.DepartmentId;
```

The join type determines whether rows without a match are included.

**Interview Answer:** A join combines related data from tables using a matching condition.

---

## 15. Explain INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN. <span class="study-question-id" data-study-id="sql-015" aria-hidden="true"></span>

| Join | Rows it keeps |
|---|---|
| `INNER JOIN` | Only rows with a match in both tables |
| `LEFT JOIN` | Every row from the table written before `LEFT JOIN`, plus matching rows from the other table |
| `RIGHT JOIN` | Every row from the table written after `RIGHT JOIN`, plus matching rows from the first table |
| `FULL OUTER JOIN` | Every row from both tables; unmatched columns are `NULL` |

```sql
SELECT e.EmployeeId, d.DepartmentName
FROM Employees AS e
LEFT JOIN Departments AS d ON d.DepartmentId = e.DepartmentId;
```

This returns every employee, even when there is no matching department. The department columns are `NULL` when no department matches.

The same result can be written with `RIGHT JOIN` by swapping the table order:

```sql
SELECT e.EmployeeId, d.DepartmentName
FROM Departments AS d
RIGHT JOIN Employees AS e ON d.DepartmentId = e.DepartmentId;
```

So `Employees LEFT JOIN Departments` and `Departments RIGHT JOIN Employees` both keep all employees. Many teams prefer `LEFT JOIN` because its table order is easier to follow.

**Interview Answer:** The join type controls which unmatched rows are kept: both sides for `FULL`, one side for `LEFT` or `RIGHT`, and only matches for `INNER`.

---

## 16. What is a self join? <span class="study-question-id" data-study-id="sql-016" aria-hidden="true"></span>

A self join joins a table to itself. It is useful when rows in the table refer to other rows in that same table, such as employees and their managers. This example uses the `ManagerId` column; different aliases distinguish the employee and manager rows.

```sql
SELECT employee.FirstName AS Employee,
       manager.FirstName AS Manager
FROM Employees AS employee
LEFT JOIN Employees AS manager
    ON manager.EmployeeId = employee.ManagerId;
```

Each employee row is matched with another employee row that represents the manager.

**Interview Answer:** A self join uses one table twice to compare or connect rows within that table.

---

## 17. What is a cross join? <span class="study-question-id" data-study-id="sql-017" aria-hidden="true"></span>

A `CROSS JOIN` returns every possible pair of rows from two tables. If one table has 4 rows and the other has 3, the result has 12 rows. This example assumes there is also a `Shifts` table with a `ShiftName` column.

```sql
SELECT d.DepartmentName, s.ShiftName
FROM Departments AS d
CROSS JOIN Shifts AS s;
```

This can be useful for generating all department and shift combinations. Be careful: the result grows by multiplying the row counts.

**Interview Answer:** A cross join creates every combination of rows from the two input tables.

---

## 18. What is a subquery? <span class="study-question-id" data-study-id="sql-018" aria-hidden="true"></span>

A subquery is a query nested inside another SQL statement. It can return a value, a list of values, or rows used by the outer query.

```sql
SELECT EmployeeId, FirstName, Salary
FROM Employees
WHERE Salary > (SELECT AVG(Salary) FROM Employees);
```

The inner query calculates the average salary. The outer query returns employees paid more than that average.

**Interview Answer:** A subquery is a query inside another query whose result is used by the outer query.

---

## 19. What is a correlated subquery? <span class="study-question-id" data-study-id="sql-019" aria-hidden="true"></span>

A correlated subquery refers to a value from the outer query. Logically, it is evaluated for each outer row, though SQL Server may optimize how it runs.

```sql
SELECT e.EmployeeId, e.FirstName, e.Salary
FROM Employees AS e
WHERE e.Salary >
(
    SELECT AVG(other.Salary)
    FROM Employees AS other
    WHERE other.DepartmentId = e.DepartmentId
);
```

The inner query uses the current employee's department to calculate that department's average salary.

**Interview Answer:** A correlated subquery uses a value from the outer query to decide its result.

---

## 20. What is a CTE? <span class="study-question-id" data-study-id="sql-020" aria-hidden="true"></span>

A common table expression (CTE) is a temporary name for a query result, declared with `WITH`. The next statement can use that name, but the CTE does not create a stored table. Think of it as giving one part of a query a readable name.

```sql
WITH HighEarners AS
(
    SELECT EmployeeId, FirstName, Salary
    FROM Employees
    WHERE Salary >= 80000
)
SELECT * FROM HighEarners;
```

Here, `HighEarners` names the filtered query. The `SELECT` immediately after the CTE reads its rows.

**Interview Answer:** A CTE is a named query expression used by one following statement to make SQL easier to organize.

---

## 21. What is a temporary table? <span class="study-question-id" data-study-id="sql-021" aria-hidden="true"></span>

A temporary table stores rows temporarily in `tempdb`. A local temporary table starts with `#` and is generally available only to the current session (and its nested procedures). It can be indexed and used by multiple statements while it exists.

```sql
CREATE TABLE #HighEarners
(
    EmployeeId int PRIMARY KEY,
    Salary decimal(12, 2)
);

INSERT INTO #HighEarners
SELECT EmployeeId, Salary FROM Employees WHERE Salary >= 80000;
```

SQL Server removes a local temporary table when its session ends, or it can be dropped explicitly.

**Interview Answer:** A temporary table holds intermediate rows in `tempdb` for use during a session or procedure.

---

## 22. What is the difference between a CTE and a temporary table? <span class="study-question-id" data-study-id="sql-022" aria-hidden="true"></span>

| Feature | CTE | Temporary table |
|---|---|---|
| How it is created | `WITH Name AS (...)` | `CREATE TABLE #Name (...)` |
| How long it is available | For the one statement immediately after it | For multiple statements in the session or procedure |
| Stores its own rows | No; it names a query | Yes; rows are held in `tempdb` |
| Can add indexes | No separate table to index | Yes |

```sql
WITH DepartmentTotals AS
(
    SELECT DepartmentId, COUNT(*) AS EmployeeCount
    FROM Employees
    GROUP BY DepartmentId
)
SELECT * FROM DepartmentTotals;
```

Use a CTE to make one query easier to read. Use a temporary table when later statements need to reuse or index the intermediate rows.

**Interview Answer:** A CTE is a one-statement query expression; a temporary table stores rows that later statements can reuse.

---

## 23. What is a view? <span class="study-question-id" data-study-id="sql-023" aria-hidden="true"></span>

A view is a named `SELECT` query saved in the database. A normal view stores the query text, not a separate copy of the result rows. When you query the view, SQL Server runs the underlying query against its tables.

```sql
CREATE VIEW dbo.ActiveEmployees AS
SELECT EmployeeId, FirstName, DepartmentId
FROM dbo.Employees
WHERE IsActive = 1;
```

The application can select from `dbo.ActiveEmployees` like a table. This gives a reusable name to the query and can help control which columns users can access.

**Interview Answer:** A view is a saved query that can be queried like a table; a normal view does not store its result rows.

---

## 24. What is an indexed view? <span class="study-question-id" data-study-id="sql-024" aria-hidden="true"></span>

An indexed view is a view with a unique clustered index. SQL Server stores the view's result in that index and maintains it as the underlying tables change. This can speed up some repeated aggregate or join queries, but adds storage and write overhead and has specific creation requirements.

```sql
SET ANSI_NULLS ON;
SET ANSI_PADDING ON;
SET ANSI_WARNINGS ON;
SET ARITHABORT ON;
SET CONCAT_NULL_YIELDS_NULL ON;
SET QUOTED_IDENTIFIER ON;
SET NUMERIC_ROUNDABORT OFF;
GO

CREATE VIEW dbo.DepartmentEmployeeCounts
WITH SCHEMABINDING AS
SELECT DepartmentId, COUNT_BIG(*) AS EmployeeCount
FROM dbo.Employees
GROUP BY DepartmentId;
GO

CREATE UNIQUE CLUSTERED INDEX IX_DepartmentEmployeeCounts
ON dbo.DepartmentEmployeeCounts(DepartmentId);
```

The unique clustered index stores the view result. Indexed views have additional SQL Server requirements, so review those settings and restrictions before using one.

**Interview Answer:** An indexed view stores its result in a unique clustered index, which can speed up reads but adds update cost.

---

## 25. What is a stored procedure? <span class="study-question-id" data-study-id="sql-025" aria-hidden="true"></span>

A stored procedure is a named set of T-SQL statements saved in SQL Server. You call it with `EXEC`; it can accept input parameters, run several database operations, and return rows or output values.

```sql
CREATE PROCEDURE dbo.GetEmployeesByDepartment
    @DepartmentId int
AS
BEGIN
    SELECT EmployeeId, FirstName, Salary
    FROM Employees
    WHERE DepartmentId = @DepartmentId;
END;
GO
```

Call it with `EXEC dbo.GetEmployeesByDepartment @DepartmentId = 2;`. The parameter supplies the department to search for.

**Interview Answer:** A stored procedure is a saved, named T-SQL routine that can accept parameters and perform database operations.

---

## 26. What is the difference between a stored procedure and a function? <span class="study-question-id" data-study-id="sql-026" aria-hidden="true"></span>

| Feature | Stored procedure | Function |
|---|---|---|
| How it is called | With `EXEC` | In an expression or `FROM` clause, depending on its type |
| What it returns | Result sets and/or output parameters | One scalar value or a table |
| Common purpose | Run a database task, possibly with several statements | Reuse a calculation or table query inside another query |
| Restrictions | Can perform a wider range of operations | Has limits on side effects and allowed operations |

The scalar function below returns one value for each input salary.

```sql
CREATE FUNCTION dbo.AddTen(@Value decimal(12, 2))
RETURNS decimal(12, 2)
AS
BEGIN
    RETURN @Value + 10;
END;
GO

SELECT EmployeeId, dbo.AddTen(Salary) AS SalaryPlusTen
FROM Employees;
```

Use a function when you need a value or table inside a query. Use a procedure when you need to run a database task.

**Interview Answer:** Procedures are called with `EXEC`; functions return a value or table and can be used in queries, with more restrictions.

---

## 27. What is a trigger? <span class="study-question-id" data-study-id="sql-027" aria-hidden="true"></span>

A trigger is a stored routine SQL Server runs automatically when a specified event happens. DML triggers respond to `INSERT`, `UPDATE`, or `DELETE` on a table or view. An `AFTER` trigger runs after the change; an `INSTEAD OF` trigger runs in its place. SQL Server also supports DDL triggers for schema changes and logon triggers for login events. A DML trigger runs inside the statement's transaction, so an error can roll the change back.

```sql
CREATE TABLE dbo.EmployeeAudit
(
    EmployeeId int NOT NULL,
    ChangedAt datetime2 NOT NULL
);
GO

CREATE TRIGGER dbo.LogEmployeeUpdates
ON dbo.Employees
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO dbo.EmployeeAudit(EmployeeId, ChangedAt)
    SELECT EmployeeId, SYSUTCDATETIME()
    FROM inserted;
END;
```

SQL Server provides these row sets to DML triggers:

| Operation | `inserted` contains | `deleted` contains |
|---|---|---|
| `INSERT` | New rows | No rows |
| `UPDATE` | New versions of rows | Old versions of rows |
| `DELETE` | No rows | Deleted rows |

These are row sets, not single records: one statement can change many rows, so trigger code must handle all of them. Keep trigger work small because it runs during the original database operation.

**Interview Answer:** A trigger runs automatically after or instead of a matching database change. DML triggers get affected rows through `inserted` and `deleted`, and must handle every row in those sets.

---

## 28. What is a transaction? <span class="study-question-id" data-study-id="sql-028" aria-hidden="true"></span>

A transaction groups one or more database operations into a single unit. The goal is to commit all of them together or roll them back so partial changes are not left behind.

```sql
BEGIN TRANSACTION;

UPDATE Accounts SET Balance = Balance - 100 WHERE AccountId = 1;
UPDATE Accounts SET Balance = Balance + 100 WHERE AccountId = 2;

COMMIT TRANSACTION;
```

For a real transfer, check that both accounts exist and handle errors by rolling back.

**Interview Answer:** A transaction groups database changes so they can be committed together or rolled back.

---

## 29. Explain ACID properties. <span class="study-question-id" data-study-id="sql-029" aria-hidden="true"></span>

ACID describes four properties that help transactions keep data reliable:

Suppose account A has $500 and account B has $200. We transfer $100 from A to B, so the correct final balances are $400 and $300.

| Property | Meaning | What it means in this transfer |
|---|---|---|
| **Atomicity** | All steps succeed, or all are undone. | If the credit to B fails after the debit from A, the transaction is rolled back. A stays at $500 and B stays at $200. |
| **Consistency** | The transaction starts and ends with the data rules satisfied. | A valid transfer keeps the total at $700 and does not let A's balance go below $0. |
| **Isolation** | Other transactions do not read unfinished changes, according to the isolation level. | Under `READ COMMITTED`, another transaction cannot read the uncommitted $400 balance for A. It reads committed data. |
| **Durability** | A committed change remains saved after SQL Server confirms success. | After the transfer commits, SQL Server keeps A=$400 and B=$300 even if the server restarts. |

**Interview Answer:** ACID means Atomicity, Consistency, Isolation, and Durability. For a transfer, it means both balance updates happen together, leave valid balances, hide unfinished changes from other transactions, and stay saved after commit.

---

## 30. What is the difference between COMMIT and ROLLBACK? <span class="study-question-id" data-study-id="sql-030" aria-hidden="true"></span>

| Command | Result |
|---|---|
| `COMMIT` | Keeps the transaction's changes |
| `ROLLBACK` | Cancels the transaction's uncommitted changes |

```sql
BEGIN TRANSACTION;
UPDATE Employees SET Salary = Salary + 1000 WHERE EmployeeId = 10;

-- Keep the change:
COMMIT TRANSACTION;
-- Or cancel it instead:
-- ROLLBACK TRANSACTION;
```

Choose one outcome based on whether the complete operation succeeded.

**Interview Answer:** `COMMIT` keeps a transaction's changes; `ROLLBACK` cancels its uncommitted changes.

---

## 31. What is a deadlock? <span class="study-question-id" data-study-id="sql-031" aria-hidden="true"></span>

A deadlock happens when transactions are waiting on resources held by each other, so none can continue. SQL Server detects the cycle automatically, chooses one transaction as the victim, and rolls back that entire transaction. The other transaction can then continue.

```text
Transaction A holds row 1 and waits for row 2.
Transaction B holds row 2 and waits for row 1.
```

The victim application receives SQL Server error 1205. SQL Server does not normally retry the victim's work for the application; the application can retry the whole transaction if it is safe. Reduce deadlocks by keeping transactions short and accessing resources in a consistent order.

**Interview Answer:** SQL Server detects a deadlock, rolls back one victim transaction, and lets the other continue. The application receives error 1205 and may retry the whole transaction if safe.

---

## 32. What is database normalization? <span class="study-question-id" data-study-id="sql-032" aria-hidden="true"></span>

Normalization is the process of structuring relational tables to reduce repeated data and prevent insert, update, and delete anomalies. It separates facts into related tables connected by keys.

For example, store each department name once in `Departments`. `Employees` stores only `DepartmentId`, so changing a department name requires one update instead of updating every employee row.

**Interview Answer:** Normalization organizes data into related tables to reduce duplication and prevent inconsistent changes.

---

## 33. Explain 1NF, 2NF, and 3NF. <span class="study-question-id" data-study-id="sql-033" aria-hidden="true"></span>

The normal forms are steps for arranging table columns so each fact is stored in the right place.

### 1NF: one value in each cell

Each cell contains one value. Do not put a list of phone numbers into one column.

Before 1NF:

| EmployeeId | PhoneNumbers |
|---:|---|
| 1 | 111-1111, 222-2222 |

After 1NF, store one phone number per row in a related table:

| EmployeeId | PhoneNumber |
|---:|---|
| 1 | 111-1111 |
| 1 | 222-2222 |

### 2NF: depend on the whole key

The table must be in 1NF, and each non-key column must depend on the whole primary key. This rule matters when the primary key has multiple columns.

Suppose `OrderItems` has the composite key `(OrderId, ProductId)`. Here is the repeated information:

| OrderId | ProductId | OrderDate | ProductName | Quantity |
|---:|---:|---|---|---:|
| 1001 | 10 | 2026-12-10 | Keyboard | 2 |
| 1001 | 11 | 2026-12-10 | Mouse | 1 |

`OrderDate` depends only on `OrderId`, and `ProductName` depends only on `ProductId`; neither depends on the whole key. Move those columns out:

- `Orders(OrderId, OrderDate)`
- `Products(ProductId, ProductName)`
- `OrderItems(OrderId, ProductId, Quantity)`

`Quantity` stays in `OrderItems` because it describes that product on that particular order.

### 3NF: depend only on the key

The table must be in 2NF, and a non-key column must not depend on another non-key column.

Before 3NF, an employee table might repeat the same department name on every employee row:

| EmployeeId | EmployeeName | DepartmentId | DepartmentName |
|---:|---|---:|---|
| 1 | Asha | 10 | Sales |
| 2 | Ravi | 10 | Sales |
| 3 | Maya | 20 | Support |

`EmployeeId` identifies the employee and their `DepartmentId`; `DepartmentId` identifies `DepartmentName`. The name therefore depends on another non-key column. Move it to its own table:

`Employees`:

| EmployeeId | EmployeeName | DepartmentId |
|---:|---|---:|
| 1 | Asha | 10 |
| 2 | Ravi | 10 |
| 3 | Maya | 20 |

`Departments`:

| DepartmentId | DepartmentName |
|---:|---|
| 10 | Sales |
| 20 | Support |

Now the department name is stored once and depends on the department's key.

**Interview Answer:** 1NF removes lists from cells. 2NF removes columns that depend on only part of a composite key. 3NF moves columns that depend on another non-key column into their own table.

---

## 34. What is denormalization? <span class="study-question-id" data-study-id="sql-034" aria-hidden="true"></span>

Denormalization intentionally stores some repeated or precomputed data to make reads simpler or faster. It can reduce joins, but it uses more storage and creates a responsibility to keep repeated values in sync.

```sql
-- This creates a stored summary table from the current employee data.
SELECT DepartmentId, COUNT(*) AS EmployeeCount
INTO DepartmentSummary
FROM Employees
GROUP BY DepartmentId;
```

Only denormalize after measuring a read-performance need and deciding how the stored summary will be updated.

**Interview Answer:** Denormalization adds planned duplication or summaries to improve reads, with extra work to keep the data consistent.

---

## 35. What is a query execution plan? <span class="study-question-id" data-study-id="sql-035" aria-hidden="true"></span>

A query execution plan shows the operations SQL Server expects, or actually uses, to run a query. It can show scans, seeks, joins, sorts, and estimated or actual row counts. The actual plan includes runtime information from an execution.

```sql
-- In SQL Server Management Studio, enable the Actual Execution Plan,
-- then run a query such as:
SELECT EmployeeId, Salary
FROM Employees
WHERE DepartmentId = 2;
```

Use the plan together with timing and reads to find expensive steps; do not assume that one operator alone proves a query is slow.

**Interview Answer:** An execution plan shows how SQL Server runs a query and helps identify costly operations.

---
