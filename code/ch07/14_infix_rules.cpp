// Chapter 7: infix to postfix with all the rules, including ^
#include <iostream>
#include <string>
using namespace std;

int rank_of(char op) {
    if (op == '^') {
        return 3;
    }
    if (op == '*' || op == '/') {
        return 2;
    }
    if (op == '+' || op == '-') {
        return 1;
    }
    return 0;                               // a bracket
}

int main() {
    string infix = "K+L-M*N+(O^P)*W";
    string postfix = "";
    char ops[20] = {0};
    int top = -1;

    for (char c : infix) {
        if (c >= 'A' && c <= 'Z') {
            postfix += c;                   // rule 1: operand
        } else if (c == '(') {
            ops[++top] = c;                 // rule 2: open bracket
        } else if (c == ')') {
            while (ops[top] != '(') {
                postfix += ops[top--];      // rule 3: close bracket
            }
            top--;
        } else {
            while (top >= 0 && (rank_of(ops[top]) > rank_of(c) ||
                   (rank_of(ops[top]) == rank_of(c) && c != '^'))) {
                postfix += ops[top--];      // rule 5: stronger goes out
            }
            ops[++top] = c;                 // rules 4 and 5: operator waits
        }
    }
    while (top >= 0) {
        postfix += ops[top--];              // rule 6: empty the stack
    }
    cout << postfix << "\n";
    return 0;
}
