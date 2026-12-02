#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

long long ways[100005];

int main() {
    int n;
    cin >> n;
    ways[0] = 1;
    ways[1] = 1;
    for (int i = 2; i <= n; i++) {
        ways[i] = (ways[i - 1] + ways[i - 2]) % 1000000007;
    }
    cout << ways[n] << "\n";
    return 0;
}
