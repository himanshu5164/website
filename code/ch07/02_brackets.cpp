// Chapter 7: are the brackets balanced?
#include <iostream>
#include <string>
using namespace std;

bool balanced(string text) {
    char open[100] = {0};
    int top = -1;
    for (char c : text) {
        if (c == '(' || c == '[') {
            top = top + 1;
            open[top] = c;                  // remember it
        } else {
            if (top == -1) {
                return false;               // nothing to close
            }
            char last = open[top];
            top = top - 1;
            if (c == ')' && last != '(') {
                return false;
            }
            if (c == ']' && last != '[') {
                return false;
            }
        }
    }
    return top == -1;                       // everything was closed
}

int main() {
    cout << balanced("([()])") << "\n";
    cout << balanced("([)]") << "\n";
    return 0;
}
