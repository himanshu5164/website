// Chapter 13: memoization -- remember answers you already worked out
#include <iostream>
using namespace std;

int calls = 0;

long long fib(int n, long long memo[]) {
    calls++;
    if (n <= 1) {
        return n;
    }
    if (memo[n] != -1) {
        return memo[n];                     // worked out before
    }
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
    return memo[n];
}

int main() {
    long long memo[8] = {-1, -1, -1, -1, -1, -1, -1, -1};
    long long answer = fib(7, memo);
    cout << "fib(7) = " << answer << "\n";
    cout << "calls: " << calls << "\n";
    return 0;
}
