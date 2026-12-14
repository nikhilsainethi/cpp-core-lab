#include <charconv>
#include <iostream>
#include <string_view>

int main() {
    std::string_view s = "80x";
    int port = 0;
    auto end = s.data() + s.size();
    auto [p, ec] = std::from_chars(
        s.data(), end, port);
    bool ok = ec == std::errc{} && p == end;
    std::cout << (ok ? port : -1);
}
