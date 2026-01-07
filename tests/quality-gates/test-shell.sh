#!/bin/bash

# ShellCheck will catch these issues

# SC2086: Double quote to prevent globbing and word splitting
echo $PATH

# SC2006: Use $(...) notation instead of legacy backticked `...`
current_date=`date`

# SC2155: Declare and assign separately to avoid masking return values
export var=$(failing_command)

# SC2046: Quote to prevent word splitting
rm $(find . -name "*.tmp")

# SC2164: Use 'cd ... || exit' in case cd fails
cd /nonexistent/path
echo "Current directory: $(pwd)"

# SC2035: Use ./*glob* or -- *glob* so names with dashes won't become options
rm *.log

# SC2236: Use -n instead of ! -z
if [ ! -z "$var" ]; then
  echo "var is set"
fi

# SC2068: Double quote array expansions
args=("arg1" "arg2")
command $args

# SC2181: Check exit code directly with e.g. 'if mycmd;'
some_command
if [ $? -eq 0 ]; then
  echo "success"
fi