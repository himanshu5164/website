// Chapter 4: a function that calls itself
#include <iostream>
using namespace std;

void countdown(int n) {
    if (n == 0) {                   // base case: nothing left to count
        cout << "Liftoff!\n";
        return;
    }
    cout << n << "\n";
    countdown(n - 1);               // the same job, one smaller
}

int main() {
    countdown(3);
    return 0;
}
