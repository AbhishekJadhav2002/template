// This file has formatting issues that Prettier should catch

// Wrong indentation
export function badIndentation() {
      const value = 1
    return value
}

// Missing semicolons (if using semi: true)
// Wrong quotes (if using singleQuote: true)
const name = "John Doe";

// No trailing comma
const obj = {
  a: 1,
  b: 2
}

// Wrong spacing
const arr=[1,2,3]

// Line too long (over 120 chars)
const veryLongString = 'This is a very long string that exceeds the maximum line length configured in Prettier and should be wrapped'

// Unsorted imports (Prettier plugin)
import { z } from 'zod'
import { useState } from 'react'
import fs from 'node:fs'

export { badIndentation, name, obj, arr, veryLongString }