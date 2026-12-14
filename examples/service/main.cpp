#include <iostream>
#include <thread>
#include "service.hpp"

int main() {
    std::thread east(serve, 2);
    std::thread west(serve, 3);
    east.join();
    west.join();
    std::cout << completed << '\n';
}
