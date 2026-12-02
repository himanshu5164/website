#include <iostream>
using namespace std;

// Ways to climb n stairs taking 1 or 2 at a time
long long ways(int n) {
    if (n <= 2) {
        return n;                   // 1 stair: 1 way, 2 stairs: 2 ways
    }
    return ways(n - 1) + ways(n - 2);   // last move was 1 stair, or 2
}

int main() {
    int n;
    cin >> n;
    cout << ways(n) << "\n";
    return 0;
}
