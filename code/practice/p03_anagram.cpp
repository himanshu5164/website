#include <iostream>
#include <string>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    if (a.size() != b.size()) {
        cout << "NO\n";
        return 0;
    }
    int count[26] = {0};
    int n = a.size();
    for (int i = 0; i < n; i++) {
        count[a[i] - 'a']++;
        count[b[i] - 'a']--;
    }
    bool same = true;
    for (int k = 0; k < 26; k++) {
        if (count[k] != 0) {
            same = false;
        }
    }
    if (same) {
        cout << "YES\n";
    } else {
        cout << "NO\n";
    }
    return 0;
}
