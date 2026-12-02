// Chapter 4: fast power -- halve the exponent on every call
#include <iostream>
using namespace std;

int calls = 0;                              // how many times power() runs

long long power(long long a, int b) {
    calls = calls + 1;
    if (b == 0) {
        return 1;                           // anything to the power 0 is 1
    }
    long long half = power(a, b / 2);       // a^(b/2), worked out only once
    if (b % 2 == 0) {
        return half * half;                 // even b: a^b = half * half
    } else {
        return half * half * a;             // odd b: one extra a
    }
}

int main() {
    cout << power(2, 10) << " in " << calls << " calls\n";
    calls = 0;
    cout << power(3, 13) << " in " << calls << " calls\n";
    calls = 0;
    cout << power(2, 62) << " in " << calls << " calls\n";
    return 0;
}
