# LuauCheckup

A small offline checker for Roblox Luau scripts. Paste a script into the browser or scan a whole folder from the command line. The interface and diagnostics are in French.

## Try it in a minute

Download the ZIP, extract it and open **index.html** in a modern browser. Keep **audit.js** beside it. The built-in example shows three findings. Load **examples/after.luau** to compare the revised version. No install or account is required. The checker reads scripts as text and never runs them.

## What it checks

| ID | Pattern | Suggested review |
| --- | --- | --- |
| R01 | Bare wait() | Consider task.wait and review timing |
| R02 | Bare spawn() or delay() | Check scheduling before switching to the task library |
| R03 | :connect() | Check whether :Connect() is intended |
| R04 | print() or warn() | Decide which logs should stay in production |
| R05 | :WaitForChild() with no timeout | Consider a timeout and handle a missing instance |

## Command line

Use Node.js 20 or newer. No packages to install.

~~~sh
node test.js
node check.js examples/before.luau
node check.js examples/after.luau
node check.js path/to/src
~~~

The CLI scans .lua and .luau files recursively and skips symbolic links, .git and node_modules. It prints the file, line, column, rule ID and message. Exit codes are 0 for no findings, 1 for findings and 2 for usage or I/O errors.

## Scope

This is a lexical checker. It reports at most one match per rule per line. It masks common strings and comments, including entire interpolated strings. It can miss multiline calls and nested arguments or flag locally defined functions. It does not measure runtime performance or detect memory leaks. Review findings in Studio before editing gameplay code.

## Contributing

Include a minimal Luau example, the expected finding and a counterexample that should stay clean. Add both to test.js and run the test suite before opening a pull request.
