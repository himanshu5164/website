// Chapter 11: store a graph as a list of neighbours for each city
#include <iostream>
using namespace std;

struct Node {
    int city;
    Node* next;
};

void add_road(Node* adj[], int a, int b) {
    adj[a] = new Node{b, adj[a]};
    adj[b] = new Node{a, adj[b]};
}

int main() {
    Node* adj[4] = {nullptr, nullptr, nullptr, nullptr};
    add_road(adj, 0, 1);
    add_road(adj, 0, 2);
    add_road(adj, 1, 2);
    add_road(adj, 2, 3);
    for (int v = 0; v < 4; v++) {
        cout << v << ":";
        for (Node* curr = adj[v]; curr != nullptr; curr = curr->next) {
            cout << " " << curr->city;
        }
        cout << "\n";
    }
    return 0;
}
