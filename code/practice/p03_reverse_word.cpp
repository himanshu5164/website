#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    int i = 0;                    // left finger
    int j = s.size() - 1;         // right finger
    while (i < j) {
        char temp = s[i];         // swap s[i] and s[j]
        s[i] = s[j];
        s[j] = temp;
        i = i + 1;
        j = j - 1;
    }
    cout << s << "\n";
    return 0;
}
