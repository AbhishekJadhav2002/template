#!/bin/bash

# Test script for commit message linting
# This script checks if commit messages follow the rules defined in commitlint.config.js

set -e

echo "🔍 Testing commit message linting..."

# Create a sample commit message file
cat > commit-msg-sample.txt <<EOL
fix: correct minor typos in code

This fixes a few typos in the codebase.
EOL

# Run commitlint against the sample commit message
npx commitlint --config commitlint.config.js --verbose --edit commit-msg-sample.txt

if [ $? -eq 0 ]; then
	echo "✅ Commit message passed linting."
	exit 0
else
	echo "❌ Commit message failed linting."
	exit 1
fi
