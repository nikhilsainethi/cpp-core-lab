#include <iostream>
#include <mutex>
#include <thread>
#include <vector>

int main() {
    std::mutex m;
    std::vector<int> q;
    auto push = [&] {
        std::lock_guard guard(m);
        if (q.empty()) q.push_back(7);
    };
    std::thread a(push), b(push);
    a.join(); b.join();
    std::cout << q.size();
}
