#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    int i = 0;
    int j = s.size() - 1;
    bool same = true;
    while (i < j) {
        if (s[i] != s[j]) {
            same = false;
            break;
        }
        i = i + 1;
        j = j - 1;
    }
    if (same) {
        cout << "YES\n";
    } else {
        cout << "NO\n";
    }
    return 0;
}
