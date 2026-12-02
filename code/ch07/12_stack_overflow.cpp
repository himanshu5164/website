// Chapter 7: stack overflow and underflow
#include <iostream>
using namespace std;

const int SIZE = 3;

void push(int s[], int& top, int value) {
    if (top == SIZE - 1) {
        cout << "overflow: " << value << " not added\n";
        return;
    }
    top++;
    s[top] = value;
}

void pop(int s[], int& top) {
    if (top == -1) {
        cout << "underflow\n";
        return;
    }
    cout << "popped " << s[top] << "\n";
    top--;
}

int main() {
    int s[SIZE] = {0};
    int top = -1;                           // -1 means empty
    push(s, top, 10);
    push(s, top, 20);
    push(s, top, 30);
    push(s, top, 40);                       // one too many
    pop(s, top);
    pop(s, top);
    pop(s, top);
    pop(s, top);                            // nothing left
    return 0;
}
