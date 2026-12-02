#include <iostream>
#include <algorithm>
using namespace std;

struct Meeting {
    long long start;
    long long finish;
};

Meeting a[100005];

bool ends_first(Meeting x, Meeting y) {
    return x.finish < y.finish;
}

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> a[i].start >> a[i].finish;
    }
    sort(a, a + n, ends_first);
    long long free_at = -1;
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (a[i].start >= free_at) {
            free_at = a[i].finish;
            count++;
        }
    }
    cout << count << "\n";
    return 0;
}
