// Chapter 6: C++ already has a linked list: list
#include <iostream>
#include <list>
#include <string>
using namespace std;

int main() {
    list<string> songs = {"Believer", "Levitating"};
    songs.push_front("Kesariya");           // add at the start
    songs.push_back("Perfect");             // add at the end
    songs.remove("Believer");               // delete by value
    for (string song : songs) {
        cout << song << "\n";
    }
    cout << "songs: " << songs.size() << "\n";
    return 0;
}
