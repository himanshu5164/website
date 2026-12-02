#include <iostream>
#include <vector>
#include <queue>
#include <functional>
using namespace std;

vector<pair<int, int>> adj[100005];
long long dist[100005];

int main() {
    int n, m;
    cin >> n >> m;
    for (int e = 0; e < m; e++) {
        int a, b, w;
        cin >> a >> b >> w;
        adj[a].push_back({b, w});
        adj[b].push_back({a, w});
    }
    for (int v = 1; v <= n; v++) {
        dist[v] = -1;
    }
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> q;
    q.push({0, 1});
    while (!q.empty()) {
        long long d = q.top().first;
        int v = q.top().second;
        q.pop();
        if (dist[v] != -1) {
            continue;                       // already finished
        }
        dist[v] = d;
        for (pair<int, int> road : adj[v]) {
            if (dist[road.first] == -1) {
                q.push({d + road.second, road.first});
            }
        }
    }
    cout << dist[n] << "\n";
    return 0;
}
