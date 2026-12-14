const course = [
  {
    "title": "Transfer ownership",
    "area": "Memory ownership",
    "goal": "Hand a request buffer to a worker without copying the payload.",
    "bridge": "Python’s worker = request adds another reference. A std::unique_ptr has one owner. Moving it leaves the original pointer empty.",
    "output": "42",
    "steps": [
      [
        6,
        "heap",
        "Allocate the buffer",
        "The number 42 stands in for the request data. make_unique stores it on the heap at A. The pointer request owns A.",
        "request → A",
        "allocate",
        "A = 42",
        "idle"
      ],
      [
        8,
        "stack",
        "Hand off ownership",
        "The worker pointer takes ownership of A. The request pointer becomes null. The integer stays put.",
        "worker → A",
        "move",
        "A = 42",
        "idle"
      ],
      [
        10,
        "io",
        "Read the payload",
        "The * operator follows worker to A. Only the value 42 goes to the output stream.",
        "worker → A",
        "read",
        "A = 42",
        "42"
      ],
      [
        12,
        "heap",
        "Release the buffer",
        "reset() destroys the integer and releases its storage. Both pointers are now empty.",
        "both null",
        "delete",
        "released",
        "42"
      ],
      [
        13,
        "cpu",
        "Leave the handler",
        "Both local pointers are destroyed at scope exit. Neither has anything left to free.",
        "cleared",
        "return 0",
        "released",
        "42"
      ]
    ],
    "question": "Immediately after the move, where does the value 42 live?",
    "answer": "heap",
    "why": "Only the pointer changes hands. The dynamically allocated integer stays at A.",
    "task": "After processing, send the same buffer back to request. Replace the reset call so request owns A and worker is empty.",
    "old": "worker.reset();",
    "options": [
      "request = worker;",
      "request = std::move(worker);",
      "request.reset();"
    ],
    "correct": 1,
    "solution": "Move assignment transfers the unique pointer back. Copy assignment is deleted, and resetting an empty request would do nothing. The new owner frees A automatically at scope exit.",
    "solout": "42",
    "replay": [
      [
        "Before the edit",
        "worker → A = 42|request ∅",
        "worker → A = 42|request ∅",
        "Both versions already printed 42. The worker is the only owner of allocation A."
      ],
      [
        "Run the highlighted line",
        "worker ∅|A released|request ∅",
        "worker ∅|request → A = 42",
        "reset() deletes the integer. Move assignment instead transfers its address and leaves worker empty. No bytes of the payload move."
      ],
      [
        "Leave the function",
        "both empty|no work",
        "request dies|A released",
        "The original freed A earlier. In the patch, request frees it at scope exit. Both print 42, but the patched handler can reuse A before returning."
      ]
    ],
    "src": "#include <iostream>\n#include <memory>\n#include <utility>\n\nint main() {\n    auto request = std::make_unique<int>(42);\n\n    auto worker = std::move(request);\n\n    std::cout << *worker << '\\n';\n\n    worker.reset();\n    return 0;\n}",
    "fixed": "#include <iostream>\n#include <memory>\n#include <utility>\n\nint main() {\n    auto request = std::make_unique<int>(42);\n\n    auto worker = std::move(request);\n\n    std::cout << *worker << '\\n';\n\n    request = std::move(worker);\n    return 0;\n}"
  },
  {
    "title": "Keep a label alive",
    "area": "Memory ownership",
    "goal": "Keep a route name valid when a request buffer gets reused.",
    "bridge": "A Python string slice gives you an immutable value. A C++ string_view borrows characters and observes changes in the original storage.",
    "output": "/vpi",
    "steps": [
      [
        6,
        "stack",
        "Store a path",
        "The local string owns its characters. A short string may fit inside the string object.",
        "path = /api",
        "init",
        "unused",
        "idle"
      ],
      [
        7,
        "stack",
        "Borrow characters",
        "The view keeps an address and a length. It does not keep path alive.",
        "label → path",
        "borrow",
        "unused",
        "idle"
      ],
      [
        8,
        "cpu",
        "Reuse the buffer",
        "Changing one existing character leaves the address valid. The view now sees /vpi.",
        "path = /vpi",
        "write",
        "unused",
        "idle"
      ],
      [
        9,
        "io",
        "Log the changed route",
        "Streaming the view reads the current characters. A delayed log can capture the wrong route.",
        "label → path",
        "read",
        "unused",
        "/vpi"
      ]
    ],
    "question": "Which region holds the local view object itself in our model?",
    "answer": "stack",
    "why": "label is a local object with automatic storage duration. The viewed characters belong to path.",
    "task": "Keep a snapshot of the original path so the log prints /api even after the edit.",
    "old": "std::string_view label(path);",
    "options": [
      "std::string label(path);",
      "auto& label = path;",
      "const auto* label = &path;"
    ],
    "correct": 0,
    "solution": "The string copy owns independent characters. A reference would observe the edit, and streaming the pointer would print an address. Use views only within a guaranteed stable lifetime.",
    "solout": "/api",
    "replay": [
      [
        "Create the label",
        "label → path|/api",
        "path /api|label /api",
        "The view points into path. The string copy has its own characters."
      ],
      [
        "Write path[1]",
        "label → path|/vpi",
        "path /vpi|label /api",
        "Only path is edited. The view observes that edit because it shares the same character storage."
      ],
      [
        "Log the label",
        "read path|log /vpi",
        "read copy|log /api",
        "The copy preserves the original route for logging, even if path later goes out of scope."
      ]
    ],
    "src": "#include <iostream>\n#include <string>\n#include <string_view>\n\nint main() {\n    std::string path = \"/api\";\n    std::string_view label(path);\n    path[1] = 'v';\n    std::cout << label << '\\n';\n}",
    "fixed": "#include <iostream>\n#include <string>\n#include <string_view>\n\nint main() {\n    std::string path = \"/api\";\n    std::string label(path);\n    path[1] = 'v';\n    std::cout << label << '\\n';\n}"
  },
  {
    "title": "Close every connection",
    "area": "Memory ownership",
    "goal": "Release a connection even when validation returns early.",
    "bridge": "Python’s with statement runs cleanup on exit. A C++ resource guard runs its destructor when the guard leaves scope, including during exception unwinding.",
    "output": "open close",
    "steps": [
      [
        9,
        "stack",
        "Acquire a lease",
        "Constructing db starts the lifetime of a local guard. The log models acquiring a database connection.",
        "db live",
        "construct",
        "unused",
        "open"
      ],
      [
        10,
        "cpu",
        "Validate input",
        "The request fails validation. The connection still belongs to db.",
        "db live",
        "false",
        "unused",
        "open"
      ],
      [
        11,
        "cpu",
        "Take the early return",
        "return starts leaving the scope. C++ must destroy live local objects before control returns.",
        "db live",
        "return 1",
        "unused",
        "open"
      ],
      [
        5,
        "io",
        "Observe cleanup",
        "The destructor logs close before main finishes with status 1. A real guard would return the connection to its pool.",
        "cleared",
        "destroy",
        "unused",
        "open close"
      ]
    ],
    "question": "Which region holds the local guard that triggers cleanup?",
    "answer": "stack",
    "why": "The automatic object db has a scope-bound lifetime. Its destructor runs even on the early return.",
    "task": "Simulate a valid request. Keep the guard and produce open query close.",
    "old": "bool valid = false;",
    "options": [
      "return 0;",
      "bool valid = false;",
      "bool valid = true;"
    ],
    "correct": 2,
    "solution": "The valid path reaches the query. At the closing brace db is destroyed as usual. This is RAII, where the object lifetime controls the resource. Real connection guards should also prevent accidental copies.",
    "solout": "open query close",
    "replay": [
      [
        "Construct the guard",
        "db live|open",
        "db live|open",
        "Construction records the acquisition before validation."
      ],
      [
        "Evaluate !valid",
        "!false → true|return 1",
        "!true → false|query",
        "The old handler exits immediately. The patched handler skips the return and performs its query."
      ],
      [
        "Destroy the guard",
        "open → close|status 1",
        "open → query → close|status 0",
        "The destructor runs in both paths. The scope determines when cleanup happens."
      ]
    ],
    "src": "#include <iostream>\n\nstruct Lease {\n    Lease() { std::cout << \"open \"; }\n    ~Lease() { std::cout << \"close \"; }\n};\n\nint main() {\n    Lease db;\n    bool valid = false;\n    if (!valid) return 1;\n    std::cout << \"query \";\n}",
    "fixed": "#include <iostream>\n\nstruct Lease {\n    Lease() { std::cout << \"open \"; }\n    ~Lease() { std::cout << \"close \"; }\n};\n\nint main() {\n    Lease db;\n    bool valid = true;\n    if (!valid) return 1;\n    std::cout << \"query \";\n}"
  },
  {
    "title": "Catch a bad index",
    "area": "Debugging",
    "goal": "Diagnose an off-by-one error in a shard routing table.",
    "bridge": "Python lists raise IndexError. vector::at throws std::out_of_range, while unchecked operator[] requires a valid index.",
    "output": "invalid",
    "steps": [
      [
        6,
        "heap",
        "Load the table",
        "The vector owns contiguous storage for three shard IDs. Its local control object tracks the size.",
        "size = 3",
        "init",
        "3 · 7 · 9",
        "idle"
      ],
      [
        7,
        "stack",
        "Inspect the index",
        "The index equals 3. In a debugger, compare i and shards.size() before stepping into at().",
        "i = 3",
        "load",
        "3 · 7 · 9",
        "idle"
      ],
      [
        9,
        "cpu",
        "Check the boundary",
        "at rejects index 3 before reading past the end. Control jumps to the matching handler.",
        "i = 3",
        "throw",
        "3 · 7 · 9",
        "idle"
      ],
      [
        12,
        "io",
        "Report invalid routing",
        "The catch block logs invalid. The valid zero-based indices were 0, 1 and 2.",
        "i = 3",
        "catch",
        "3 · 7 · 9",
        "invalid"
      ]
    ],
    "question": "Which component checks the bounds before a read?",
    "answer": "cpu",
    "why": "The processor executes the comparison generated for at(). The memory module does not know the vector length.",
    "task": "Route to the last shard in this guaranteed nonempty table. Make the index work for any positive size.",
    "old": "auto i = shards.size();",
    "options": [
      "auto i = 2;",
      "auto i = shards.size() - 1;",
      "auto i = shards.capacity();"
    ],
    "correct": 1,
    "solution": "Indices stop one before size. A fixed 2 only works for this input. Capacity measures reserved storage. Handle an empty table separately before subtracting in a live service.",
    "solout": "9",
    "replay": [
      [
        "Find the last index",
        "size = 3|i = 3",
        "size = 3|i = 3 − 1 = 2",
        "Three elements occupy positions 0, 1 and 2. Position 3 is just beyond the table."
      ],
      [
        "Look up the shard",
        "[3] [7] [9] → ✕",
        "[3] [7] [9] ← i",
        "at() checks i < size. Only the new index is in range."
      ],
      [
        "Choose a path",
        "throw → catch|invalid",
        "return id|9",
        "The exception handler runs only on the original path. Guard empty tables before subtracting."
      ]
    ],
    "src": "#include <iostream>\n#include <stdexcept>\n#include <vector>\n\nint main() {\n    std::vector<int> shards{3, 7, 9};\n    auto i = shards.size();\n    try {\n        auto id = shards.at(i);\n        std::cout << id;\n    } catch (const std::out_of_range&) {\n        std::cout << \"invalid\";\n    }\n}",
    "fixed": "#include <iostream>\n#include <stdexcept>\n#include <vector>\n\nint main() {\n    std::vector<int> shards{3, 7, 9};\n    auto i = shards.size() - 1;\n    try {\n        auto id = shards.at(i);\n        std::cout << id;\n    } catch (const std::out_of_range&) {\n        std::cout << \"invalid\";\n    }\n}"
  },
  {
    "title": "Trace a rejected port",
    "area": "Debugging",
    "goal": "Spot partial parsing before a bad configuration reaches production.",
    "bridge": "Python int(\"80x\") fails. C++ from_chars can parse a valid prefix and report the first unconsumed character without throwing.",
    "output": "80",
    "steps": [
      [
        6,
        "stack",
        "View a bad setting",
        "The view points at a string literal with static lifetime. Its length includes the trailing x.",
        "size = 3",
        "load",
        "unused",
        "idle"
      ],
      [
        8,
        "cpu",
        "Locate the end",
        "end points one past the last character. It marks where a complete parse would stop.",
        "end = +3",
        "add",
        "unused",
        "idle"
      ],
      [
        9,
        "cpu",
        "Stop at x",
        "The parser converts 80 and returns p at offset 2. The numeric prefix is valid so ec reports success.",
        "p = +2",
        "parse",
        "unused",
        "idle"
      ],
      [
        11,
        "stack",
        "Inspect the success flag",
        "Checking only ec overlooks the unconsumed suffix. Compare p with end in a debugger.",
        "ok = true",
        "compare",
        "unused",
        "idle"
      ],
      [
        12,
        "io",
        "Observe the false success",
        "The program accepts 80. A strict configuration loader should reject this input.",
        "port = 80",
        "write",
        "unused",
        "80"
      ]
    ],
    "question": "Where would you inspect the local variables p and end in this model?",
    "answer": "stack",
    "why": "Both pointer variables are locals. Their values point into static storage or just beyond it.",
    "task": "Require both successful conversion and consumption of the entire input. Print -1 on failure.",
    "old": "bool ok = ec == std::errc{};",
    "options": [
      "bool ok = p == end;",
      "bool ok = p != end;",
      "bool ok = ec == std::errc{} && p == end;"
    ],
    "correct": 2,
    "solution": "Check both conditions. An overflowing value can consume all characters while setting an error. A valid prefix can leave a suffix. Production port validation also needs a numeric range check.",
    "solout": "-1",
    "replay": [
      [
        "Scan the characters",
        "8 0 │ x|p = 2",
        "8 0 │ x|p = 2",
        "Both parsers consume two digits. The cursor stops before x, one character short of end."
      ],
      [
        "Validate the parse",
        "ec clear|accepted",
        "ec clear|p ≠ end|rejected",
        "The extra comparison catches the leftover x even though the numeric prefix parsed successfully."
      ],
      [
        "Return the setting",
        "ok → 80",
        "!ok → −1",
        "The patched loader signals failure so the caller can reject the configuration."
      ]
    ],
    "src": "#include <charconv>\n#include <iostream>\n#include <string_view>\n\nint main() {\n    std::string_view s = \"80x\";\n    int port = 0;\n    auto end = s.data() + s.size();\n    auto [p, ec] = std::from_chars(\n        s.data(), end, port);\n    bool ok = ec == std::errc{};\n    std::cout << (ok ? port : -1);\n}",
    "fixed": "#include <charconv>\n#include <iostream>\n#include <string_view>\n\nint main() {\n    std::string_view s = \"80x\";\n    int port = 0;\n    auto end = s.data() + s.size();\n    auto [p, ec] = std::from_chars(\n        s.data(), end, port);\n    bool ok = ec == std::errc{} && p == end;\n    std::cout << (ok ? port : -1);\n}"
  },
  {
    "title": "Join a worker",
    "area": "Concurrency",
    "goal": "Publish a worker result before the handler reads it.",
    "bridge": "Thread.join() in Python waits for completion. C++ join also creates a synchronization boundary for writes made by the finishing thread.",
    "output": "21",
    "steps": [
      [
        5,
        "stack",
        "Create the result slot",
        "The main thread owns a local integer. The worker will borrow it by reference.",
        "result = 0",
        "main",
        "unused",
        "idle"
      ],
      [
        6,
        "cpu",
        "Start a thread",
        "The lambda captures result by reference. The OS may run either thread first after launch.",
        "result live",
        "launch",
        "runtime",
        "idle"
      ],
      [
        7,
        "stack",
        "Write a result",
        "The worker writes through its reference. Main must wait before reading this non-atomic value.",
        "result = 21",
        "worker",
        "runtime",
        "idle"
      ],
      [
        9,
        "cpu",
        "Wait for completion",
        "A successful join synchronizes the worker’s completion with the return from join.",
        "result = 21",
        "joined",
        "runtime",
        "idle"
      ],
      [
        10,
        "io",
        "Publish the result",
        "Main can now safely read the final value. This trace shows one legal ordering.",
        "result = 21",
        "main",
        "runtime",
        "21"
      ]
    ],
    "question": "Which component executes the worker lambda?",
    "answer": "cpu",
    "why": "An OS thread is scheduled on a logical CPU. Starting a thread does not guarantee another physical core.",
    "task": "Return twice the worker result. Preserve the synchronization before reading result.",
    "old": "job.join();",
    "options": [
      "job.join(); result *= 2;",
      "result *= 2; job.join();",
      "job.detach(); result *= 2;"
    ],
    "correct": 0,
    "solution": "Only the first ordering guarantees the worker has finished before the read-modify-write. Reading first can race. Detaching also risks a reference outliving its target.",
    "solout": "42",
    "replay": [
      [
        "Run the worker",
        "worker → 21",
        "worker → 21",
        "The worker writes into the local result by reference."
      ],
      [
        "Wait for completion",
        "join → 21",
        "join → 21",
        "Returning from join guarantees the write is visible to main."
      ],
      [
        "Transform on main",
        "read → 21",
        "21 × 2 → 42",
        "Only the patch multiplies after joining. Moving that read earlier could introduce a data race."
      ]
    ],
    "src": "#include <iostream>\n#include <thread>\n\nint main() {\n    int result = 0;\n    std::thread job([&] {\n        result = 21;\n    });\n    job.join();\n    std::cout << result;\n}",
    "fixed": "#include <iostream>\n#include <thread>\n\nint main() {\n    int result = 0;\n    std::thread job([&] {\n        result = 21;\n    });\n    job.join(); result *= 2;\n    std::cout << result;\n}"
  },
  {
    "title": "Count concurrent requests",
    "area": "Concurrency",
    "goal": "Update one metric from two threads without losing increments.",
    "bridge": "Python’s GIL is no general guarantee for compound updates. C++ offers atomic operations for a single shared value.",
    "output": "2",
    "steps": [
      [
        6,
        "stack",
        "Set up a shared counter",
        "A local variable can be shared by reference. Its storage duration alone gives no race protection.",
        "hits = 0",
        "main",
        "unused",
        "idle"
      ],
      [
        10,
        "cpu",
        "Launch two workers",
        "Each worker runs the same callback. Their order is unspecified.",
        "hits = 0",
        "A + B",
        "runtime",
        "idle"
      ],
      [
        8,
        "cpu",
        "Worker A increments",
        "In this possible order A runs first. fetch_add reads and updates as one indivisible operation.",
        "hits = 1",
        "A +1",
        "runtime",
        "idle"
      ],
      [
        8,
        "cpu",
        "Worker B increments",
        "The second update operates on 1. The counter cannot lose an increment.",
        "hits = 2",
        "B +1",
        "runtime",
        "idle"
      ],
      [
        13,
        "io",
        "Collect the metric",
        "Both joins have completed. The final count is 2 whichever worker ran first.",
        "hits = 2",
        "joined",
        "runtime",
        "2"
      ]
    ],
    "question": "Which unit executes the atomic read-modify-write operation?",
    "answer": "cpu",
    "why": "The processor executes the atomic operation, possibly with runtime support. The implementation enforces atomicity.",
    "task": "Each callback now accounts for two hits. Preserve one atomic read-modify-write per callback.",
    "old": "hits.fetch_add(1);",
    "options": [
      "hits.store(hits.load() + 2);",
      "hits.fetch_add(2);",
      "hits.store(2);"
    ],
    "correct": 1,
    "solution": "fetch_add(2) serializes the two changes to this counter. Separate atomic loads and stores can still lose a logical update. This counter alone does not guard a compound data structure.",
    "solout": "4",
    "replay": [
      [
        "Initialize the metric",
        "hits = 0",
        "hits = 0",
        "Two callbacks each represent two hits in the new workload."
      ],
      [
        "First atomic operation",
        "0 + 1 → 1",
        "0 + 2 → 2",
        "A single fetch_add commits each increment. Either worker can be first."
      ],
      [
        "Second atomic operation",
        "1 + 1 → 2",
        "2 + 2 → 4",
        "The next operation sees the first update. Both joins finish before the count is read."
      ]
    ],
    "src": "#include <atomic>\n#include <iostream>\n#include <thread>\n\nint main() {\n    std::atomic<int> hits{0};\n    auto hit = [&] {\n        hits.fetch_add(1);\n    };\n    std::thread a(hit), b(hit);\n    a.join();\n    b.join();\n    std::cout << hits.load();\n}",
    "fixed": "#include <atomic>\n#include <iostream>\n#include <thread>\n\nint main() {\n    std::atomic<int> hits{0};\n    auto hit = [&] {\n        hits.fetch_add(2);\n    };\n    std::thread a(hit), b(hit);\n    a.join();\n    b.join();\n    std::cout << hits.load();\n}"
  },
  {
    "title": "Protect a shared queue",
    "area": "Concurrency",
    "goal": "Serialize writes to a batch queue with a scoped mutex guard.",
    "bridge": "Python’s with lock and C++ lock_guard both release a lock on scope exit. A C++ named guard lasts until the enclosing scope ends.",
    "output": "2",
    "steps": [
      [
        8,
        "stack",
        "Create shared state",
        "The mutex and vector object live in main. Both workers use references to the same pair.",
        "q size 0",
        "main",
        "empty",
        "idle"
      ],
      [
        13,
        "cpu",
        "Dispatch producers",
        "A and B both need to modify the vector. This trace lets A enter first.",
        "q size 0",
        "A + B",
        "runtime",
        "idle"
      ],
      [
        10,
        "cpu",
        "Enter the critical section",
        "A acquires m. B cannot enter the guarded region until A releases the same mutex.",
        "A owns m",
        "lock",
        "runtime",
        "idle"
      ],
      [
        11,
        "heap",
        "Append the first item",
        "The vector obtains storage. Its size and storage can change together under the lock.",
        "q size 1",
        "A push",
        "7",
        "idle"
      ],
      [
        11,
        "heap",
        "Append the second item",
        "A’s guard was destroyed on return. B acquires the mutex and appends one more item.",
        "q size 2",
        "B push",
        "7 · 7",
        "idle"
      ],
      [
        15,
        "io",
        "Read after joining",
        "Only main remains active. There are no concurrent writers during size().",
        "q size 2",
        "joined",
        "7 · 7",
        "2"
      ]
    ],
    "question": "Which region holds the vector elements after insertion?",
    "answer": "heap",
    "why": "The local vector manages a separate dynamic allocation for its contents.",
    "task": "Limit this queue to one item. Check capacity and insert while still holding m.",
    "old": "q.push_back(7);",
    "options": [
      "if (q.empty()) q.push_back(7);",
      "q.reserve(1); q.push_back(7);",
      "if (q.size() <= 1) q.push_back(7);"
    ],
    "correct": 0,
    "solution": "With the guard already alive, the check and insertion form one critical section. reserve only changes capacity. A size of one already fills the queue, so <= 1 lets a second item in.",
    "solout": "1",
    "replay": [
      [
        "A locks the queue",
        "A → [ ]|B waits",
        "A → [ ]|B waits",
        "Both producers use the same mutex. Only one can check or write at once."
      ],
      [
        "A appends and unlocks",
        "[7]|A releases m",
        "empty → insert|[7]",
        "The new check succeeds because the queue starts empty."
      ],
      [
        "B acquires the lock",
        "append → [7,7]|size 2",
        "not empty → skip|size 1",
        "B sees A’s insertion. Holding the lock across both the test and push prevents oversubscription."
      ]
    ],
    "src": "#include <iostream>\n#include <mutex>\n#include <thread>\n#include <vector>\n\nint main() {\n    std::mutex m;\n    std::vector<int> q;\n    auto push = [&] {\n        std::lock_guard guard(m);\n        q.push_back(7);\n    };\n    std::thread a(push), b(push);\n    a.join(); b.join();\n    std::cout << q.size();\n}",
    "fixed": "#include <iostream>\n#include <mutex>\n#include <thread>\n#include <vector>\n\nint main() {\n    std::mutex m;\n    std::vector<int> q;\n    auto push = [&] {\n        std::lock_guard guard(m);\n        if (q.empty()) q.push_back(7);\n    };\n    std::thread a(push), b(push);\n    a.join(); b.join();\n    std::cout << q.size();\n}"
  },
  {
    "title": "Budget allocations",
    "area": "Performance",
    "goal": "Reserve space for a batch and observe how often the buffer grows.",
    "bridge": "Python lists grow automatically too. std::vector exposes capacity, so you can plan allocations and reason about invalidation.",
    "output": "2",
    "steps": [
      [
        7,
        "heap",
        "Reserve two slots",
        "In a typical doubling implementation capacity is now 2. The standard only guarantees at least 2.",
        "size 0",
        "reserve",
        "cap 2",
        "idle"
      ],
      [
        10,
        "heap",
        "Append two items",
        "The first two pushes use existing space. No capacity change is counted yet.",
        "size 2",
        "push",
        "cap 2",
        "idle"
      ],
      [
        11,
        "cpu",
        "Count a growth",
        "In this example the third push grows capacity to 4. Reallocation invalidates all existing element pointers.",
        "growths 1",
        "count",
        "cap 4",
        "idle"
      ],
      [
        11,
        "heap",
        "Grow again",
        "The fifth push grows capacity to 8 in this trace. Subsequent pushes fit.",
        "growths 2",
        "relocate",
        "cap 8",
        "idle"
      ],
      [
        13,
        "io",
        "Report reallocations",
        "This library grew twice in the loop. Growth policy varies across implementations. The initial reserve is excluded.",
        "size 8",
        "read",
        "cap 8",
        "2"
      ]
    ],
    "question": "What region receives the new backing buffer during a growth?",
    "answer": "heap",
    "why": "The vector replaces the dynamic buffer. The local vector object itself stays in place.",
    "task": "Avoid every growth inside the loop and keep exactly eight elements. Use the known batch size.",
    "old": "batch.reserve(2);",
    "options": [
      "batch.resize(8);",
      "batch.shrink_to_fit();",
      "batch.reserve(8);"
    ],
    "correct": 2,
    "solution": "reserve(8) guarantees enough capacity without changing the size. resize(8) would insert eight extra default values. Measure memory use as well as growth events when choosing a production limit.",
    "solout": "0",
    "replay": [
      [
        "Reserve storage",
        "[ _ _ ]|size 0",
        "[ _ _ _ _ _ _ _ _ ]|size 0",
        "reserve prepares storage without adding elements. These frames show a typical doubling implementation."
      ],
      [
        "Insert item three",
        "2 → 4 slots|1 growth",
        "8 slots|0 growths",
        "The old buffer fills and is replaced. All eight planned elements fit in the patched buffer."
      ],
      [
        "Insert item eight",
        "4 → 8 slots|2 growths",
        "8 slots|0 growths",
        "Both batches now contain eight integers. The patch avoids allocation and relocation during insertion."
      ]
    ],
    "src": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> batch;\n    int growths = 0;\n    batch.reserve(2);\n    for (int i = 0; i < 8; ++i) {\n        auto before = batch.capacity();\n        batch.push_back(i);\n        growths += batch.capacity() != before;\n    }\n    std::cout << growths;\n}",
    "fixed": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> batch;\n    int growths = 0;\n    batch.reserve(8);\n    for (int i = 0; i < 8; ++i) {\n        auto before = batch.capacity();\n        batch.push_back(i);\n        growths += batch.capacity() != before;\n    }\n    std::cout << growths;\n}"
  },
  {
    "title": "Eliminate a payload copy",
    "area": "Performance",
    "goal": "Find an unnecessary deep copy in a hot request handler.",
    "bridge": "Python passes an object reference by assignment. Passing a C++ vector lvalue by value copies its elements into an independent vector.",
    "output": "1",
    "steps": [
      [
        11,
        "heap",
        "Build the payload",
        "body owns a contiguous block of 4096 bytes. Its nonempty data pointer identifies this storage.",
        "body → A",
        "fill",
        "A · 4 KiB",
        "idle"
      ],
      [
        12,
        "cpu",
        "Pass two arguments",
        "Both expressions name body. The parameter types decide whether to copy or borrow.",
        "body → A",
        "call",
        "A · 4 KiB",
        "idle"
      ],
      [
        6,
        "heap",
        "Copy the first argument",
        "data is a by-value copy of an lvalue. src is a reference to the original.",
        "data → B",
        "copy",
        "A + B",
        "idle"
      ],
      [
        7,
        "cpu",
        "Compare addresses",
        "The two live nonempty vectors use different buffers. The comparison returns true.",
        "src → A",
        "compare",
        "A + B",
        "idle"
      ],
      [
        12,
        "io",
        "Print the diagnostic",
        "The temporary copy is destroyed by the end of the statement. The true result prints as 1.",
        "body → A",
        "return",
        "A · 4 KiB",
        "1"
      ]
    ],
    "question": "Where is the redundant 4096-byte payload stored?",
    "answer": "heap",
    "why": "Each nonempty vector in this example has its own dynamic buffer.",
    "task": "Borrow the first argument as read-only data. Make the diagnostic print 0 without changing the comparison.",
    "old": "Bytes data",
    "options": [
      "const Bytes data",
      "const Bytes& data",
      "Bytes&& data"
    ],
    "correct": 1,
    "solution": "const Bytes& binds to the existing body without copying. A const by-value parameter still copies. An rvalue reference cannot bind to this lvalue. Do not retain the reference beyond the lifetime of body.",
    "solout": "0",
    "replay": [
      [
        "Create the request",
        "body → A|4 KiB",
        "body → A|4 KiB",
        "The original body owns one contiguous payload."
      ],
      [
        "Bind the parameters",
        "src → A|data → B",
        "src → A|data → A",
        "A by-value vector parameter duplicates A into B. A const reference reads the original buffer directly."
      ],
      [
        "Compare addresses",
        "B ≠ A → 1",
        "A = A → 0",
        "The diagnostic reports whether storage differs. The patch avoids the extra 4096-byte copy."
      ]
    ],
    "src": "#include <iostream>\n#include <vector>\n\nusing Bytes = std::vector<unsigned char>;\n\nbool copied(Bytes data, const Bytes& src) {\n    return data.data() != src.data();\n}\n\nint main() {\n    Bytes body(4096, 1);\n    std::cout << copied(body, body);\n}",
    "fixed": "#include <iostream>\n#include <vector>\n\nusing Bytes = std::vector<unsigned char>;\n\nbool copied(const Bytes& data, const Bytes& src) {\n    return data.data() != src.data();\n}\n\nint main() {\n    Bytes body(4096, 1);\n    std::cout << copied(body, body);\n}"
  },
  {
    "title": "Publish a snapshot",
    "area": "Concurrency",
    "goal": "Share an immutable routing table with a background task.",
    "bridge": "Capturing a Python object usually shares its identity. Copying a C++ shared_ptr shares ownership of one object, while copying a vector duplicates its contents.",
    "output": "7",
    "steps": [
      [
        6,
        "heap",
        "Publish an immutable route",
        "A shared owner keeps the const integer alive. Its control block tracks ownership.",
        "route → A",
        "init",
        "A = 7",
        "idle"
      ],
      [
        7,
        "stack",
        "Capture an owner",
        "Capturing by value copies the shared pointer into the closure. Both owners refer to A.",
        "2 owners",
        "capture",
        "A = 7",
        "idle"
      ],
      [
        10,
        "stack",
        "Drop the original owner",
        "The local route becomes empty. The captured copy still owns the snapshot.",
        "1 owner",
        "reset",
        "A = 7",
        "idle"
      ],
      [
        11,
        "cpu",
        "Start a reader",
        "The thread gets a copy of the callable, including another shared owner. The closure in main remains alive.",
        "read → A",
        "launch",
        "A = 7",
        "idle"
      ],
      [
        8,
        "io",
        "Read stable data",
        "The worker reads 7. After join and scope exit the last owner releases the object.",
        "read → A",
        "read",
        "A = 7",
        "7"
      ]
    ],
    "question": "Where does the route value survive after the original pointer is reset?",
    "answer": "heap",
    "why": "The closure owns another shared pointer to the same dynamic object.",
    "task": "Make the main owner publish a new value of 9 while keeping the worker on the old snapshot of 7.",
    "old": "route.reset();",
    "options": [
      "route = std::make_shared<const int>(9);",
      "*route = 9;",
      "route.reset();"
    ],
    "correct": 0,
    "solution": "Replacing the local shared pointer changes only that owner. The lambda captured the old snapshot by value. Concurrent publication through one shared variable would require synchronization such as atomic<shared_ptr<T>>.",
    "solout": "7",
    "replay": [
      [
        "Capture by value",
        "route → A|read → A",
        "route → A|read → A",
        "Two shared owners keep the same immutable integer 7 alive."
      ],
      [
        "Change the main owner",
        "route ∅|read → A",
        "route → B = 9|read → A = 7",
        "Reassigning route creates a new object. It leaves the worker’s captured pointer unchanged."
      ],
      [
        "Invoke the closure",
        "read A → 7",
        "read A → 7|main B → 9",
        "The output stays 7. The patch also gives main a new snapshot for future tasks."
      ]
    ],
    "src": "#include <iostream>\n#include <memory>\n#include <thread>\n\nint main() {\n    auto route = std::make_shared<const int>(7);\n    auto read = [route] {\n        std::cout << *route;\n    };\n    route.reset();\n    std::thread job(read);\n    job.join();\n}",
    "fixed": "#include <iostream>\n#include <memory>\n#include <thread>\n\nint main() {\n    auto route = std::make_shared<const int>(7);\n    auto read = [route] {\n        std::cout << *route;\n    };\n    route = std::make_shared<const int>(9);\n    std::thread job(read);\n    job.join();\n}"
  },
  {
    "title": "Audit tail latency",
    "area": "Performance",
    "goal": "Calculate a nearest-rank percentile from a batch of request times.",
    "bridge": "Like Python’s sorted(), sorting takes work. std::sort mutates a range in place. Use a private sample buffer so readers never see a partially sorted range.",
    "output": "5",
    "steps": [
      [
        6,
        "heap",
        "Collect ten samples",
        "One request took 90 ms. The others took between 1 and 9 ms.",
        "n = 10",
        "ingest",
        "10 samples",
        "idle"
      ],
      [
        8,
        "cpu",
        "Sort the sample",
        "The processor reorders the vector’s elements in ascending order. The outlier moves to the end.",
        "n = 10",
        "sort",
        "1 … 90",
        "idle"
      ],
      [
        9,
        "stack",
        "Choose the percentile",
        "This program starts at the 50th percentile. Nearest rank uses a one-based position.",
        "p = 50",
        "load",
        "1 … 90",
        "idle"
      ],
      [
        10,
        "cpu",
        "Round up the rank",
        "For these small inputs integer division after adding 99 computes ceil(p × n / 100). The rank is 5.",
        "rank = 5",
        "divide",
        "1 … 90",
        "idle"
      ],
      [
        11,
        "io",
        "Report the median rank",
        "Index 4 gives 5 ms. This particular percentile definition does not average the middle pair.",
        "index = 4",
        "read",
        "1 … 90",
        "5 ms"
      ]
    ],
    "question": "Which unit performs the comparison work when sorting samples?",
    "answer": "cpu",
    "why": "The processor executes the comparisons and moves. The vector stores data in dynamic memory.",
    "task": "Expose the slow request by reporting p95 using the same nearest-rank definition.",
    "old": "unsigned p = 50;",
    "options": [
      "unsigned p = 90;",
      "unsigned p = 5;",
      "unsigned p = 95;"
    ],
    "correct": 2,
    "solution": "The rank is ceil(9.5) = 10. Index 9 gives 90 ms. A ten-sample p95 is noisy. Use larger windows and aggregatable histograms in production, and guard against empty samples and arithmetic overflow.",
    "solout": "90",
    "replay": [
      [
        "Order the requests",
        "1 … 5 … 9, 90",
        "1 … 5 … 9, 90",
        "Both programs sort ten durations. The slowest sample is at index 9."
      ],
      [
        "Calculate nearest rank",
        "50% × 10|rank 5",
        "95% × 10|9.5 → rank 10",
        "The calculation rounds up to a one-based rank."
      ],
      [
        "Read rank minus one",
        "ms[4] → 5 ms",
        "ms[9] → 90 ms",
        "The middle rank hides a slow request. At this sample size the p95 selects the maximum."
      ]
    ],
    "src": "#include <algorithm>\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> ms{5, 90, 1, 4, 3,\n                        2, 6, 7, 8, 9};\n    std::sort(ms.begin(), ms.end());\n    unsigned p = 50;\n    auto rank = (p * ms.size() + 99) / 100;\n    std::cout << ms.at(rank - 1);\n}",
    "fixed": "#include <algorithm>\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> ms{5, 90, 1, 4, 3,\n                        2, 6, 7, 8, 9};\n    std::sort(ms.begin(), ms.end());\n    unsigned p = 95;\n    auto rank = (p * ms.size() + 99) / 100;\n    std::cout << ms.at(rank - 1);\n}"
  }
];
