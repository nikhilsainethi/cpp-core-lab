#include <iostream>
#include <memory>
#include <thread>

int main() {
    auto route = std::make_shared<const int>(7);
    auto read = [route] {
        std::cout << *route;
    };
    route = std::make_shared<const int>(9);
    std::thread job(read);
    job.join();
}
