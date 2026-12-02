// Chapter 1: read n numbers and print their sum
// Input:  first line n, second line n numbers
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;               // how many numbers are coming

    long long sum = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;           // read the next number
        sum = sum + x;      // add it to the total
    }

    cout << sum << "\n";
    return 0;
}
