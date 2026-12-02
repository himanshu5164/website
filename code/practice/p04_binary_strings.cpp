#include <iostream>
#include <string>
using namespace std;

// Print every way to finish `so_far` with `left` more digits
void build(string so_far, int left) {
    if (left == 0) {
        cout << so_far << "\n";     // a full string: print it
        return;
    }
    build(so_far + "0", left - 1);  // next digit is 0...
    build(so_far + "1", left - 1);  // ...or 1
}

int main() {
    int n;
    cin >> n;
    build("", n);
    return 0;
}
