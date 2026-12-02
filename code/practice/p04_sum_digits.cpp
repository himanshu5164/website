#include <iostream>
using namespace std;

// Sum of the digits of n: the last digit, plus the sum of the rest
int digit_sum(long long n) {
    if (n < 10) {
        return n;                   // one digit left
    }
    return n % 10 + digit_sum(n / 10);
}

int main() {
    long long n;
    cin >> n;
    cout << digit_sum(n) << "\n";
    return 0;
}
