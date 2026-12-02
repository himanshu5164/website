// Chapter 4: factorial -- each call waits for the smaller answer
#include <iostream>
using namespace std;

long long factorial(int n) {
    if (n <= 1) {
        return 1;                           // base case: 1! = 1 (and 0! = 1)
    }
    long long smaller = factorial(n - 1);   // wait for (n - 1)!
    return n * smaller;                     // then finish this call's job
}

int main() {
    cout << factorial(4) << "\n";
    cout << factorial(10) << "\n";
    cout << factorial(20) << "\n";
    return 0;
}
