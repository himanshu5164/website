#include <iostream>
#include <string>
using namespace std;

int a[100005];
int answer[100005];
int s[100005];

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    int top = -1;
    for (int i = n - 1; i >= 0; i--) {
        while (top >= 0 && s[top] <= a[i]) {
            top--;                          // too small to be the answer
        }
        answer[i] = (top < 0) ? -1 : s[top];
        s[++top] = a[i];
    }
    for (int i = 0; i < n; i++) {
        cout << answer[i] << " ";
    }
    cout << "\n";
    return 0;
}
