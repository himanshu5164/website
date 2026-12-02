#include <iostream>
using namespace std;

long long power(long long a, int b) {
    if (b == 0) {
        return 1;
    }
    long long half = power(a, b / 2);
    if (b % 2 == 0) {
        return half * half;
    } else {
        return half * half * a;
    }
}

int main() {
    long long a;
    int b;
    cin >> a >> b;
    cout << power(a, b) << "\n";
    return 0;
}
