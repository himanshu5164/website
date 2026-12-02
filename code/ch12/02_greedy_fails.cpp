// Chapter 12: greedy is not always right
#include <iostream>
using namespace std;

int main() {
    int coin[3] = {4, 3, 1};
    int amount = 6;
    int used = 0;
    for (int i = 0; i < 3; i++) {
        while (amount >= coin[i]) {
            amount -= coin[i];
            used++;
            cout << coin[i] << " ";
        }
    }
    cout << "= " << used << " coins\n";
    cout << "but 3 + 3 is only 2 coins\n";
    return 0;
}
