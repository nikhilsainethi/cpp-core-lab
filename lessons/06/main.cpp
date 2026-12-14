#include <iostream>
#include <thread>

int main() {
    int result = 0;
    std::thread job([&] {
        result = 21;
    });
    job.join();
    std::cout << result;
}
