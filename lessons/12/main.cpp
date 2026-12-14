#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> ms{5, 90, 1, 4, 3,
                        2, 6, 7, 8, 9};
    std::sort(ms.begin(), ms.end());
    unsigned p = 50;
    auto rank = (p * ms.size() + 99) / 100;
    std::cout << ms.at(rank - 1);
}
