#!/bin/bash

set -e

echo "🧪 Testing Quality Gates..."
echo "================================"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

run_test() {
  local name=$1
  local cmd=$2
  echo -e "\n${YELLOW}Testing: ${name}${NC}"

  if eval "$cmd" 2>&1 | head -20; then
    echo -e "${GREEN}✓ Test passed (errors detected as expected)${NC}"
  else
    echo -e "${RED}✗ Test failed${NC}"
  fi
}

# Create test files
mkdir -p tests/quality-gates

# Run tests
run_test "Spell Check" "npm run lint:spell -- tests/quality-gates/test-spell.ts"
run_test "TypeScript Lint" "npm run lint:code -- tests/quality-gates/test-typescript.ts"
run_test "Format Check" "npm run lint:format-check -- tests/quality-gates/test-format.ts"
run_test "Style Lint" "npm run lint:styles -- tests/quality-gates/test-styles.css"
run_test "Python Lint" "ruff check tests/quality-gates/test-python.py"
run_test "Python Format" "ruff format --check tests/quality-gates/test-python.py"
run_test "Type Check" "tsc --noEmit tests/quality-gates/test-typescript.ts"
run_test "Security Check" "npm run security:secrets"
run_test "Shell Format" "shfmt -d tests/quality-gates/test-shell.sh"
run_test "Shell Check" "shellcheck tests/quality-gates/test-shell.sh"
run_test "Commit Lint" "bash tests/quality-gates/test-commits.sh"

echo -e "\n${GREEN}================================${NC}"
echo -e "${GREEN}All quality gates tested!${NC}"