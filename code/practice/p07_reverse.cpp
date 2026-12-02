#include <iostream>
#include <string>
using namespace std;

int s[100005];

int main() {
    int n;
    cin >> n;
    int top = -1;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        s[++top] = x;
    }
    while (top >= 0) {
        cout << s[top--] << " ";
    }
    cout << "\n";
    return 0;
}
