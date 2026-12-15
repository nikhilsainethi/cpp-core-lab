# CoreLab

Learn C++ from your first line of code through a multithreaded backend service. Start with 12 short visual lessons, then try 12 backend missions on memory ownership, debugging, concurrency and performance. The missions connect familiar Python ideas to C++ and take about 10–15 minutes each.

## Start with zero experience

Open [Basics](https://nikhilsainethi.github.io/cpp-core-lab/#basics). Learn what a program is, why it needs a compiler and how the CPU follows your instructions.

1. Press **Next step**, press play, or select a line. Watch the highlighted part and the display. Read the data flow under the code from left to right.
2. Change the highlighted part of the small exercise under **Your turn**. Choose **Check answer** to see the new line, its effect and the updated screen. Each new lesson you solve earns 10 XP. Open **Explained solution** to see the change and why it works.
3. **Run & trace** compiles the example. **Run solution step by step** compiles the answer. Choose **Edit code** in the playground to experiment with the whole program.
4. Return to Basics to continue through output, variables, arithmetic, comparisons, decisions, loops, functions, headers, references, ownership and threads. Progress stays in your browser. You can revisit any lesson.

![Visual walkthrough of the first program](docs/basics.png)

## Take the computer apart

Select **Explore 3D** in Basics or the cube icon in Playground or Threads. Drag to rotate, scroll or pinch to zoom, then press **Explode** to separate the parts. Try selecting a memory stick or the processor. The arrow buttons beside the code step through the same trace as the lesson. Closing the viewer keeps your place.

For a quick experiment, step to the line that prints `Hello`. Solve the exercise by changing it to `Welcome`, then check the monitor. Open **Hardware hunt** and find four parts from clues about C++ instructions. The first complete round of four earns 30 XP. The game, labels and walkthrough work in the illustrated 2D view when WebGL is unavailable.

![The exploded model showing the print statement and its result](docs/inside.png)

The machine is a teaching model. A highlighted part shows the concept behind the current statement. Stack and heap can share physical RAM. The two virtual cores in a threaded trace represent one possible schedule. Try opening the cube at a lock event in the [worker service](https://nikhilsainethi.github.io/cpp-core-lab/#service) to watch the file, source line, active core, shared values and mutex owner change together.

## Backend missions

![CoreLab showing a request on the stack pointing to a heap allocation](docs/playground.png)

## Explore concurrency

In [Threads](https://nikhilsainethi.github.io/cpp-core-lab/#threads), edit a starter program or write your own. Including `<thread>` in the playground also opens the scheduler. Choose **Run & trace**, then click a colored timeline event to jump to that statement. The two virtual cores show which worker is running and any value it saved before writing. The shared memory panel shows observed shared locations and mutex ownership.

![Thread timeline showing a data race](docs/thread-lab.png)

| Experiment | What to look for |
| --- | --- |
| Lost update | Both workers read 0. In round robin each writes 1. Give one worker priority and the model can print 2. Both executions report a race. |
| Mutex | One worker holds the gate while the other waits. The second worker reads the first worker’s completed update. |
| Atomic | Each fetch-add performs one indivisible increment. Compare with separate atomic loads and stores. |
| Deadlock | Each worker needs a lock held by the other. Change the order so both acquire x before y, then rerun. |

Clang compiles a teaching model of your source into C++20 coroutines. Main runs until it waits. The scheduler then rotates among runnable workers or favors the first or last worker, depending on the selected policy. Each run records one interleaving. The model splits common non-atomic scalar updates into a load and a store. A native data race has undefined behavior, so the recorded result is illustrative.

Use up to eight named `std::thread` handles with a lambda or named worker, `join()`, one named mutex per guard, explicit lock/unlock, integer atomics and simple loops. Each preset has its own local draft. The model has no OS threads or true hardware timing. It does not cover thread pools, condition variables, arbitrary helpers, complex aliases, memory ordering or every C++ expression. It uses vector clocks for observed named variables, joins, creation and mutex handoffs. No warning is not a safety guarantee. Download your original file for a native toolchain. A simulated deadlock can hang a native run.

## Build a project

[Files](https://nikhilsainethi.github.io/cpp-core-lab/#files) has three separate workspaces. Each one saves files in this browser. Download a **ZIP** to take your original C++ files with you. Reset affects only the selected project.

- **First project** introduces a header, an implementation and a caller. Build it, follow the call into `counter.cpp`, inspect the argument and step back into `main.cpp`. Select **Machine view** to see memory.
- **Worker service** has two threads counting batches of requests. Each request is represented by one loop iteration in memory. There is no network listener.
- **My project** starts with just `main.cpp`. Use **New file** for a header such as `jobs.hpp`, then create `jobs.cpp`. The matching include is added for you. Add a declaration to the header, define it in the source file and include the header in the caller. **Manage** can rename or delete files. Renaming a header updates quoted includes. From the thread playground, **Open in Files** copies the current draft to this project's `main.cpp`.

![File explorer and build stages](docs/file-lab.png)

**Build & run** compiles each source file to an object, links the objects with wasm-ld and runs the result locally. The object sizes include observation code when tracing is enabled. The guide also covers preprocessed source, libraries, executables, templates, tests, CMake and Make. These extra files are reference examples.

### Follow a request across files

Open the [worker service](https://nikhilsainethi.github.io/cpp-core-lab/#service), select **Build & run** and try the following experiment.

1. Start in `main.cpp`. The `east` worker gets two requests and `west` gets three. The header `service.hpp` tells each source file how to call `serve` and `record_hit`.
2. Step into `worker.cpp` and then `metrics.cpp`. Watch which worker owns `gate` as it changes the shared `completed` count. The final output is 5. Select a file tab to jump to its first recorded event. A declaration-only header opens in the editor.
3. Select **Edit file** on the lock line in `metrics.cpp`. In the simulator only, remove the guard and rebuild. Jump to the first race and look at the two accesses. Compare the schedules. Restore the guard before compiling the example natively.
4. Change the request counts in `main.cpp`. Predict the new total, then check it by running again.

![The east worker waits while west holds the lock in metrics.cpp](docs/service-trace.png)

To run the original safe project with native threads from the repository root, use the following commands.

```sh
g++ -std=c++20 -pthread examples/service/*.cpp -o service
./service
```

The explorer supports up to 20 files, each up to 32,000 characters. Use simple filenames in one directory with the `.cpp` and `.hpp` suffixes. Use exactly one `int main()`. Threaded projects always record a trace. Use simple top-level worker functions and direct calls to void helpers for lock and scheduling steps. Ordinary value-returning helpers execute synchronously. Advanced templates, overloads, macros, nested namespaces and complex call expressions can exceed the simulator's capabilities.

## Run your own program

Open [CoreLab](https://nikhilsainethi.github.io/cpp-core-lab/). Choose **Write C++** to work on a separate draft, or **Edit code** to experiment with any mission. Each draft and its input are saved locally in the browser.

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

- Use portable C++ without host files, network access or OS-specific APIs. The standard editor traces a single file. Threaded missions also have guided traces and their supplied examples run natively on the local Python server.
- The trace stops at 400 events. Single-file runs have a 90-second time limit and projects have a 180-second limit. It samples selected statements and up to 18 watched names per scope. A return shows the state just before evaluating the return expression.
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

To make a complete single-file download after building, run `python3 tools/portable.py CoreLab-offline.html`. Open that HTML in a recent browser with WebAssembly support. The smaller `corelab.html` includes the walkthroughs and model without the compiler. Static and offline guided missions show expected output. **Edit code** uses actual compilation in the full version.

## GitHub Pages

[CoreLab is live on GitHub Pages](https://nikhilsainethi.github.io/cpp-core-lab/). GitHub serves the root of the `pages-site` branch. The source lives on `main`. Link directly to `#basics`, `#playground`, `#threads`, `#files`, `#missions` or `#service` under `/cpp-core-lab/`.

To reproduce the build from a clean source checkout, install Node.js 22+ and Python 3.10+, then run the following commands. The last command needs Python Playwright and Chromium.

```sh
npm ci
npm run build:pages
python3 tests/pages.py
```

The local test mounts `dist/` at the project path, compiles a beginner program, checks a guided example and follows a lock in the worker service. Static mode needs no backend. The `.nojekyll` file keeps GitHub Pages from processing the generated files.

Updates to `main` do not automatically change the published app. After testing, refresh the deployment branch from a clean build. Inspect the staged files before pushing, since this branch is public.

```sh
git fetch origin pages-site
git worktree add --detach ../corelab-public FETCH_HEAD
git -C ../corelab-public rm -r -- .
cp -R dist/. ../corelab-public/
git -C ../corelab-public add --all
git -C ../corelab-public diff --cached --stat
git -C ../corelab-public commit -m "Update CoreLab static build"
git -C ../corelab-public push origin HEAD:pages-site
git worktree remove ../corelab-public
```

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

## Rebuild the model

The app includes a Cycles rendering and compressed glTF model, so a normal web build needs no Blender installation. The live version loads the Three.js viewer and mesh when you open the model. The complete download embeds both.

To change the computer, use Blender 4.3, DejaVu Sans Bold and ImageMagick. Run the following commands from the repository root. The first script creates an editable scene. The export script merges meshes in memory by selectable collection. It leaves the source scene intact.

```sh
export CORELAB_OUT="$(mktemp -d)"
blender -b --factory-startup --python design/machine.py
blender -b "$CORELAB_OUT/CoreLab.blend" -o "$CORELAB_OUT/bench" -f 1
convert "$CORELAB_OUT/bench0001.png" -quality 91 web/machine/desk.webp
blender -b "$CORELAB_OUT/CoreLab.blend" --python design/export.py
gzip -n -9 -c "$CORELAB_OUT/corelab.glb" > web/machine/corelab.glb.gz
npm run build
```

The same Python scripts can run through Blender MCP in a fresh Blender scene. For a camera or geometry change, use `anchors.json` in the output directory to realign the labels in `web/machine.js` and the hit areas in `web/style.css`. The live 3D screen and separation offsets are in `tools/orbit.mjs`.

## Maintain and test

Each numbered folder contains two complete programs and a `lesson.json`. A trace step stores its line number, highlighted part, title, explanation and four values in stack, CPU, heap and I/O order. A replay frame stores a title, two lanes and a narration. After editing a lesson, regenerate `web/course.js` and the portable HTML.

```sh
npm run build
npm test
python3 tests/check.py
```

The Node suite runs the compiler bundle against editable programs, synchronization, data races, deadlocks, object linking, error cases and the step limit. The Python check runs all 24 guided programs. Mission 3 deliberately exits with status 1 on the early return. Mission 9 can report different growth counts across standard libraries.

For the optional browser tests, install Python Playwright and Chromium, start the server and run `python3 tests/browser.py`, `python3 tests/interactive.py`, `python3 tests/learning.py` and `python3 tests/machine.py`. Set the `CHROMIUM` environment variable to use a system Chromium executable.

To test the full offline download in a fresh browser with networking disabled, run `python3 tests/portable.py CoreLab-offline.html`.

## Credits

The original computer and Bit were created with Blender MCP and Blender. Three.js powers the 3D viewer. Its license is in `web/machine/three-LICENSE`.

Plus Jakarta Sans, Inter and JetBrains Mono are bundled under the SIL Open Font License. Lucide icons and the fflate ZIP library are bundled with their licenses. See the license files in `web/fonts` and `web`.

The standalone HTML bundles @noble/hashes for SHA-256 asset verification when a browser lacks Web Crypto. Its license is embedded in the worker.

The in-browser runtime uses @live-codes/clang-wasm, web-tree-sitter and the VS Code C++ grammar build. The build copies their notices to `web/runtime/notices.txt`.
