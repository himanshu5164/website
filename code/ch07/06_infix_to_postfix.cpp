// Chapter 7: turn infix (2+3)*4-5 into postfix 23+4*5-
#include <iostream>
#include <string>
using namespace std;

int rank_of(char op) {
    if (op == '*' || op == '/') {
        return 2;
    }
    if (op == '+' || op == '-') {
        return 1;
    }
    return 0;                               // an open bracket
}

int main() {
    string infix = "(2+3)*4-5";
    string postfix = "";
    char ops[10] = {0};
    int top = -1;
    for (char c : infix) {
        if (c >= '0' && c <= '9') {
            postfix += c;                   // numbers go straight out
        } else if (c == '(') {
            top++;
            ops[top] = c;
        } else if (c == ')') {
            while (ops[top] != '(') {
                postfix += ops[top];
                top--;
            }
            top--;                          // throw the ( away
        } else {
            while (top >= 0 && rank_of(ops[top]) >= rank_of(c)) {
                postfix += ops[top];        // stronger ones go first
                top--;
            }
            top++;
            ops[top] = c;
        }
    }
    while (top >= 0) {
        postfix += ops[top];
        top--;
    }
    cout << postfix << "\n";
    return 0;
}
