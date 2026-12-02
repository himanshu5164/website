#include <iostream>
#include <algorithm>
using namespace std;

int need[100005];
int cookie[100005];

int main() {
    int n, m;
    cin >> n >> m;
    for (int i = 0; i < n; i++) {
        cin >> need[i];
    }
    for (int i = 0; i < m; i++) {
        cin >> cookie[i];
    }
    sort(need, need + n);
    sort(cookie, cookie + m);
    int happy = 0;
    for (int i = 0; i < m && happy < n; i++) {
        if (cookie[i] >= need[happy]) {
            happy++;
        }
    }
    cout << happy << "\n";
    return 0;
}
