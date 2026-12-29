---
title: 'SQL Server Practical Questions'
---

These solutions use SQL Server T-SQL. Employee examples assume `Employees(EmployeeId, FirstName, LastName, DepartmentId, Salary, CreatedAt)`. The question numbers match the SQL Server section in the question bank.

## 36. Write a query to find the second-highest salary <span class="study-question-id" data-study-id="sqlp-001" aria-hidden="true"></span>

**Question:** Find the second-highest distinct salary in the `Employees` table.

**Solution:**

```sql
SELECT MAX(Salary) AS SecondHighestSalary
FROM Employees
WHERE Salary < (SELECT MAX(Salary) FROM Employees);
```

**Explanation:**
- The inner query finds the highest salary.
- The outer query finds the largest salary below it.
- If there are fewer than two distinct salaries, the result is `NULL`.

---

## 37. Find the highest salary department-wise <span class="study-question-id" data-study-id="sqlp-002" aria-hidden="true"></span>

**Question:** Return the highest salary in each department, including departments with no employees.

**Solution:**

```sql
SELECT d.DepartmentId,
       d.DepartmentName,
       MAX(e.Salary) AS HighestSalary
FROM Departments AS d
LEFT JOIN Employees AS e ON e.DepartmentId = d.DepartmentId
GROUP BY d.DepartmentId, d.DepartmentName;
```

**Explanation:**
- `GROUP BY` creates one group for each department.
- `MAX` returns the largest salary in each group.
- `LEFT JOIN` keeps departments that have no employees; their salary result is `NULL`.

---

## 38. Find duplicate records in a table <span class="study-question-id" data-study-id="sqlp-003" aria-hidden="true"></span>

**Question:** Find employees with the same first name, last name, and department.

**Solution:**

```sql
SELECT FirstName,
       LastName,
       DepartmentId,
       COUNT(*) AS DuplicateCount
FROM Employees
GROUP BY FirstName, LastName, DepartmentId
HAVING COUNT(*) > 1;
```

**Explanation:**
- The chosen columns define what counts as a duplicate in this example.
- `GROUP BY` combines rows with the same values.
- `HAVING COUNT(*) > 1` returns only repeated groups.

---

## 39. Delete duplicate records while keeping one record <span class="study-question-id" data-study-id="sqlp-004" aria-hidden="true"></span>

**Question:** Remove duplicate employees based on first name, last name, and department, keeping the row with the lowest `EmployeeId`.

**Solution:**

```sql
WITH RankedEmployees AS
(
    SELECT EmployeeId,
           ROW_NUMBER() OVER
           (
               PARTITION BY FirstName, LastName, DepartmentId
               ORDER BY EmployeeId
           ) AS RowNum
    FROM Employees
)
DELETE FROM RankedEmployees
WHERE RowNum > 1;
```

**Explanation:**
- `PARTITION BY` creates a group for each matching name and department.
- `ROW_NUMBER()` numbers rows in each group by `EmployeeId`.
- The first row is kept; rows numbered 2 or higher are deleted.
- Check the ranked rows before deleting and run cleanup in a controlled transaction.

---

## 40. Find employees who do not belong to any department <span class="study-question-id" data-study-id="sqlp-005" aria-hidden="true"></span>

**Question:** Return employees with no matching department, including employees whose `DepartmentId` is `NULL`.

**Solution:**

```sql
SELECT e.EmployeeId, e.FirstName, e.DepartmentId
FROM Employees AS e
LEFT JOIN Departments AS d ON d.DepartmentId = e.DepartmentId
WHERE d.DepartmentId IS NULL;
```

**Explanation:**
- `LEFT JOIN` keeps all employees.
- When there is no matching department, the department columns are `NULL`.
- The `WHERE` clause keeps only those unmatched employees.

---

## 41. Find the top 3 highest-paid employees in each department <span class="study-question-id" data-study-id="sqlp-006" aria-hidden="true"></span>

**Question:** Return up to three employees per department, ordered by salary from highest to lowest.

**Solution:**

```sql
WITH RankedEmployees AS
(
    SELECT EmployeeId,
           FirstName,
           DepartmentId,
           Salary,
           ROW_NUMBER() OVER
           (
               PARTITION BY DepartmentId
               ORDER BY Salary DESC, EmployeeId
           ) AS RowNum
    FROM Employees
)
SELECT EmployeeId, FirstName, DepartmentId, Salary
FROM RankedEmployees
WHERE RowNum <= 3;
```

**Explanation:**
- `PARTITION BY DepartmentId` starts ranking again for each department.
- `ORDER BY Salary DESC` puts the highest salary first.
- `EmployeeId` makes the order predictable when salaries tie.
- Use `DENSE_RANK()` instead if you want to include ties at third place.

---

## 42. Find employees earning more than their department's average salary <span class="study-question-id" data-study-id="sqlp-007" aria-hidden="true"></span>

**Question:** Return employees whose salary is above the average salary for their own department.

**Solution:**

```sql
WITH EmployeeAverages AS
(
    SELECT EmployeeId,
           FirstName,
           DepartmentId,
           Salary,
           AVG(Salary) OVER (PARTITION BY DepartmentId) AS DepartmentAverage
    FROM Employees
)
SELECT EmployeeId, FirstName, DepartmentId, Salary, DepartmentAverage
FROM EmployeeAverages
WHERE Salary > DepartmentAverage;
```

**Explanation:**
- The windowed `AVG` calculates an average separately for each department.
- The outer query keeps employees whose salary is greater than that value.

---

## 43. Find the count of employees department-wise <span class="study-question-id" data-study-id="sqlp-008" aria-hidden="true"></span>

**Question:** Return the employee count for every department, including departments with zero employees.

**Solution:**

```sql
SELECT d.DepartmentId,
       d.DepartmentName,
       COUNT(e.EmployeeId) AS EmployeeCount
FROM Departments AS d
LEFT JOIN Employees AS e ON e.DepartmentId = d.DepartmentId
GROUP BY d.DepartmentId, d.DepartmentName;
```

**Explanation:**
- `LEFT JOIN` keeps departments even when no employee matches.
- `COUNT(e.EmployeeId)` counts matching employees and returns zero for an empty department.

---

## 44. Find the nth highest salary <span class="study-question-id" data-study-id="sqlp-009" aria-hidden="true"></span>

**Question:** Find employees with the third-highest distinct salary. Change `@N` to request another rank.

**Solution:**

```sql
DECLARE @N int = 3;

WITH SalaryRanks AS
(
    SELECT EmployeeId,
           FirstName,
           Salary,
           DENSE_RANK() OVER (ORDER BY Salary DESC) AS SalaryRank
    FROM Employees
)
SELECT EmployeeId, FirstName, Salary
FROM SalaryRanks
WHERE SalaryRank = @N;
```

**Explanation:**
- `DENSE_RANK()` gives the same rank to tied salaries.
- It does not skip a rank after a tie.
- All employees tied at the requested salary are returned.

---

## 45. Find records created in the last 7 days <span class="study-question-id" data-study-id="sqlp-010" aria-hidden="true"></span>

**Question:** Return employees created during the last seven days. This example assumes `CreatedAt` stores UTC timestamps.

**Solution:**

```sql
SELECT EmployeeId, FirstName, CreatedAt
FROM Employees
WHERE CreatedAt >= DATEADD(day, -7, SYSUTCDATETIME());
```

**Explanation:**
- `DATEADD` calculates the timestamp seven days ago.
- The query compares the column directly to that value, which can help an index on `CreatedAt` be used.
- Use a current-time function that matches the time zone stored in the column.

---

## 46. Fetch the latest record for each user <span class="study-question-id" data-study-id="sqlp-011" aria-hidden="true"></span>

**Question:** From `UserRecords(UserId, RecordId, CreatedAt)`, return the newest record for each user.

**Solution:**

```sql
WITH RankedRecords AS
(
    SELECT UserId,
           RecordId,
           CreatedAt,
           ROW_NUMBER() OVER
           (
               PARTITION BY UserId
               ORDER BY CreatedAt DESC, RecordId DESC
           ) AS RowNum
    FROM UserRecords
)
SELECT UserId, RecordId, CreatedAt
FROM RankedRecords
WHERE RowNum = 1;
```

**Explanation:**
- `PARTITION BY UserId` ranks each user's records separately.
- The newest timestamp comes first.
- `RecordId` breaks timestamp ties consistently.
- `RowNum = 1` selects the newest row for each user.

---

## 47. Write a query using `ROW_NUMBER()` <span class="study-question-id" data-study-id="sqlp-012" aria-hidden="true"></span>

**Question:** Number employees within each department by salary, from highest to lowest.

**Solution:**

```sql
SELECT EmployeeId,
       DepartmentId,
       Salary,
       ROW_NUMBER() OVER
       (
           PARTITION BY DepartmentId
           ORDER BY Salary DESC, EmployeeId
       ) AS RowNum
FROM Employees;
```

**Explanation:**
- `PARTITION BY` restarts numbering for each department.
- `ORDER BY` sets the order inside each department.
- `ROW_NUMBER()` assigns a different number to every row, including rows with tied salaries.

---

## 48. Explain `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()` <span class="study-question-id" data-study-id="sqlp-013" aria-hidden="true"></span>

**Question:** Compare how the three window functions number employees when salary values tie.

**Solution:**

```sql
WITH SampleSalaries AS
(
    SELECT *
    FROM (VALUES
        (1, 100),
        (2,  90),
        (3,  90),
        (4,  80)
    ) AS s(EmployeeId, Salary)
)
SELECT EmployeeId,
       Salary,
       ROW_NUMBER() OVER (ORDER BY Salary DESC, EmployeeId) AS RowNum,
       RANK() OVER (ORDER BY Salary DESC) AS SalaryRank,
       DENSE_RANK() OVER (ORDER BY Salary DESC) AS DenseSalaryRank
FROM SampleSalaries;
```

**Output:**

| EmployeeId | Salary | RowNum | SalaryRank | DenseSalaryRank |
|---:|---:|---:|---:|---:|
| 1 | 100 | 1 | 1 | 1 |
| 2 | 90 | 2 | 2 | 2 |
| 3 | 90 | 3 | 2 | 2 |
| 4 | 80 | 4 | 4 | 3 |

**Explanation:**
- `ROW_NUMBER()` gives every row a different number. `EmployeeId` makes the order between tied salaries predictable.
- `RANK()` gives tied values the same rank, then skips numbers. The next salary after two rank-2 rows gets rank 4.
- `DENSE_RANK()` also gives tied values the same rank, but does not skip the next number.

---

## 49. Write a query using a CTE <span class="study-question-id" data-study-id="sqlp-014" aria-hidden="true"></span>

**Question:** Use a CTE to find departments with at least five employees.

**Solution:**

```sql
WITH DepartmentCounts AS
(
    SELECT DepartmentId, COUNT(*) AS EmployeeCount
    FROM Employees
    GROUP BY DepartmentId
)
SELECT DepartmentId, EmployeeCount
FROM DepartmentCounts
WHERE EmployeeCount >= 5;
```

**Explanation:**
- The CTE names the grouped employee-count query `DepartmentCounts`.
- The following `SELECT` filters that result to departments with five or more employees.

---

## 50. How would you optimize a slow-running SQL query? <span class="study-question-id" data-study-id="sqlp-015" aria-hidden="true"></span>

**Question:** Describe a practical process for finding and improving a slow SQL Server query.

**Solution:**

1. Reproduce the slow query with representative parameter values and data.
2. Check elapsed time, CPU time, logical reads, and whether the query is waiting on blocking.
3. Review the actual execution plan and estimated versus actual row counts.
4. Check indexes used for filters, joins, and ordering. Look for scans on large tables, expensive sorts, key lookups, and implicit conversions.
5. Return only needed columns and rows. Make filters searchable by indexes where possible; avoid applying functions to filtered columns.
6. Change one thing at a time, then compare the plan and measurements again.

```sql
-- Example: select only needed columns and filter in the database.
DECLARE @DepartmentId int = 2;

SELECT EmployeeId, FirstName, Salary
FROM Employees
WHERE DepartmentId = @DepartmentId;
```

**Explanation:**
- Start with evidence instead of guessing which index to add.
- A change is useful only if representative measurements improve.
- Check application calls and blocking too; a slow page is not always caused by a slow query.
