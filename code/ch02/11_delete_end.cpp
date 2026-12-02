// Chapter 2: delete from the end of an array
#include <iostream>
using namespace std;

void delete_end(int& n) {
    n--;                                    // the last box is no longer in use
}

int main() {
    int a[6] = {10, 20, 30, 40};
    int n = 4;                              // boxes in use
    delete_end(n);
    for (int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
    return 0;
}
