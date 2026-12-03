# RMRP Test Task

Take-home assignment: analyse a random 10×10 matrix in plain Node.js, with **zero third-party dependencies**.

## The problem

Generate a 10×10 matrix of random integers in `[-100..100]` and print it in a readable form. In the output:

- mark the row that contains the global minimum with `*`;
- for every row, print its smallest positive number;
- for every row, print the minimum number of elements to replace so that no 3 consecutive numbers share a sign
  (positive or negative).

Readability of the output is part of the evaluation. Runtime: Node.js, no libraries.

## The solution

Small pure functions in [`RMRP_TestTask.ts`](RMRP_TestTask.ts), plus a thin `main()` that prints the result:

| Function | Purpose |
|---|---|
| `generateMatrix` | Builds the matrix; the random source is injectable for tests |
| `findMinRowIndex` | Row of the global minimum, to mark with `*` |
| `findMinPositive` | Smallest positive value in a row, or `null` |
| `minReplacements` | Minimum replacements to avoid 3 equal-sign neighbours |
| `formatMatrix` | Aligned, row-by-row output |

Example output:

```text
Row 0 *:  -23   26  -14   30   23  -67  -92  -83 -100  -39
         min positive: 23 | replacements: 1
Row 2  :  -65   -5  -34  -47   88   31    1  -17    3   49
         min positive: 1 | replacements: 2
```

## Key decisions

- **Greedy is optimal for the replacement count.** In a run of `n` same-sign elements, replacing every third element
  is enough, so the answer is `floor(n / 3)` per run. A replaced element takes the opposite sign, so counting restarts
  after it. Zero is neither positive nor negative and always breaks a run.
- **Verified against brute force.** A test enumerates every subset of flips for random rows and checks that the greedy
  result is the true minimum.
- **Pure functions, injectable randomness.** Logic is separated from I/O, so everything except `main()` is unit-testable.
- **No dependencies, including for tests.** Uses the built-in `node:test` runner and Node's native TypeScript support.

## Tests

```sh
npm test      # node --test: 7 tests, including the brute-force cross-check
```

## Run

Requires Node.js 22.18+ (native TypeScript type stripping).

```sh
node RMRP_TestTask.ts
```

## Stack

Node.js · TypeScript (type stripping) · `node:test`
