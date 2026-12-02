#include <iostream>
using namespace std;

int main() {
    long long a, b;           // a * b can reach 10^18: too big for int, fine for long long
    cin >> a >> b;
    cout << a * b << "\n";
    return 0;
}
