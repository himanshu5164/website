// Chapter 7: work out a postfix expression such as 23*4+
#include <iostream>
#include <string>
using namespace std;

int main() {
    string expr = "23*4+";                  // means 2 * 3 + 4
    int s[10] = {0};
    int top = -1;
    for (char c : expr) {
        if (c >= '0' && c <= '9') {
            top = top + 1;
            s[top] = c - '0';               // a digit waits on the stack
        } else {
            int b = s[top];                 // the second number is on top
            top = top - 1;
            int a = s[top];
            if (c == '+') {
                s[top] = a + b;
            } else if (c == '-') {
                s[top] = a - b;
            } else {
                s[top] = a * b;
            }
        }
    }
    cout << s[top] << "\n";
    return 0;
}
