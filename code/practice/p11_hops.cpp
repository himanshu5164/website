#include <iostream>
#include <vector>
#include <queue>
#include <functional>
#include <algorithm>
using namespace std;

vector<int> adj[100005];

int hops[100005];

int main() {
    int n, m;
    cin >> n >> m;
    for (int e = 0; e < m; e++) {
        int a, b;
        cin >> a >> b;
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    int s, t;
    cin >> s >> t;
    for (int v = 1; v <= n; v++) {
        hops[v] = -1;
    }
    queue<int> q;
    q.push(s);
    hops[s] = 0;
    while (!q.empty()) {
        int v = q.front();
        q.pop();
        for (int u : adj[v]) {
            if (hops[u] == -1) {
                hops[u] = hops[v] + 1;
                q.push(u);
            }
        }
    }
    cout << hops[t] << "\n";
    return 0;
}
