# Appendix A: Setting up g++ and VS Code on Windows

You can do every example in this book on the website without installing anything. When you want to code offline, follow these steps once.

## 1. Install the compiler

1. Open **MSYS2** at msys2.org, download the installer and run it with the default options.
2. In the MSYS2 window that opens, type `pacman -S mingw-w64-ucrt-x86_64-gcc` and press Enter. Type `Y` when asked.
3. Add `C:\msys64\ucrt64\bin` to your PATH: Start menu → "Edit the system environment variables" → Environment Variables → select `Path` under your user → Edit → New → paste the folder → OK on every window.
4. Open a **new** Command Prompt and type `g++ --version`. If you see a version number, the compiler works.

## 2. Install VS Code

1. Download VS Code from code.visualstudio.com and install it.
2. Open it, go to Extensions (Ctrl+Shift+X) and install **C/C++** by Microsoft.

## 3. Compile and run from the terminal

Make a folder for your practice, open it in VS Code (File → Open Folder), create `hello.cpp`, then open the terminal with Ctrl+` and type:

```
g++ -std=c++17 -Wall -o hello hello.cpp
hello
```

`-std=c++17` picks the C++ version this book uses. `-Wall` turns on warnings, which catch many bugs before you run the program. To feed input from a file, run `hello < input.txt`.

## When it does not work

| You see | Fix |
|---|---|
| `'g++' is not recognized` | The PATH step was missed, or you did not open a new terminal after it. |
| `No such file or directory` | You are in a different folder. Type `dir` to see where you are, and `cd` into your folder. |
| The program window opens and closes at once | Run it from the terminal instead of double-clicking it. |
