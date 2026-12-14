// Private trace channel in the WASI guest. No user-defined stream operators
// are invoked. Only a bounded preview of each recognized type is recorded.
#include <iostream>
#include <memory>
#include <vector>
#include <string>
#include <string_view>
#include <type_traits>
#include <cstdio>
#include <cstdlib>
namespace corelab_trace {
inline unsigned count = 0;
inline void start(int point) {
    std::cout.flush();
    std::fflush(stdout);
    if (++count > 400) { std::fputs("@TRACE@limit\n", stderr); std::exit(0); }
    std::fprintf(stderr, "@TRACE@%d", point);
}
inline void end() { std::fputs("@END@\n", stderr); }
inline void text(std::string_view s) {
    std::fputc('"', stderr);
    for (unsigned char c : s.substr(0, 48)) {
        if (c < 32 || c == '@' || c == '|' || c == '~' || c == '%')
            std::fprintf(stderr, "%%%02x", c);
        else std::fputc(c, stderr);
    }
    if (s.size() > 48) std::fputs("...", stderr);
    std::fputc('"', stderr);
}
template<class T> void scalar(const T& v) {
    if constexpr (std::is_same_v<T,bool>) std::fputs(v?"true":"false",stderr);
    else if constexpr (std::is_integral_v<T> && std::is_signed_v<T>) std::fprintf(stderr,"%lld",(long long)v);
    else if constexpr (std::is_integral_v<T>) std::fprintf(stderr,"%llu",(unsigned long long)v);
    else if constexpr (std::is_floating_point_v<T>) std::fprintf(stderr,"%.8g",(double)v);
    else if constexpr (std::is_same_v<T,std::string>) text(v);
    else if constexpr (std::is_pointer_v<T>) std::fprintf(stderr,"%p",(const void*)v);
    else std::fputs("object", stderr);
}
template<class T> void show(const T& v) { std::fputs("local~~", stderr); scalar(v); }
struct Allocation { const void* address; bool live; };
inline Allocation tracked[400]{};
inline unsigned total = 0;
inline void track(const void* p, bool live) {
    if(p && total < 400) tracked[total++] = {p, live};
}
template<class T> void show(T* const& p) {
    for(unsigned i=total;i>0;--i) {
        const auto& item=tracked[i-1];
        if(item.address==(const void*)p) {
            std::fprintf(stderr,"%s~%p~%s",item.live?"new":"freed",(const void*)p,item.live?"allocated":"released");
            return;
        }
    }
    std::fprintf(stderr, "pointer~%p~%s",(const void*)p, p?"address":"null");
}
template<class T> void owned(const T& p, const char* kind) {
    std::fprintf(stderr,"%s~%p~",kind,(const void*)p.get());
    if (!p) std::fputs("null",stderr);
    else if constexpr (requires { *p; }) scalar(*p);
    else std::fputs("array",stderr);
}
template<class T,class D> void show(const std::unique_ptr<T,D>& v){owned(v,"unique");}
template<class T> void show(const std::shared_ptr<T>& v){owned(v,"shared");}
template<class T,class A> void show(const std::vector<T,A>& v) {
    if constexpr (std::is_same_v<T,bool>) std::fputs("local~~vector of bool",stderr);
    else {
        std::fprintf(stderr,"vector~%p~[",(const void*)v.data());
        for (unsigned i=0;i<v.size() && i<8;i++){if(i)std::fputs(", ",stderr);scalar(v[i]);}
        if(v.size()>8)std::fputs(", …",stderr);
        std::fprintf(stderr,"] size %zu / cap %zu",v.size(),v.capacity());
    }
}
template<class T, size_t N> void show(const T (&a)[N]) {
    std::fputs("local~~[",stderr);
    for (unsigned i=0;i<N && i<8;i++) {if(i)std::fputs(", ",stderr);scalar(a[i]);}
    std::fputs(N>8?", …]":"]",stderr);
}
template<class T> void watch(const char* name, const T& value) {
    std::fprintf(stderr,"|%s~%p~",name, (const void*)std::addressof(value));
    show(value);
}
}
#line 1 "main.cpp"
