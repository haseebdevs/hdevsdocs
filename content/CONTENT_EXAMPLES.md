# Content Examples for DocHub

Ready-to-use examples for different types of documentation.

## 1. Problem Solution Template

```typescript
'problems/reverse-string': {
  metadata: {
    title: 'Reverse a String',
    description: 'Multiple approaches to reverse a string in JavaScript',
    published: '2024-01-20',
    author: 'Your Name',
  },
  content: `
# Reverse a String

Reverse a string and return the result.

## Problem Statement

Given a string, return the string reversed.

Example:
- Input: "hello"
- Output: "olleh"

## Approach 1: Using Built-in Methods

The simplest approach using JavaScript's built-in array methods.

\`\`\`javascript
function reverseString(str) {
  return str.split('').reverse().join('');
}

// Test
console.log(reverseString("hello"));     // "olleh"
console.log(reverseString("JavaScript")); // "tpircSavaJ"
\`\`\`

**Complexity:**
- Time: O(n) - iterate through string once
- Space: O(n) - create new array

## Approach 2: Using a Loop

Iterate backwards through the string.

\`\`\`javascript
function reverseString(str) {
  let result = '';
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}
\`\`\`

**Complexity:**
- Time: O(n)
- Space: O(n)

## Approach 3: Using Recursion

Recursive approach for practice.

\`\`\`javascript
function reverseString(str) {
  if (str === '') return '';
  return reverseString(str.slice(1)) + str[0];
}
\`\`\`

**Complexity:**
- Time: O(n)
- Space: O(n) - call stack

## Comparison

| Approach | Time | Space | Readability | Performance |
|----------|------|-------|-------------|-------------|
| Built-in | O(n) | O(n)  | Excellent  | Fast       |
| Loop     | O(n) | O(n)  | Good       | Fast       |
| Recursion| O(n) | O(n)  | Fair       | Slower     |

**Recommendation:** Use the built-in method for production code.

## Key Takeaways

1. Know your language's built-in methods
2. Loops are usually more efficient than recursion
3. Consider readability when choosing approach

## Related Problems

- [Reverse Array](/docs/problems/reverse-array)
- [Palindrome Check](/docs/problems/palindrome-check)
- [String Manipulation](/docs/problems/string-manipulation)
  `,
}
```

## 2. Algorithm Explanation Template

```typescript
'algorithms/binary-search': {
  metadata: {
    title: 'Binary Search Algorithm',
    description: 'Understanding binary search with implementation',
    published: '2024-01-21',
  },
  content: `
# Binary Search Algorithm

An efficient algorithm for finding a target value in a sorted array.

## How It Works

Binary search works by repeatedly dividing the search interval in half.

### Steps

1. Start with the middle element
2. If target equals middle, return index
3. If target < middle, search left half
4. If target > middle, search right half
5. Repeat until found or interval is empty

### Visual Example

\`\`\`
Array: [1, 3, 5, 7, 9, 11, 13]
Target: 7

Step 1: Middle is 7 → Found! Return index 3
\`\`\`

## Implementation

### Iterative Approach

\`\`\`javascript
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return -1; // Not found
}
\`\`\`

### Recursive Approach

\`\`\`javascript
function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
  if (left > right) return -1;

  const mid = Math.floor((left + right) / 2);

  if (arr[mid] === target) return mid;
  if (arr[mid] < target) return binarySearchRecursive(arr, target, mid + 1, right);
  return binarySearchRecursive(arr, target, left, mid - 1);
}
\`\`\`

## Complexity Analysis

- **Time:** O(log n) - Logarithmic
- **Space:** O(1) - Iterative, O(log n) - Recursive (call stack)

## When to Use

✅ Use binary search when:
- Array is sorted
- Need efficient searching (large datasets)
- Time complexity matters

❌ Don't use binary search when:
- Array is unsorted
- Array is very small (linear search faster)
- Data is frequently modified

## Common Variations

### Find First Occurrence

\`\`\`javascript
function findFirst(arr, target) {
  let left = 0, right = arr.length - 1;
  let result = -1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) {
      result = mid;
      right = mid - 1; // Continue left
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return result;
}
\`\`\`

## Practice Problems

- [Search in Rotated Array](/docs/algorithms/rotated-array)
- [Find Peak Element](/docs/algorithms/peak-element)
- [Square Root](/docs/algorithms/square-root)
  `,
}
```

## 3. Data Structure Template

```typescript
'data-structures/linked-list': {
  metadata: {
    title: 'Linked List',
    description: 'Understanding and implementing singly linked lists',
    published: '2024-01-22',
  },
  content: `
# Linked List

A linear data structure where elements (nodes) are linked using pointers.

## Structure

Each node contains:
- **Data**: The value stored
- **Next**: Reference to next node

\`\`\`
Head → [Data | Next] → [Data | Next] → [Data | Next] → null
\`\`\`

## Implementation

### Node Class

\`\`\`javascript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}
\`\`\`

### Linked List Class

\`\`\`javascript
class LinkedList {
  constructor() {
    this.head = null;
  }

  // Insert at beginning
  insertFirst(data) {
    const node = new Node(data);
    node.next = this.head;
    this.head = node;
  }

  // Insert at end
  insertLast(data) {
    const node = new Node(data);
    if (!this.head) {
      this.head = node;
      return;
    }

    let current = this.head;
    while (current.next) {
      current = current.next;
    }
    current.next = node;
  }

  // Find node
  find(data) {
    let current = this.head;
    while (current) {
      if (current.data === data) return current;
      current = current.next;
    }
    return null;
  }

  // Remove node
  remove(data) {
    if (!this.head) return;

    if (this.head.data === data) {
      this.head = this.head.next;
      return;
    }

    let current = this.head;
    while (current.next) {
      if (current.next.data === data) {
        current.next = current.next.next;
        return;
      }
      current = current.next;
    }
  }

  // Print list
  print() {
    let current = this.head;
    let result = '';
    while (current) {
      result += current.data + ' → ';
      current = current.next;
    }
    console.log(result + 'null');
  }
}
\`\`\`

## Operations Complexity

| Operation | Complexity |
|-----------|-----------|
| Insert at head | O(1) |
| Insert at end | O(n) |
| Delete | O(n) |
| Search | O(n) |
| Access | O(n) |

## Common Problems

- [Reverse Linked List](/docs/problems/reverse-linked-list)
- [Detect Cycle](/docs/problems/cycle-detection)
- [Merge Sorted Lists](/docs/problems/merge-lists)
- [Find Middle](/docs/problems/middle-element)
  `,
}
```

## 4. Tutorial Template

```typescript
'tutorials/dynamic-programming': {
  metadata: {
    title: 'Introduction to Dynamic Programming',
    description: 'Learn dynamic programming from basics',
    published: '2024-01-23',
  },
  content: `
# Introduction to Dynamic Programming

Master the technique of breaking problems into overlapping subproblems.

## What is Dynamic Programming?

Dynamic Programming (DP) is an optimization technique for problems with:
1. **Optimal substructure**: Solution uses solutions to subproblems
2. **Overlapping subproblems**: Same subproblems solved multiple times

## Key Concepts

### Memoization (Top-Down)

Cache results of expensive function calls.

\`\`\`javascript
const memo = {};

function fib(n) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;

  memo[n] = fib(n - 1) + fib(n - 2);
  return memo[n];
}
\`\`\`

### Tabulation (Bottom-Up)

Build solution iteratively from base cases.

\`\`\`javascript
function fib(n) {
  const dp = [0, 1];
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
}
\`\`\`

## Example: Fibonacci

### Without DP (Exponential Time)

\`\`\`javascript
function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2); // O(2^n)
}
\`\`\`

### With DP (Linear Time)

\`\`\`javascript
function fib(n) {
  const dp = [0, 1];
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n]; // O(n)
}
\`\`\`

## When to Use DP

✅ Use DP when:
- Problem has overlapping subproblems
- Optimal substructure exists
- Naive recursion is inefficient

## Practice Problems

- [Coin Change](/docs/problems/coin-change)
- [Longest Subsequence](/docs/problems/longest-subsequence)
- [0/1 Knapsack](/docs/problems/knapsack)
- [Edit Distance](/docs/problems/edit-distance)
  `,
}
```

## 5. Quick Reference Template

```typescript
'reference/javascript-array-methods': {
  metadata: {
    title: 'JavaScript Array Methods',
    description: 'Quick reference for common array methods',
    published: '2024-01-24',
  },
  content: `
# JavaScript Array Methods Quick Reference

Essential array methods for efficient programming.

## Mutating Methods (Modify Original)

### push() - Add to end
\`\`\`javascript
const arr = [1, 2, 3];
arr.push(4); // [1, 2, 3, 4]
\`\`\`

### pop() - Remove from end
\`\`\`javascript
const arr = [1, 2, 3];
arr.pop(); // [1, 2]
\`\`\`

### shift() - Remove from start
\`\`\`javascript
const arr = [1, 2, 3];
arr.shift(); // [2, 3]
\`\`\`

### unshift() - Add to start
\`\`\`javascript
const arr = [1, 2, 3];
arr.unshift(0); // [0, 1, 2, 3]
\`\`\`

## Non-Mutating Methods (New Array)

### map() - Transform elements
\`\`\`javascript
[1, 2, 3].map(x => x * 2); // [2, 4, 6]
\`\`\`

### filter() - Keep elements matching condition
\`\`\`javascript
[1, 2, 3, 4].filter(x => x > 2); // [3, 4]
\`\`\`

### reduce() - Accumulate into single value
\`\`\`javascript
[1, 2, 3, 4].reduce((sum, x) => sum + x, 0); // 10
\`\`\`

### slice() - Get portion
\`\`\`javascript
[1, 2, 3, 4, 5].slice(1, 4); // [2, 3, 4]
\`\`\`

## Search Methods

### find() - Get first match
\`\`\`javascript
[1, 2, 3].find(x => x > 2); // 3
\`\`\`

### indexOf() - Get index
\`\`\`javascript
[1, 2, 3].indexOf(2); // 1
\`\`\`

### includes() - Check existence
\`\`\`javascript
[1, 2, 3].includes(2); // true
\`\`\`

## Quick Comparison

| Method | Mutating | Returns | Use Case |
|--------|----------|---------|----------|
| map | No | New array | Transform |
| filter | No | New array | Select |
| reduce | No | Single value | Aggregate |
| push | Yes | Length | Add item |
| forEach | No | undefined | Iterate |
  `,
}
```

## Tips for Content Creation

### Keep It Organized
- One topic per document
- Use clear section headers
- Include examples

### Make It Searchable
- Use descriptive titles
- Include relevant keywords
- Add metadata

### Be Consistent
- Same format for similar content
- Consistent naming conventions
- Standard code block languages

### Include Examples
- Real code that runs
- Multiple approaches
- Edge cases

### Link Related Content
- Reference other docs
- Create learning paths
- Cross-reference problems

## Template Summary

1. **Problem Solutions**: Problem statement, approaches, complexity, related
2. **Algorithms**: How it works, implementation, complexity, when to use
3. **Data Structures**: Structure, implementation, operations, problems
4. **Tutorials**: Concepts, examples, when to use, practice
5. **References**: Quick lookup, comparisons, common patterns

Use these templates to build your documentation consistently!
