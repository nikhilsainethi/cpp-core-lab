const serviceExample = {
  "main.cpp": "#include <iostream>\n#include <thread>\n#include \"service.hpp\"\n\nint main() {\n    std::thread east(serve, 2);\n    std::thread west(serve, 3);\n    east.join();\n    west.join();\n    std::cout << completed << '\\n';\n}\n",
  "service.hpp": "#pragma once\n\nextern int completed;\nvoid serve(int requests);\nvoid record_hit();\n",
  "worker.cpp": "#include \"service.hpp\"\n\nvoid serve(int requests) {\n    for (int i = 0; i < requests; ++i) {\n        record_hit();\n    }\n}\n",
  "metrics.cpp": "#include <mutex>\n#include \"service.hpp\"\n\nint completed = 0;\nstd::mutex gate;\n\nvoid record_hit() {\n    std::lock_guard lock(gate);\n    ++completed;\n}\n"
};
