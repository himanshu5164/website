#include <iostream>
#include <algorithm>
using namespace std;

struct Road {
    int a;
    int b;
    long long cost;
};

Road road[200005];
int boss[100005];

bool cheaper(Road x, Road y) {
    return x.cost < y.cost;
}

int find_boss(int v) {
    while (boss[v] != v) {
        boss[v] = boss[boss[v]];            // shorten the path
        v = boss[v];
    }
    return v;
}

int main() {
    int n, m;
    cin >> n >> m;
    for (int e = 0; e < m; e++) {
        cin >> road[e].a >> road[e].b >> road[e].cost;
    }
    sort(road, road + m, cheaper);
    for (int v = 1; v <= n; v++) {
        boss[v] = v;
    }
    long long total = 0;
    for (int e = 0; e < m; e++) {
        int a = find_boss(road[e].a);
        int b = find_boss(road[e].b);
        if (a != b) {
            boss[a] = b;
            total += road[e].cost;
        }
    }
    cout << total << "\n";
    return 0;
}
