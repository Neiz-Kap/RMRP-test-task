/*
Task (original statement, translated):

Create a 10x10 two-dimensional array of random numbers in the range [-100..100]
and print it to the console in a readable form. In the printed array:
- mark the row that contains the smallest number with an asterisk;
- for every row print its smallest positive number;
- for every row print the minimum number of elements that must be replaced so
  that there are no 3 consecutive positive or 3 consecutive negative numbers.

Besides correctness, readability of the output is evaluated.
Runtime: Node.js. Third-party libraries are not allowed.
*/

import { fileURLToPath } from "node:url"

export const ROWS = 10
export const COLS = 10
export const MIN_VALUE = -100
export const MAX_VALUE = 100

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function generateMatrix(
  rows = ROWS,
  cols = COLS,
  random: (min: number, max: number) => number = randomInt,
): number[][] {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => random(MIN_VALUE, MAX_VALUE)),
  )
}

/** Index of the first row that contains the global minimum. */
export function findMinRowIndex(matrix: number[][]): number {
  let minValue = Infinity
  let minRow = -1

  matrix.forEach((row, i) => {
    for (const value of row) {
      if (value < minValue) {
        minValue = value
        minRow = i
      }
    }
  })

  return minRow
}

/** Smallest strictly positive number in a row, or null if there is none. */
export function findMinPositive(row: number[]): number | null {
  let min = Infinity

  for (const value of row) {
    if (value > 0 && value < min) min = value
  }

  return min === Infinity ? null : min
}

/**
 * Minimum number of replacements so that the row has no 3 consecutive
 * elements of the same sign.
 *
 * Greedy, one pass: in a run of n equal-sign elements it is optimal to replace
 * every third element, i.e. floor(n / 3) replacements. A replaced element gets
 * the opposite sign, so it breaks the run and the count restarts after it.
 * Zero is neither positive nor negative and always breaks a run.
 */
export function minReplacements(row: number[]): number {
  let replacements = 0
  let runLength = 0
  let runSign = 0

  for (const value of row) {
    const sign = Math.sign(value)

    if (sign === 0) {
      runLength = 0
      runSign = 0
      continue
    }

    if (sign === runSign) {
      runLength++
    } else {
      runSign = sign
      runLength = 1
    }

    if (runLength === 3) {
      replacements++
      runLength = 0
      runSign = 0
    }
  }

  return replacements
}

export function formatMatrix(matrix: number[][]): string {
  const minRow = findMinRowIndex(matrix)
  const lines: string[] = []

  matrix.forEach((row, i) => {
    const marker = i === minRow ? "*" : " "
    const values = row.map((v) => String(v).padStart(4)).join(" ")
    const minPositive = findMinPositive(row)

    lines.push(`Row ${i} ${marker}: ${values}`)
    lines.push(
      `         min positive: ${minPositive ?? "none"} | replacements: ${minReplacements(row)}`,
    )
  })

  return lines.join("\n")
}

function main(): void {
  const matrix = generateMatrix()
  const minRow = findMinRowIndex(matrix)

  console.log("10x10 matrix of random integers in [-100..100] (* marks the row with the minimum):\n")
  console.log(formatMatrix(matrix))
  console.log(`\nGlobal minimum ${Math.min(...matrix.flat())} is in row ${minRow}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
