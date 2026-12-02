#include <iostream>
#include <vector>
#include <queue>
#include <functional>
#include <algorithm>
using namespace std;

vector<int> adj[100005];

int main() {
    int n, m;
    cin >> n >> m;
    for (int e = 0; e < m; e++) {
        int a, b;
        cin >> a >> b;
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    for (int v = 1; v <= n; v++) {
        cout << adj[v].size() << " ";
    }
    cout << "\n";
    return 0;
}
