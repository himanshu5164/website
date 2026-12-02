// Chapter 4: Fibonacci the slow way -- count the calls
#include <iostream>
using namespace std;

long long calls = 0;                        // how many times fib() runs

long long fib(int n) {
    calls = calls + 1;
    if (n <= 1) {
        return n;                           // fib(0) = 0, fib(1) = 1
    }
    return fib(n - 1) + fib(n - 2);         // two smaller calls
}

int main() {
    for (int n = 1; n <= 5; n = n + 1) {
        calls = 0;
        long long answer = fib(n);
        cout << "fib(" << n << ") = " << answer << "  calls = " << calls << "\n";
    }
    return 0;
}
