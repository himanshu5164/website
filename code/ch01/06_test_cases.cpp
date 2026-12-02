// Chapter 1: reading input like an online judge
// Input: T test cases, each with two numbers a and b. Print the bigger one.
#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;                            // how many test cases

    for (int test = 1; test <= t; test++) {
        int a, b;
        cin >> a >> b;
        if (a > b) {
            cout << a << "\n";
        } else {
            cout << b << "\n";
        }
    }
    return 0;
}
