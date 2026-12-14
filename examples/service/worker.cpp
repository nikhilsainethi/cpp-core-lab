#include "service.hpp"

void serve(int requests) {
    for (int i = 0; i < requests; ++i) {
        record_hit();
    }
}
