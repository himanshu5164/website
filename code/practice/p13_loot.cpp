#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long skip = 0;                     // best if the last house is skipped
    long long take = 0;                     // best if the last house is taken
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        long long new_take = skip + x;
        skip = max(skip, take);
        take = new_take;
    }
    cout << max(skip, take) << "\n";
    return 0;
}
