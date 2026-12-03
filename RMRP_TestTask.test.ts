import { test } from "node:test"
import assert from "node:assert/strict"
import {
  findMinPositive,
  findMinRowIndex,
  generateMatrix,
  minReplacements,
} from "./RMRP_TestTask.ts"

test("minReplacements: runs shorter than 3 need nothing", () => {
  assert.equal(minReplacements([]), 0)
  assert.equal(minReplacements([1, 2]), 0)
  assert.equal(minReplacements([1, -2, 3, -4, 5]), 0)
})

test("minReplacements: floor(run / 3) per run", () => {
  assert.equal(minReplacements([1, 2, 3]), 1)
  assert.equal(minReplacements([1, 2, 3, 4]), 1)
  assert.equal(minReplacements([-1, -2, -3, -4, -5, -6]), 2)
  assert.equal(minReplacements([-76, -61, -51, -55, -14, -93, -15, 29, 45, -52]), 2)
})

test("minReplacements: zero breaks a run", () => {
  assert.equal(minReplacements([1, 2, 0, 3, 4]), 0)
})

test("minReplacements matches brute force on random rows", () => {
  const bruteForce = (row: number[]): number => {
    // Try every subset of positions to flip; flipping to the opposite sign.
    let best = Infinity
    for (let mask = 0; mask < 1 << row.length; mask++) {
      const candidate = row.map((v, i) => (mask >> i & 1 ? -Math.sign(v) || 1 : Math.sign(v)))
      let ok = true
      for (let i = 2; i < candidate.length; i++) {
        if (candidate[i] !== 0 && candidate[i] === candidate[i - 1] && candidate[i] === candidate[i - 2]) ok = false
      }
      if (ok) best = Math.min(best, mask.toString(2).replace(/0/g, "").length)
    }
    return best
  }

  for (let n = 0; n < 200; n++) {
    const row = generateMatrix(1, 10)[0]!
    assert.equal(minReplacements(row), bruteForce(row), JSON.stringify(row))
  }
})

test("findMinPositive", () => {
  assert.equal(findMinPositive([-1, 5, 3, 0]), 3)
  assert.equal(findMinPositive([-1, -2, 0]), null)
})

test("findMinRowIndex returns the row of the global minimum", () => {
  assert.equal(findMinRowIndex([[5, 6], [1, -9], [-3, 4]]), 1)
})

test("generateMatrix has the requested shape and range", () => {
  const m = generateMatrix()
  assert.equal(m.length, 10)
  for (const row of m) {
    assert.equal(row.length, 10)
    for (const v of row) assert.ok(v >= -100 && v <= 100)
  }
})
