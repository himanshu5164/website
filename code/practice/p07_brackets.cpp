#include <iostream>
#include <string>
using namespace std;

char s[100005];

int main() {
    string text;
    cin >> text;
    int top = -1;
    for (char c : text) {
        if (c == '(' || c == '[' || c == '{') {
            s[++top] = c;
        } else {
            char need = (c == ')') ? '(' : (c == ']') ? '[' : '{';
            if (top < 0 || s[top] != need) {
                cout << "No\n";
                return 0;
            }
            top--;
        }
    }
    cout << (top < 0 ? "Yes" : "No") << "\n";
    return 0;
}
