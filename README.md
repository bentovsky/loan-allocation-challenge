# Loan Allocation Challenge - Technical Considerations

## Overview

This document outlines the design decisions, known issues, and future improvements for the Loan Allocation system built with NestJS. The system matches investors with loans based on individual investor criteria and available capital.

---

## Architecture

The application follows a modular NestJS architecture:

```
src/
├── app.module.ts          # Root module
├── loans/
│   ├── loans.module.ts
│   ├── loans.service.ts   # Loan storage and filtering logic
│   ├── loans.interface.ts # Type definitions
│   └── loans.controller.ts
└── investors/
    ├── investors.module.ts
    ├── investors.service.ts   # Investor storage and loan matching
    ├── investors.interface.ts # Type definitions
    └── investors.controller.ts
```

**API Endpoint:**

- `GET /investors/:id` - Returns available loans for a specific investor

---

## Current Implementation

### Investor Matching Rules (as implemented)

| Investor | Rule Description                    |
| -------- | ----------------------------------- |
| Bob      | Only property loans                 |
| Anna     | Property OR retail loans            |
| Jeff     | Only "A" risk band loans            |
| Dave     | Maximum 30% property loans          |
| Albert   | High-grade (≥B) property loans only |

### Loan Filtering Strategy

1. **Category/Risk Filtering**: Loans are first filtered based on investor-specific criteria
2. **Budget Constraint**: Filtered loans are sorted by amount (descending) and allocated until the investor's budget is exhausted

---

## Known Issues & Bugs

### 1. Bug in Albert's Risk Band Check

**Location:** `loans.service.ts`, Albert's case

**Issue:** The `in` operator is used incorrectly to check array membership.

```typescript
// Current (INCORRECT)
if (value.riskBand in ['A+', 'A', 'B'] && value.category === 'property')

// The 'in' operator checks for property keys, not values
// This checks if riskBand is '0', '1', '2', or 'length' - not the actual values
```

**Fix:**

```typescript
if (['A+', 'A', 'B'].includes(value.riskBand) && value.category === 'property')
```

---

### 2. Bug in Dave's Property Loan Allocation

**Location:** `loans.service.ts`, Dave's case

**Issue:** The `tempPropertyLoans` array is pushed into `availableLoans` inside the loop, causing duplicate entries.

```typescript
// Current (INCORRECT)
for (const [key, value] of this.loans.entries()) {
  if (
    value.category === 'property' &&
    tempPropertyLoans.length < propertyLoansCount * 0.3
  ) {
    tempPropertyLoans.push(value);
  } else {
    availableLoans.push(value);
  }
  availableLoans.push(...tempPropertyLoans); // ← Inside loop - adds duplicates!
}
```

**Fix:**

```typescript
for (const [key, value] of this.loans.entries()) {
  if (
    value.category === 'property' &&
    tempPropertyLoans.length < propertyLoansCount * 0.3
  ) {
    tempPropertyLoans.push(value);
  } else {
    availableLoans.push(value);
  }
}
availableLoans.push(...tempPropertyLoans); // ← Move outside loop
```

---

### 3. Sorted Loans

**Location:** `loans.service.ts`, `filterByAmountOfMoney()`

**Issue:** The sorting should be ascending and not descending. With the current implementation, I'm potentially missing smaller loans

```typescript
// Current implementation
const sortedLoans = loans.sort((a, b) => b.amount - a.amount);
```

**Improvement:** Continue checking remaining loans instead of breaking:

```typescript
for (let i = 0; i < sortedLoans.length; i++) {
  if (sortedLoans[i].amount <= availableAmount) {
    availableLoans.push(sortedLoans[i]);
    availableAmount -= sortedLoans[i].amount;
  }
  // Continue to next loan instead of breaking
}
```

---

## Design Considerations & Trade-offs

### Current Approach: Switch-Case by Investor Name

**Pros:**

- Simple to understand and implement quickly
- Direct mapping from requirements to code

**Cons:**

- Not scalable - adding new investors requires modifying the service
- Violates Open/Closed Principle
- Hardcoded business logic
- Difficult to test individual rules in isolation

### Recommended Improvement: Strategy/Rule-Based Pattern

A more extensible approach would use filter rules.

## Testing Gaps

Due to time constraints, unit tests were not implemented. Ideally, the Investors and Loans modules would include unit test coverage.
