#include <iostream>

struct Lease {
    Lease() { std::cout << "open "; }
    ~Lease() { std::cout << "close "; }
};

int main() {
    Lease db;
    bool valid = true;
    if (!valid) return 1;
    std::cout << "query ";
}
