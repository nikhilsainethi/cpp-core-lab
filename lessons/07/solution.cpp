#include <atomic>
#include <iostream>
#include <thread>

int main() {
    std::atomic<int> hits{0};
    auto hit = [&] {
        hits.fetch_add(2);
    };
    std::thread a(hit), b(hit);
    a.join();
    b.join();
    std::cout << hits.load();
}
