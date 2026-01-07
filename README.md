# Setup Instructions

## 1. Initialize repository:

```bash
git init
npm install
python3 -m venv .venv
source .venv/bin/activate
sudo apt install shellcheck shfmt  # For Linux
winget install --id koalaman.shellcheck  # For Windows
# For shfmt on Windows: https://github.com/mvdan/sh/releases
pip install -r requirements-dev.txt
npx husky init
```

## 2. Install TruffleHog:

- Windows: Download binary from [Releases](https://github.com/trufflesecurity/trufflehog/releases)
  ```bash
  git clone https://github.com/trufflesecurity/trufflehog.git
  cd trufflehog; go install
  ```
- macOS:
  ```bash
  brew install trufflehog
  ```
- Linux:
  ```bash
  curl -sSfL https://github.com/trufflesecurity/trufflehog/releases/download/v3.92.4/trufflehog_3.92.4_linux_amd64.tar.gz | tar -xzf - -C ~/bin trufflehog
  echo 'export PATH="$HOME/bin:$PATH"' >> ~/.bashrc
  source ~/.bashrc
  trufflehog --version
  ```

## 3. Configure environment:

- Copy config files to project root
- Update paths in tsconfig.json
- Add project-specific words to cspell.config.yaml

## 4. Setup git hooks:

```bash
chmod +x .husky/pre-commit
chmod +x .husky/commit-msg
```

## 5. Run quality checks:

```bash
npm run lint
npm run lint:fix
```

## 6. Test commit message:

```bash
npm run commit:test
# Or try: git commit -m "feat: test message"
```

## 7. Test git hooks:

```bash
git add .
git commit -m "test: code quality checks"
```

# Quality Gate Stages

## Pre-commit (Local):

- Spell check (CSpell)
- Format check (Prettier, Ruff)
- Lint (ESLint, Ruff, Stylelint, Shellcheck)
- Type check (TypeScript, MyPy)

## Commit-msg (Local):

- Conventional commit validation (Commitlint)
- Type, scope, subject format checks
- Header length limit (100 chars)

## Pre-push (Local):

- All pre-commit checks
- Unit tests
- Build check

## CI Pipeline (GitHub Actions):

- All quality gates in parallel
- Integration tests
- Security audit (npm audit, pip-audit, TruffleHog)
- Coverage reporting
- Commit history validation

## PR Checks:

- All CI checks
- PR title validation
- Code review requirements

## Release:

- All checks passing
- Version bumping
- Changelog generation
- Tag creation

# Testing the Quality Gates

1. Run the test suite:

```bash
cp tests/quality-gates/test-secrets.env.example .env # For TruffleHog test
npm run test:quality-gates
```

2. Individual tests:

```bash
npm run lint:spell -- tests/quality-gates/test-spell.ts
npm run lint:code -- tests/quality-gates/test-typescript.ts
ruff check tests/quality-gates/test-python.py
shellcheck tests/quality-gates/test-shell.sh
```

3. Auto-fix tests:

```bash
npm run lint:fix
ruff check --fix tests/quality-gates/test-python.py
```

## Expected Results:

- All tools should detect errors in their respective test files
- Spell checker: 5+ spelling errors
- ESLint: 10+ violations
- Prettier: Multiple formatting issues
- Stylelint: 8+ CSS issues
- Ruff: 15+ Python violations
- ShellCheck: 9+ shell script issues
- TruffleHog: Multiple high-entropy strings (if .env is scanned)
