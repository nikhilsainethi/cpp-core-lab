#include <mutex>
#include "service.hpp"

int completed = 0;
std::mutex gate;

void record_hit() {
    std::lock_guard lock(gate);
    ++completed;
}
