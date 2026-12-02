#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    long long amount;
    cin >> amount;
    int coin[8] = {500, 100, 50, 20, 10, 5, 2, 1};
    long long used = 0;
    for (int i = 0; i < 8; i++) {
        used += amount / coin[i];
        amount %= coin[i];
    }
    cout << used << "\n";
    return 0;
}
