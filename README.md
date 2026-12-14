# CoreLab

Learn how C++20 handles a backend request in 12 short, interactive missions. Start with one pointer, then work up to concurrent queues and tail latency. Each mission takes about 10–15 minutes and connects one idea to Python.

![CoreLab showing a request on the stack pointing to a heap allocation](docs/playground.png)

## Start playing

**Without installing anything**, open `web/index.html` in a modern browser after cloning the repository. To make a portable single file, run `python3 build.py` and open `corelab.html`. Offline mode uses expected output. The visualizations, exercises and explanations all work offline.

**For real C++ execution**, install Python 3.10+ and a C++20 compiler such as GCC 12+. Run from the repository root on Linux or macOS.

```sh
python3 server.py
```

Open [localhost on port 3000](http://localhost:3000). Set `CXX=clang++` if preferred. The server compiles and runs the bundled examples on demand and caches their results until a source file changes or the server restarts. It accepts only existing numbered lessons and the names `main` or `solution`. Only run this development server with trusted lesson files.

## A first mission

1. Start at **Transfer ownership**. The integer 42 represents a tiny request. Find the arrow from the local pointer `request` to allocation A.
2. Press **→**. Which label changed? Check whether A still holds 42. Select the stack, CPU, heap or I/O to inspect it. Use **Explain this line** for a syntax breakdown.
3. Press **Run code**. What would happen if the worker had to hand the buffer back after printing?
4. Select **Start challenge**. Pick a component and replace one line. A correct answer earns 100 XP on the first completion. Try again freely. Progress is stored locally in your browser.
5. Open **Explained solution** and play the comparison. The two programs print the same value. Watch when each one frees the allocation.

Use **Space** to play or pause when focus is outside the controls, **←** and **→** to step, or drag the timeline. If the animation is too fast, choose **0.5×**. Press **Esc** to leave a dialog or expanded view.

The visual trace covers selected statements. Addresses A and B, thread order and the growth policy in mission 9 are illustrative. A compiler can keep locals in registers, and stack and heap can share physical RAM. The I/O icon represents standard output. The diagrams do not sample a running processor.

## Practice path

| Missions | Topic | What you do |
| --- | --- | --- |
| 01–03 | Ownership | Move a unique pointer, preserve a string snapshot, release a connection on early return |
| 04–05 | Debugging | Find an invalid shard index and detect a partially parsed port |
| 06–08 | Concurrency | Join a worker, update an atomic metric and bound a queue under a mutex |
| 09–10 | Performance | Count vector growth events and remove a 4 KiB copy |
| 11–12 | Production scenarios | Keep an immutable routing snapshot alive and inspect p95 latency |

## Write your own patch

Download the example or copy it from a lesson. Edit the copy, compile it and run it. Open the separate `solution.cpp` when ready to compare.

```sh
cp lessons/01/main.cpp practice.cpp
g++ -std=c++20 -Wall -Wextra -pthread -g practice.cpp -o practice
./practice
```

For mission 4, compile with debug information, set a breakpoint at `main.cpp:9` and compare `i` with `shards.size()` before executing the lookup.

## Maintain and test

Each numbered folder contains two complete programs and a `lesson.json`. A trace step stores its line number, highlighted part, title, explanation and four values in stack, CPU, heap and I/O order. A replay frame stores a title, two lanes and a narration. After editing a lesson, regenerate `web/course.js` and the portable HTML.

```sh
python3 build.py
python3 tests/check.py
```

The test runs all 24 programs. Mission 3 deliberately exits with status 1 on the early return. Mission 9 can report different growth counts across standard libraries.

For the optional browser tests, install Python Playwright and Chromium, start the server and run `python3 tests/browser.py`. Set the `CHROMIUM` environment variable to use a system Chromium executable.

## Credits

Inter and JetBrains Mono are bundled under the SIL Open Font License. Lucide icons are included with their license. See the license files in `web/fonts` and `web`.
