#include <iostream>
#include <memory>
#include <utility>

int main() {
    auto request = std::make_unique<int>(42);

    auto worker = std::move(request);

    std::cout << *worker << '\n';

    request = std::move(worker);
    return 0;
}
