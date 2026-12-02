// Chapter 7: a stack in an array -- the browser Back button
#include <iostream>
#include <string>
using namespace std;

void push(string s[], int& top, string page) {
    top = top + 1;
    s[top] = page;                          // put it on the top
}

string pop(string s[], int& top) {
    string page = s[top];
    top = top - 1;                          // the top moves down
    return page;
}

int main() {
    string history[3];
    int top = -1;                           // -1 means empty
    push(history, top, "home");
    push(history, top, "search");
    push(history, top, "video");
    cout << "back from " << pop(history, top) << "\n";
    cout << "back from " << pop(history, top) << "\n";
    cout << "now on " << history[top] << "\n";
    return 0;
}
