#include <iostream>
using namespace std;

// Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a
long long gcd(long long a, long long b) {
    if (b == 0) {
        return a;
    }
    return gcd(b, a % b);
}

int main() {
    long long a, b;
    cin >> a >> b;
    cout << gcd(a, b) << "\n";
    return 0;
}
