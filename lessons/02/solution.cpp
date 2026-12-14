#include <iostream>
#include <string>
#include <string_view>

int main() {
    std::string path = "/api";
    std::string label(path);
    path[1] = 'v';
    std::cout << label << '\n';
}
