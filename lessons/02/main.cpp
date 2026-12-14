#include <iostream>
#include <string>
#include <string_view>

int main() {
    std::string path = "/api";
    std::string_view label(path);
    path[1] = 'v';
    std::cout << label << '\n';
}
