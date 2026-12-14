#include <iostream>
#include <vector>

using Bytes = std::vector<unsigned char>;

bool copied(const Bytes& data, const Bytes& src) {
    return data.data() != src.data();
}

int main() {
    Bytes body(4096, 1);
    std::cout << copied(body, body);
}
