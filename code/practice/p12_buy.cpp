#include <iostream>
#include <algorithm>
using namespace std;

long long price[100005];

int main() {
    int n;
    long long money;
    cin >> n >> money;
    for (int i = 0; i < n; i++) {
        cin >> price[i];
    }
    sort(price, price + n);
    int bought = 0;
    while (bought < n && price[bought] <= money) {
        money -= price[bought];
        bought++;
    }
    cout << bought << "\n";
    return 0;
}
