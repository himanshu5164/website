// Chapter 7: a queue in an array -- the ticket counter
#include <iostream>
#include <string>
using namespace std;

int main() {
    string line[5];
    int front = 0;                          // who is served next
    int rear = 0;                           // where a new person joins
    line[rear] = "Asha";
    rear++;
    line[rear] = "Ravi";
    rear++;
    line[rear] = "Meena";
    rear++;
    cout << "serving " << line[front] << "\n";
    front++;                                // Asha has left
    line[rear] = "John";
    rear++;
    while (front < rear) {
        cout << "serving " << line[front] << "\n";
        front++;
    }
    return 0;
}
