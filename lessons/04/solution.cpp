#include <iostream>
#include <stdexcept>
#include <vector>

int main() {
    std::vector<int> shards{3, 7, 9};
    auto i = shards.size() - 1;
    try {
        auto id = shards.at(i);
        std::cout << id;
    } catch (const std::out_of_range&) {
        std::cout << "invalid";
    }
}
