#include <iostream>
#include <vector>
#include <queue>
#include <functional>
#include <algorithm>
using namespace std;

vector<int> adj[100005];

bool seen[100005];

void dfs(int v) {
    seen[v] = true;
    for (int u : adj[v]) {
        if (!seen[u]) {
            dfs(u);
        }
    }
}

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
    dfs(s);
    cout << (seen[t] ? "Yes" : "No") << "\n";
    return 0;
}
