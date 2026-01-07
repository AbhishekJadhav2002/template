"""This file contains Python linting and formatting errors."""



# Missing type hints
def calculate_sum(a, b):
    return a + b


# Using bare except
def risky_function():
    try:
        result = 1 / 0
    except:  # noqa: E722
        pass


# Unused variable
def unused_vars():
    unused = "never used"
    return "result"


# Using assert in production code
def validate_input(value):
    assert value > 0  # S101: Use of assert detected
    return value


# Hardcoded password (security issue)
PASSWORD = "admin123"  # S105: Possible hardcoded password


# Poor formatting
def bad_formatting(x,y,z):
    if x>0:
        return x+y+z
    return 0


# Import not at top
def delayed_import():
    import datetime
    return datetime.datetime.now()


# Line too long
very_long_variable_name = "This is a very long string that exceeds the maximum line length and should be split across multiple lines"


# Mutable default argument
def append_to_list(item, list_arg=[]):
    list_arg.append(item)
    return list_arg


# Using datetime without timezone
from datetime import datetime

now = datetime.now()  # DTZ005: datetime without timezone


# Debug breakpoint
def debug_function():
    breakpoint()  # T100: Trace found: breakpoint
    return "result"
