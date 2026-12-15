// Isometric schematic. Hardware and logical storage are intentionally layered.
const parts = {
  stack: [
    "Stack",
    "#56baff",
    "The stack label represents local values in RAM. Entering a function creates a frame for its local variables. Each thread has its own stack. An owning pointer can live here while its target lives elsewhere.",
  ],
  cpu: [
    "CPU",
    "#43f5cf",
    "A core executes the compiled instructions. Threads can share a core or run on different cores. Real builds may keep local values in registers.",
  ],
  heap: [
    "Heap",
    "#b794ff",
    "These RAM modules represent dynamically allocated storage. Both stack and heap can use the same physical RAM. Caches and virtual addresses are simplified here.",
  ],
  io: [
    "I/O",
    "#ffbf68",
    "Service boundaries include network sockets, disks and logs. Here the screen represents the standard output stream.",
  ],
};
