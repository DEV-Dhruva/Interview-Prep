---
title: 'C# Coding Questions'
---

## 1. Reverse a string without using the built-in Reverse method <span class="study-question-id" data-study-id="cc-001" aria-hidden="true"></span>

**Question:** Write a C# program to reverse a string without using the built-in `Reverse()` method.

**Solution:**

```csharp
using System;

class Program
{
    static void Main()
    {
        string input = "Hello";
        string reversed = "";

        for (int i = input.Length - 1; i >= 0; i--)
        {
            reversed += input[i];
        }

        Console.WriteLine(reversed);
    }
}
```

**Output:**
```text
olleH
```

**Explanation:**
- Start from the last character of the string.
- Move backward using a `for` loop.
- Append each character to the new string.

**Interview tip:** For better performance with large strings, use `StringBuilder` instead of repeated string concatenation.

---

## 2. Find duplicate characters in a string <span class="study-question-id" data-study-id="cc-002" aria-hidden="true"></span>

**Question:** Write a program to find duplicate characters in a string.

**Solution:**

```csharp
using System;
using System.Linq;

class Program
{
    static void Main()
    {
        string input = "programming";

        var duplicates = input
            .GroupBy(c => c)
            .Where(g => g.Count() > 1);

        foreach (var item in duplicates)
        {
            Console.WriteLine($"{item.Key} = {item.Count()}");
        }
    }
}
```

**Output:**
```text
r = 2
g = 2
m = 2
```

**Explanation:**
- `GroupBy()` groups identical characters.
- `Where()` filters characters appearing more than once.
- `Count()` returns the occurrence count.

**Interview tip:** Mention whether the comparison should be case-sensitive and whether spaces should be included.

---

## 3. Find the second-highest number in an array <span class="study-question-id" data-study-id="cc-003" aria-hidden="true"></span>

**Question:** Write a program to find the second-highest distinct number in an array.

**Solution:**

```csharp
using System;
using System.Linq;

class Program
{
    static void Main()
    {
        int[] numbers = { 10, 20, 30, 40, 40, 50 };

        var result = numbers
            .Distinct()
            .OrderByDescending(n => n)
            .Skip(1)
            .FirstOrDefault();

        Console.WriteLine(result);
    }
}
```

**Output:**
```text
40
```

**Explanation:**
- `Distinct()` removes duplicate numbers.
- `OrderByDescending()` sorts numbers from highest to lowest.
- `Skip(1)` skips the highest number.
- `FirstOrDefault()` returns the next number.

**Interview tip:** If the array contains fewer than two distinct values, `FirstOrDefault()` returns `0`. In production code, check the count and handle that case explicitly.

---

## 4. Find duplicate elements in an array <span class="study-question-id" data-study-id="cc-004" aria-hidden="true"></span>

**Question:** Write a program to find duplicate elements in an integer array.

**Solution:**

```csharp
using System;
using System.Linq;

class Program
{
    static void Main()
    {
        int[] numbers = { 1, 2, 3, 4, 2, 5, 3, 6 };

        var duplicates = numbers
            .GroupBy(n => n)
            .Where(g => g.Count() > 1)
            .Select(g => g.Key);

        foreach (var number in duplicates)
        {
            Console.WriteLine(number);
        }
    }
}
```

**Output:**
```text
2
3
```

**Explanation:**
- `GroupBy()` groups identical elements.
- `Where()` selects groups containing more than one element.
- `Select()` returns the duplicated values.

---

## 5. Check whether a string is a palindrome <span class="study-question-id" data-study-id="cc-005" aria-hidden="true"></span>

**Question:** Write a program to check whether a string is a palindrome.

A palindrome reads the same forward and backward.

**Solution:**

```csharp
using System;

class Program
{
    static void Main()
    {
        string input = "madam";
        bool isPalindrome = true;

        for (int i = 0; i < input.Length / 2; i++)
        {
            if (input[i] != input[input.Length - 1 - i])
            {
                isPalindrome = false;
                break;
            }
        }

        Console.WriteLine(
            isPalindrome ? "Palindrome" : "Not Palindrome");
    }
}
```

**Output:**
```text
Palindrome
```

**Explanation:**
- Compare the first character with the last character.
- Compare the second character with the second-last character.
- Continue until the middle of the string.
- If any pair differs, it is not a palindrome.

**Interview tip:** Clarify whether the check should ignore spaces, punctuation, and letter casing.

---

## 6. Write a program to find prime numbers <span class="study-question-id" data-study-id="cc-006" aria-hidden="true"></span>

**Question:** Write a C# program to print prime numbers up to a given limit.

A prime number is a number greater than 1 that has exactly two positive factors: 1 and itself.

**Solution:**

```csharp
using System;

class Program
{
    static void Main()
    {
        int limit = 20;

        for (int number = 2; number <= limit; number++)
        {
            bool isPrime = true;

            for (int i = 2; i <= number / i; i++)
            {
                if (number % i == 0)
                {
                    isPrime = false;
                    break;
                }
            }

            if (isPrime)
            {
                Console.Write(number + " ");
            }
        }
    }
}
```

**Output:**
```text
2 3 5 7 11 13 17 19
```

**Explanation:**
- Start checking from 2 because 1 is not prime.
- Check whether the number is divisible by any integer from 2 up to its square root.
- If divisible, it is not prime.
- Otherwise, print the number.

---

## 7. Find the frequency of each character in a string <span class="study-question-id" data-study-id="cc-007" aria-hidden="true"></span>

**Question:** Write a program to count how many times each character appears in a string.

**Solution:**

```csharp
using System;
using System.Linq;

class Program
{
    static void Main()
    {
        string input = "hello";

        var frequency = input.GroupBy(c => c);

        foreach (var item in frequency)
        {
            Console.WriteLine($"{item.Key} = {item.Count()}");
        }
    }
}
```

**Output:**
```text
h = 1
e = 1
l = 2
o = 1
```

**Explanation:**
- `GroupBy()` groups identical characters.
- `Count()` calculates how many times each character occurs.
- The loop prints each character and its frequency.

**Interview tip:** `GroupBy()` preserves the order in which groups first appear in LINQ-to-Objects.

---

## 8. Remove duplicate elements from a list <span class="study-question-id" data-study-id="cc-008" aria-hidden="true"></span>

**Question:** Write a program to remove duplicate elements from a list.

**Solution:**

```csharp
using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<int> numbers = new List<int>
        {
            1, 2, 3, 2, 4, 3, 5
        };

        List<int> uniqueNumbers = numbers
            .Distinct()
            .ToList();

        foreach (var number in uniqueNumbers)
        {
            Console.Write(number + " ");
        }
    }
}
```

**Output:**
```text
1 2 3 4 5
```

**Explanation:**
- `Distinct()` returns unique elements.
- `ToList()` converts the result back into a list.
- The original list remains unchanged.

---

## 9. Swap two numbers without using a third variable <span class="study-question-id" data-study-id="cc-009" aria-hidden="true"></span>

**Question:** Write a program to swap two numbers without using a temporary variable.

**Solution using arithmetic:**

```csharp
using System;

class Program
{
    static void Main()
    {
        int a = 10;
        int b = 20;

        a = a + b;
        b = a - b;
        a = a - b;

        Console.WriteLine("a = " + a);
        Console.WriteLine("b = " + b);
    }
}
```

**Output:**
```text
a = 20
b = 10
```

**Explanation:**
1. Add both numbers and store the result in `a`.
2. Subtract `b` from `a` to get the original value of `a`.
3. Subtract the new `b` from `a` to get the original value of `b`.

**Important:** This arithmetic approach can overflow for large integers. In modern C#, tuple assignment is a safer and clearer alternative:

```csharp
(a, b) = (b, a);
```

---

## 10. Find the missing number in an array <span class="study-question-id" data-study-id="cc-010" aria-hidden="true"></span>

**Question:** An array contains numbers from 1 to N, with one number missing. Find the missing number.

**Example:**

```text
Input:  { 1, 2, 4, 5, 6 }
Output: 3
```

**Solution using the sum formula:**

```csharp
using System;

class Program
{
    static void Main()
    {
        int[] numbers = { 1, 2, 4, 5, 6 };

        int n = 6;

        long expectedSum = (long)n * (n + 1) / 2;
        long actualSum = 0;

        foreach (int number in numbers)
        {
            actualSum += number;
        }

        long missingNumber = expectedSum - actualSum;

        Console.WriteLine("Missing number: " + missingNumber);
    }
}
```

**Output:**
```text
Missing number: 3
```

**Explanation:**
- Calculate the expected sum of numbers from 1 to N.
- Calculate the actual sum of the array.
- Subtract the actual sum from the expected sum.
- The difference is the missing number.

**Formula:**

```text
Sum = N * (N + 1) / 2
```

**Interview tip:** This solution assumes the array contains distinct numbers from 1 to N, with exactly one number missing. Using `long` helps avoid integer overflow in the sum calculation.

---






