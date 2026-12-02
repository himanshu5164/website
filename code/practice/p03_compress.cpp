#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    int n = s.size();
    string result = "";
    int i = 0;
    while (i < n) {
        char c = s[i];
        int run = 0;
        while (i < n && s[i] == c) {
            run = run + 1;
            i = i + 1;
        }
        result += c;
        result += to_string(run);
    }
    cout << result << "\n";
    return 0;
}
