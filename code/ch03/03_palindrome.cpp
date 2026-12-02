// Chapter 3: palindrome check with two fingers, one from each end
#include <iostream>
#include <string>
using namespace std;

// Same forwards and backwards?
bool is_palindrome(string s) {
    int i = 0;                      // left finger
    int j = s.size() - 1;           // right finger
    while (i < j) {
        if (s[i] != s[j]) {
            return false;           // one mismatch is enough
        }
        i = i + 1;
        j = j - 1;
    }
    return true;                    // the fingers met: every pair matched
}

int main() {
    string names[3] = {"nitin", "racecar", "riya"};
    for (int k = 0; k < 3; k++) {
        if (is_palindrome(names[k])) {
            cout << names[k] << ": yes\n";
        } else {
            cout << names[k] << ": no\n";
        }
    }
    return 0;
}
