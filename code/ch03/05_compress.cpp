// Chapter 3: compress repeats: "aaabcc" becomes "a3b1c2"
#include <iostream>
#include <string>
using namespace std;

string compress(string s) {
    string result = "";
    int n = s.size();
    int i = 0;
    while (i < n) {
        char c = s[i];
        int run = 0;                        // how many c's in a row
        while (i < n && s[i] == c) {
            run = run + 1;
            i = i + 1;
        }
        result += c;                        // the letter...
        result += to_string(run);           // ...then how many times
    }
    return result;
}

int main() {
    cout << compress("aaabcc") << "\n";
    cout << compress("wwwwwwwwwwb") << "\n";
    cout << compress("abc") << "\n";
    return 0;
}
