#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long far = 0;
    bool ok = true;
    for (int i = 0; i < n; i++) {
        long long jump;
        cin >> jump;
        if (i > far) {
            ok = false;                     // this stone cannot be reached
        } else {
            far = max(far, i + jump);
        }
    }
    cout << (ok ? "Yes" : "No") << "\n";
    return 0;
}
