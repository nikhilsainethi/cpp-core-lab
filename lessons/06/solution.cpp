#include <iostream>
#include <thread>

int main() {
    int result = 0;
    std::thread job([&] {
        result = 21;
    });
    job.join(); result *= 2;
    std::cout << result;
}
