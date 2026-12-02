// Chapter 14: set and map keep their keys in order
#include <iostream>
#include <map>
#include <set>
#include <string>
using namespace std;

int main() {
    set<int> seen;
    seen.insert(30);
    seen.insert(10);
    seen.insert(30);                        // already there
    seen.insert(20);
    for (int x : seen) {
        cout << x << " ";
    }
    cout << "\n";
    map<string, int> stock;
    stock["pen"] = 12;
    stock["bag"] = 3;
    stock["pen"] += 5;
    cout << "pens " << stock["pen"] << "\n";
    cout << "items " << stock.size() << "\n";
    return 0;
}
