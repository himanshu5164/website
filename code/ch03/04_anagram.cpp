// Chapter 3: count each letter with an array of 26 counters
#include <iostream>
#include <string>
using namespace std;

// Anagrams use the same letters the same number of times: listen / silent
bool is_anagram(string a, string b) {
    if (a.size() != b.size()) {
        return false;
    }
    int count[26] = {0};            // count[0] is for 'a', count[1] for 'b', ...
    int n = a.size();
    for (int i = 0; i < n; i++) {
        count[a[i] - 'a']++;        // a letter from a: +1
        count[b[i] - 'a']--;        // a letter from b: -1
    }
    for (int k = 0; k < 26; k++) {
        if (count[k] != 0) {
            return false;           // this letter did not balance out
        }
    }
    return true;
}

void check(string a, string b) {
    if (is_anagram(a, b)) {
        cout << a << " / " << b << ": yes\n";
    } else {
        cout << a << " / " << b << ": no\n";
    }
}

int main() {
    check("listen", "silent");
    check("rat", "car");
    return 0;
}
