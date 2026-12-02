// Chapter 1: vector, the array that can grow
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> cart = {120, 45, 300};   // prices in a shopping cart
    cart.push_back(80);                  // add one more at the end

    int n = cart.size();                 // how many prices now
    cout << "items: " << n << "\n";
    cout << "first: " << cart[0] << ", last: " << cart[n - 1] << "\n";

    int total = 0;
    for (int i = 0; i < n; i++) {        // visit every price
        total = total + cart[i];
    }
    cout << "total: " << total << "\n";

    cart.pop_back();                     // remove the last one
    cout << "after pop: " << cart.size() << " items" << "\n";
    return 0;
}
