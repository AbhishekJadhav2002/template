function testFileFilter(file) {
  // Exclude files in the tests/quality-gates/ directory
  return !file.includes('tests/quality-gates/')
}

/**
 * @type {import('lint-staged').Configuration}
 */
module.exports = {
  '*.{js,jsx,ts,tsx}': files => {
    const filteredFiles = files.filter(testFileFilter)
    if (filteredFiles.length === 0) {
      return []
    }
    return [
      `cspell lint ${filteredFiles.join(' ')} --no-must-find-files  --config cspell.config.yaml --color always`,
      `eslint --fix ${filteredFiles.join(' ')}`,
      `prettier --config config/.prettierrc.js --write ${filteredFiles.join(' ')}`
    ]
  },
  '*.{css,scss}': files => {
    const filteredFiles = files.filter(testFileFilter)
    if (filteredFiles.length === 0) {
      return []
    }
    return [
      `stylelint --config config/stylelint.js '${filteredFiles.join(' ')}' --fix`,
      `prettier --config config/.prettierrc.js --write ${filteredFiles.join(' ')}`
    ]
  },
  '*.{json,md,yml,yaml}': files => {
    const filteredFiles = files.filter(testFileFilter)
    if (filteredFiles.length === 0) {
      return []
    }
    return [
      `cspell lint ${filteredFiles.join(' ')} --no-must-find-files --config cspell.config.yaml`,
      `prettier --config config/.prettierrc.js --write ${filteredFiles.join(' ')}`
    ]
  },
  '*.py': files => {
    const filteredFiles = files.filter(testFileFilter)
    if (filteredFiles.length === 0) {
      return []
    }
    return [
      `cspell lint ${filteredFiles.join(' ')} --no-must-find-files --config cspell.config.yaml`,
      `ruff check --fix ${filteredFiles.join(' ')}`,
      `ruff format ${filteredFiles.join(' ')}`
    ]
  },
  '*.sh': files => {
    const filteredFiles = files.filter(testFileFilter)
    if (filteredFiles.length === 0) {
      return []
    }
    return [
      `cspell lint ${filteredFiles.join(' ')} --no-must-find-files --config cspell.config.yaml`,
      `shfmt -w ${filteredFiles.join(' ')}`,
      `shellcheck ${filteredFiles.join(' ')}`
    ]
  },
  '*.txt': files => {
    const filteredFiles = files.filter(testFileFilter)
    if (filteredFiles.length === 0) {
      return []
    }
    return [`cspell lint ${filteredFiles.join(' ')} --no-must-find-files --config cspell.config.yaml`]
  }
}
