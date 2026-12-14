# CoreLab

Learn how C++20 handles a backend request in 12 short, interactive missions. Start with one pointer, then work up to concurrent queues and tail latency. Each mission takes about 10–15 minutes and connects one idea to Python.

![CoreLab showing a request on the stack pointing to a heap allocation](docs/playground.png)

## Run your own program

Open [CoreLab](https://corelab-cpp-visual-lab.nikworkgpt.chatgpt.site) with the owner's account. Choose **Write C++** to work on a separate draft, or **Edit code** to experiment with any mission. Each draft and its input are saved locally in the browser.

Try this small request counter. Enter `3` under **stdin**, press **Run & trace** (Ctrl+Enter or ⌘+Enter) and use the step controls to see the count change. Then change the input and rerun it.

```cpp
#include <iostream>
#include <memory>

int main() {
    int batch = 0;
    std::cin >> batch;
    auto count = std::make_unique<int>(0);
    for (int i = 0; i < batch; ++i) {
        ++*count;
    }
    auto result = std::move(count);
    std::cout << *result << '\n';
}
```

The first run loads about 34 MB of compiler and parser files. A Web Worker parses the source with Tree-sitter, adds observation points, and runs Clang 22 targeting wasm32-wasi with GNU C++20. The worker returns a recorded execution for forward and backward playback. Your source and input stay in the browser.

The terminal shows final output. The board shows the output reached at the selected step. The memory panel marks changes in the current function. It can preview initialized scalars, arrays, strings, vectors, pointers and smart pointers. Addresses refer to WebAssembly memory. CPU activity names describe the source operation. They do not represent physical registers, clock cycles or exact assembly instructions.

### Limits

- Use single-file, single-threaded C++ without host files, network access or OS-specific APIs. Threaded missions still include guided traces and run natively on the local Python server.
- The trace stops at 400 events or 90 seconds. It samples selected statements and up to 18 watched names per scope. A return shows the state just before evaluating the return expression.
- Custom objects may appear as `object`. Directly initialized scalar `new` expressions and simple `delete` statements can show allocation and release. The tracer does not dereference raw pointers. Complex expressions, macros, aliasing, exceptional paths and unsupported syntax can produce incomplete traces. Probes affect memory layout and execution time. Use a debugger or profiler for production diagnosis.
- The editor reports compiler errors. If a valid program cannot be instrumented, it can still display output without a trace.

## Run locally

Install Node.js 22 or later, Python 3.10+ and a C++20 compiler such as GCC 12+. From the repository root on Linux or macOS run the following commands.

```sh
npm ci
npm run build
python3 server.py
```

Open [localhost on port 3000](http://localhost:3000). Set `CXX=clang++` if preferred. The local server compiles and caches only the bundled examples and solutions. Your edits use the browser worker. Only run this development server with trusted lesson files.

To make a complete single-file download after building, run `python3 tools/portable.py CoreLab-offline.html`. Open that HTML in a recent browser with WebAssembly support. The smaller `corelab.html` contains the lessons alone. Static and offline guided missions show expected output. **Edit code** uses actual compilation in the full version.

## A first mission

1. Start at **Transfer ownership**. The integer 42 represents a tiny request. Find the arrow from the local pointer `request` to allocation A.
2. Press **→**. Which label changed? Check whether A still holds 42. Select the stack, CPU, heap or I/O to inspect it. Use **Explain this line** for a syntax breakdown.
3. Check the output. What would happen if the worker had to hand the buffer back after printing?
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
npm run build
npm test
python3 tests/check.py
```

The Node suite runs the compiler bundle against editable programs, error cases, and the step limit. The Python check runs all 24 guided programs. Mission 3 deliberately exits with status 1 on the early return. Mission 9 can report different growth counts across standard libraries.

For the optional browser tests, install Python Playwright and Chromium, start the server and run `python3 tests/browser.py`. Set the `CHROMIUM` environment variable to use a system Chromium executable.

## Credits

Inter and JetBrains Mono are bundled under the SIL Open Font License. Lucide icons are included with their license. See the license files in `web/fonts` and `web`.

The in-browser runtime uses @live-codes/clang-wasm, web-tree-sitter and the VS Code C++ grammar build. The build copies their notices to `web/runtime/notices.txt`.
