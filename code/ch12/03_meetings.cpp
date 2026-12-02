// Chapter 12: fit the most meetings in one room
#include <iostream>
using namespace std;

int main() {
    // already sorted by the time they end
    int start[6] = {1, 3, 0, 5, 8, 5};
    int finish[6] = {2, 4, 6, 7, 9, 9};
    int free_at = 0;
    int count = 0;
    for (int i = 0; i < 6; i++) {
        if (start[i] >= free_at) {          // the room is free
            cout << start[i] << "-" << finish[i] << "\n";
            free_at = finish[i];
            count++;
        }
    }
    cout << "meetings " << count << "\n";
    return 0;
}
