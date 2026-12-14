#include <iostream>
#include <vector>

int main() {
    std::vector<int> batch;
    int growths = 0;
    batch.reserve(8);
    for (int i = 0; i < 8; ++i) {
        auto before = batch.capacity();
        batch.push_back(i);
        growths += batch.capacity() != before;
    }
    std::cout << growths;
}
