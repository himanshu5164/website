#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    for (int test = 1; test <= t; test++) {
        long long n;
        cin >> n;
        // -3 % 2 is -1 in C++, so check "!= 0" instead of "== 1"
        if (n % 2 != 0) {
            cout << "Odd" << "\n";
        } else {
            cout << "Even" << "\n";
        }
    }
    return 0;
}
