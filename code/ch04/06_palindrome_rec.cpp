// Chapter 4: palindrome check, recursively
#include <iostream>
#include <string>
using namespace std;

// Is the part of s from index i to index j a palindrome?
bool is_pal(string s, int i, int j) {
    if (i >= j) {
        return true;                        // 0 or 1 letters left: always a palindrome
    }
    if (s[i] != s[j]) {
        return false;                       // the outer pair differs
    }
    return is_pal(s, i + 1, j - 1);         // check what is inside
}

int main() {
    string words[3] = {"level", "noon", "india"};
    for (int k = 0; k < 3; k++) {
        string w = words[k];
        int last = w.size() - 1;
        if (is_pal(w, 0, last)) {
            cout << w << ": yes\n";
        } else {
            cout << w << ": no\n";
        }
    }
    return 0;
}
