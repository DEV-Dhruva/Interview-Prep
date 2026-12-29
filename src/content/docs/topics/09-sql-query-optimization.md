---
title: 'SQL Query Optimization - Resume-Based Questions'
---

## 1. You mentioned optimizing stored procedures. What exactly did you optimize? <span class="study-question-id" data-study-id="sqlo-001" aria-hidden="true"></span>

For example, let's say a page loads recent orders for one customer. Its stored procedure filters by `CustomerId` and `CreatedAt`, but the plan scans many rows. A possible index for that query is:

```sql
CREATE INDEX IX_Orders_CustomerId_CreatedAt
ON dbo.Orders(CustomerId, CreatedAt DESC)
INCLUDE (OrderId, Status, Total);
```

**Interview Answer (example):** Let's say I optimized the stored procedure behind a recent-orders page. It filtered orders by customer and date, but the execution plan showed it reading more rows than needed. I tested a nonclustered index on `CustomerId` and `CreatedAt`, including the columns the page returned. I compared the actual plan and logical reads before and after, and checked that the results stayed the same. The change improved the query and page load time.

---

## 2. How do you identify a slow-running SQL query? <span class="study-question-id" data-study-id="sqlo-002" aria-hidden="true"></span>

Start with evidence from the affected page or operation. Find the SQL statements it runs, measure their duration and frequency, and check logical reads, CPU time, and waits. SQL Server Query Store can help compare query performance over time. Extended Events can capture slow statements and related details.

```sql
SET STATISTICS IO ON;
SET STATISTICS TIME ON;

SELECT EmployeeId, FirstName, Salary
FROM Employees
WHERE DepartmentId = 2;

SET STATISTICS IO OFF;
SET STATISTICS TIME OFF;
```

Do not assume the longest-looking query is the problem. Compare measurements using representative data and parameters.

**Interview Answer:** I start by tracing the slow page or operation to the SQL it runs. Then I measure duration, logical reads, CPU, and waits, and use Query Store or monitoring to confirm which query is the bottleneck.

---

## 3. How do you analyze an execution plan? <span class="study-question-id" data-study-id="sqlo-003" aria-hidden="true"></span>

An execution plan shows how SQL Server expects to run a query. An actual execution plan also includes information from the run, such as actual row counts. Compare estimated and actual rows, then look at scans, seeks, joins, sorts, key lookups, spills, and warnings.

```sql
-- In SQL Server Management Studio, enable Include Actual Execution Plan,
-- then execute the query.
SELECT EmployeeId, FirstName, Salary
FROM Employees
WHERE DepartmentId = 2;
```

An operator with a high displayed cost is a clue, not proof by itself. Use the plan with elapsed time, logical reads, and the query's real workload.

**Interview Answer:** I inspect the actual execution plan and compare estimated rows with actual rows. I look for costly reads, joins, sorts, key lookups, and spills, then confirm the issue with timing and read measurements.

---

## 4. What is an index seek versus an index scan? <span class="study-question-id" data-study-id="sqlo-004" aria-hidden="true"></span>

An **index seek** navigates an index to find a matching key range. An **index scan** reads many or all leaf pages in an index. A scan is not always bad: it can be efficient when a query needs a large share of the rows or when the table is small.

```sql
-- An index beginning with DepartmentId may help this selective filter.
SELECT EmployeeId, FirstName
FROM Employees
WHERE DepartmentId = 2;
```

Check how many rows are needed and how much data the operator reads. Do not change a query just to replace every scan with a seek.

**Interview Answer:** I use an index seek when SQL Server can navigate directly to a selective key range. A scan reads many or all index pages, which can still be the right choice when the query needs many rows. I judge the plan by the work it does, not by the operator name alone.

---

## 5. What is a table scan? <span class="study-question-id" data-study-id="sqlo-005" aria-hidden="true"></span>

A table scan reads every data page in a heap, which is a table without a clustered index. For a table with a clustered index, the similar operation is called a clustered index scan. SQL Server may choose a scan when many rows are needed or when no useful selective index exists.

```sql
SELECT EmployeeId, FirstName
FROM Employees;
```

This query asks for every employee, so reading all rows may be the right plan. A scan becomes concerning when a query needs only a few rows but reads a large table to find them.

**Interview Answer:** I understand a table scan as reading all pages in a heap; for a clustered table, the similar operator is a clustered index scan. I check whether the query needs most rows or only a few before deciding whether the scan is a problem.

---

## 6. How do indexes improve query performance? <span class="study-question-id" data-study-id="sqlo-006" aria-hidden="true"></span>

An index stores key values in an ordered structure with references to the corresponding rows. SQL Server can use it to find filtered rows or return rows in a useful order without reading the whole table. Included columns can sometimes cover a query and avoid extra row lookups.

```sql
CREATE INDEX IX_Employees_DepartmentId
ON Employees(DepartmentId)
INCLUDE (FirstName, Salary);
```

This index may help queries that filter by `DepartmentId` and return `FirstName` and `Salary`. Confirm that the index matches real queries and improves measured performance.

**Interview Answer:** I choose indexes based on common filters, joins, and ordering. I check whether a proposed index can reduce reads or cover the query, then measure the query and write workload after the change.

---

## 7. Can indexes reduce performance? Why? <span class="study-question-id" data-study-id="sqlo-007" aria-hidden="true"></span>

Yes. Every additional index takes storage and must be maintained when rows are inserted, updated, or deleted. Too many or poorly chosen indexes can slow writes, increase maintenance work, and give the optimizer more choices that do not help the workload.

For example, an index on a column that is rarely searched may add write cost without speeding up useful queries. Review usage and workload before adding an index, and remove unused indexes only after confirming they are not needed for occasional or critical operations.

**Interview Answer:** I balance read benefits against write and storage costs. Since indexes must be maintained when data changes, I avoid adding them without a measured query need and review whether existing indexes are useful.

---

## 8. What is index fragmentation? <span class="study-question-id" data-study-id="sqlo-008" aria-hidden="true"></span>

Index fragmentation describes how index pages are arranged relative to their logical key order. Page splits and changes can leave pages less sequential or less full. This can affect large range scans, but a fragmentation percentage alone does not prove that maintenance will help.

```sql
SELECT index_id,
       avg_fragmentation_in_percent,
       page_count
FROM sys.dm_db_index_physical_stats
    (DB_ID(), OBJECT_ID('dbo.Employees'), NULL, NULL, 'SAMPLED');
```

Consider the index size, scan workload, page density, and maintenance cost before reorganizing or rebuilding. Rebuilding every index on a schedule without checking impact can waste resources.

**Interview Answer:** I check fragmentation together with index size, page density, and the workload. I reorganize or rebuild only when measurements show maintenance is likely to help, because that work also uses system resources.

---

## 9. How do you identify missing indexes? <span class="study-question-id" data-study-id="sqlo-009" aria-hidden="true"></span>

Use actual execution plans, Query Store, and workload measurements to find expensive queries that repeatedly filter, join, or sort on columns not well served by current indexes. SQL Server can show missing-index suggestions, but these are starting points, not instructions to apply blindly.

Before adding an index, check existing indexes and their leading columns. Consider which columns are keys and which can be included, then test the proposed index against representative queries and write workload.

**Interview Answer:** I look for repeated expensive queries in plans and workload history, then review SQL Server's missing-index suggestions alongside existing indexes. I test a candidate index and keep it only if it improves the workload.

---

## 10. What is a SARGable query? <span class="study-question-id" data-study-id="sqlo-010" aria-hidden="true"></span>

A SARGable condition is a `WHERE` condition SQL Server can use to search an index efficiently. In simple terms, keep the table column by itself on one side of the comparison. If we run a function on that column, SQL Server may have to calculate a value for many rows before it can compare them.

```sql
DECLARE @TargetDate date = '2026-12-27';

-- SARGable: compare the stored timestamp to the day's start and end.
SELECT EmployeeId, CreatedAt
FROM Employees
WHERE CreatedAt >= @TargetDate
  AND CreatedAt < DATEADD(day, 1, @TargetDate);

-- Less index-friendly: run a function on CreatedAt for each row.
SELECT EmployeeId, CreatedAt
FROM Employees
WHERE CAST(CreatedAt AS date) = @TargetDate;
```

Both queries look for records created on December 27, 2026. The first gives SQL Server a clear range to search in an index on `CreatedAt`. The second applies `CAST` to the column, which can make that search less efficient. This matters most when the table has many rows.

**Interview Answer:** I write SARGable filters by comparing the indexed column directly with a value or range. For a date search, I use start and end times instead of applying a function to every stored timestamp.

---

## 11. Why should we avoid `SELECT *`? <span class="study-question-id" data-study-id="sqlo-011" aria-hidden="true"></span>

`SELECT *` returns every column, even when the application needs only a few. This can increase data read from disk, network traffic, memory use, and the chance of extra lookups. It also makes the result depend on the table's current column list.

```sql
-- Prefer listing the fields the page uses.
SELECT EmployeeId, FirstName, DepartmentId
FROM Employees
WHERE DepartmentId = @DepartmentId;
```

Explicit columns make the query's needs clear and can help an index cover it. Use all columns only when the operation truly needs them.

**Interview Answer:** I list only the columns the application needs instead of using `SELECT *`. That can reduce reads, network traffic, and memory use, and can help an index cover the query.

---

## 12. What is parameter sniffing? <span class="study-question-id" data-study-id="sqlo-012" aria-hidden="true"></span>

When SQL Server compiles a parameterized query or stored procedure, it can use the current parameter values to estimate row counts and choose a plan. This is parameter sniffing. If later parameter values have very different data distributions, the cached plan may work well for one value and poorly for another.

First check the actual plan, parameter values, and Query Store history. Possible options include updating statistics, changing the query or indexes, using `OPTION (RECOMPILE)` for a suitable statement, or choosing a plan strategy for the workload. Each option has trade-offs; do not add recompilation without measuring its compile cost.

**Interview Answer:** If the same procedure performs differently for different parameter values, I check for parameter sniffing. I compare plans and row counts for those values, then choose a remedy only after measuring its trade-offs.

---

## 13. How do you optimize a stored procedure? <span class="study-question-id" data-study-id="sqlo-013" aria-hidden="true"></span>

Start by finding which statement is slow and measuring it with realistic parameters. Inspect its actual execution plan, reads, duration, and row estimates. Then check filters, joins, indexes, returned columns, and whether parameter values have very different data volumes.

Avoid unnecessary work such as reading unused columns, repeating the same query, or using row-by-row processing when a set-based statement fits. Test each change with representative data and compare the result. Keep correctness and transaction behavior unchanged.

**Interview Answer:** I first identify and measure the slow statement with realistic parameters. Then I inspect its plan, reads, filters, joins, and indexes, make one change at a time, and compare performance and correctness.

---

## 14. How do you optimize queries involving multiple joins? <span class="study-question-id" data-study-id="sqlo-014" aria-hidden="true"></span>

First verify each join condition and confirm that the query returns the intended number of rows; an incorrect join can multiply results. Then inspect the execution plan and row estimates. Make sure join and filter columns have suitable indexes, apply selective filters in the database, and return only needed columns.

SQL Server chooses join order and join algorithms based on its estimates. Avoid forcing join order or adding hints until measurements show the optimizer's choice is a real problem.

**Interview Answer:** I check that each join condition is correct and that the query is not multiplying rows unexpectedly. Then I review row estimates and the actual plan, check indexes on join and filter columns, and avoid hints unless evidence supports them.

---

## 15. How do you handle large datasets? <span class="study-question-id" data-study-id="sqlo-015" aria-hidden="true"></span>

Do not load an entire large table into application memory when only part is needed. Filter and project in SQL, return results in pages or batches, and use an order that makes page boundaries stable. For deep paging, keyset pagination can avoid repeatedly skipping many earlier rows.

```sql
-- Continue after the last EmployeeId from the previous page.
SELECT TOP (100) EmployeeId, FirstName, Salary
FROM Employees
WHERE EmployeeId > @LastEmployeeId
ORDER BY EmployeeId;
```

Use indexes that support the filter and order. Consider partitioning or archiving only when the data volume and maintenance needs justify them.

**Interview Answer:** I filter and page in SQL, return only the needed columns, and process large results in batches. For deep pages, I use keyset pagination when a stable indexed ordering is available.

---

## 16. How do you avoid unnecessary database calls from an application? <span class="study-question-id" data-study-id="sqlo-016" aria-hidden="true"></span>

Look for N+1 queries, repeated requests for the same data, and calls that fetch more rows than the page needs. Use a join or batch query when it is clearer, project into a response type, and cache stable data when its freshness rules allow it.

With EF Core, eager loading or projection can replace repeated navigation queries. Do not solve every extra call by making one huge query; measure the resulting SQL and returned data too.

**Interview Answer:** I look for N+1 queries and repeated requests first. I use projection, batching, or caching where appropriate, then check that the new query does not return too much data.

---

## 17. What is connection pooling? <span class="study-question-id" data-study-id="sqlo-017" aria-hidden="true"></span>

Connection pooling reuses physical database connections across application requests instead of opening a brand-new physical connection each time. In .NET SQL clients, pooling is commonly managed by the client provider and grouped by connection string.

```csharp
await using var connection = new SqlConnection(connectionString);
await connection.OpenAsync();
// Use the connection, then dispose it so it can return to the pool.
```

Dispose connections promptly; disposing a pooled connection usually returns it to the pool. Do not keep a connection open for the lifetime of the application.

**Interview Answer:** I open a database connection when I need it and dispose it when the work is done. The .NET SQL client can return the physical connection to its pool for reuse, which avoids holding connections open unnecessarily.

---

## 18. How do you reduce page load time caused by database queries? <span class="study-question-id" data-study-id="sqlo-018" aria-hidden="true"></span>

Measure the page's database calls and find which ones dominate its response time. Reduce unnecessary round trips, return only the fields and rows the page needs, use pagination for long lists, and improve slow filters or joins with suitable indexes.

Also check repeated calls, blocking, and whether unrelated requests are being awaited serially. Cache data only when its update and freshness requirements allow it. Compare page and query timings before and after the change.

**Interview Answer:** I measure the page's database calls, reduce unnecessary round trips and returned data, then tune the slow query or index. I compare page timings afterward to confirm the user-facing page improved.

---

## 19. How do you identify whether a performance issue is from the application or database? <span class="study-question-id" data-study-id="sqlo-019" aria-hidden="true"></span>

Measure the full request and its parts separately: application processing, each database call, and external service calls. Add correlated logs or traces so a slow page can be matched to its SQL. Check database duration, reads, waits, blocking, and CPU alongside application CPU, thread or connection waits, and network time.

If SQL execution is quick but the request remains slow, investigate application work, repeated calls, serialization, or external services. If one SQL statement dominates, inspect its plan and database waits.

**Interview Answer:** I trace a request end to end and compare time spent in application code, SQL, and external calls. I then focus on the layer whose measurements account for the delay.

---

## 20. Explain one real example of SQL optimization from your project. <span class="study-question-id" data-study-id="sqlo-020" aria-hidden="true"></span>

For example, let's say a recent-orders page took about 1.6 seconds because its procedure read many rows while filtering by customer and date. A nonclustered index on `(CustomerId, CreatedAt DESC)` with `OrderId`, `Status`, and `Total` included could support that filter and sort. Suppose the query then took about 400 milliseconds and used far fewer logical reads.

**Interview Answer (example):** One task was improving a stored procedure used by a recent-orders page. The query filtered by customer and date, but it read many rows. I tested a nonclustered index on `CustomerId` and `CreatedAt`, including the columns needed by the page. I compared the actual plan, logical reads, and response time using the same inputs, and confirmed the results were unchanged. In this example, the query improved from about 1.6 seconds to about 400 milliseconds.

The procedure, index, and timings are example details; use them only if they match your actual project.
