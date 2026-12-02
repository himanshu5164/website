// Chapter 12: give change with notes and coins -- biggest first
#include <iostream>
using namespace std;

int main() {
    int coin[8] = {500, 100, 50, 20, 10, 5, 2, 1};
    int amount = 786;
    int used = 0;
    for (int i = 0; i < 8; i++) {
        int take = amount / coin[i];        // as many of this one as fit
        if (take > 0) {
            cout << take << " x " << coin[i] << "\n";
        }
        used += take;
        amount = amount % coin[i];
    }
    cout << "pieces " << used << "\n";
    return 0;
}
