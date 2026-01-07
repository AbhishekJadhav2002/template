// This file contains TypeScript/ESLint errors

import path from 'node:path' // unused import
import type Process from 'node:process' // unused type import

// Missing explicit return type
function calculateSum(a: number, b: number) {
  return a + b
}

// Using 'any' type
function processData(data: any) {
  return data.value
}

// Unused variable
const unusedVariable = 'never used'

// Missing consistent-type-imports
import { ReactNode } from 'react'

// Object injection vulnerability
function getValue(obj: Record<string, string>, key: string) {
  return obj[key] // security/detect-object-injection
}

// No error handling
async function fetchData(url: string) {
  const response = await fetch(url)
  return response.json()
}

// Unsorted imports (should be alphabetical)
import { zebra, apple, banana } from './utils'

// Nested ternary (unicorn rule)
const result = true ? (false ? 'a' : 'b') : 'c'

export { calculateSum, processData, getValue, fetchData, result }