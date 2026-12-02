#include <iostream>
#include <string>
using namespace std;

long long s[1005];

int main() {
    string expr;
    cin >> expr;
    int top = -1;
    for (char c : expr) {
        if (c >= '0' && c <= '9') {
            s[++top] = c - '0';
        } else {
            long long b = s[top--];
            long long a = s[top];
            s[top] = (c == '+') ? a + b : (c == '-') ? a - b : a * b;
        }
    }
    cout << s[top] << "\n";
    return 0;
}
