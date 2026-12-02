# Appendix A: Windows pe g++ aur VS Code setup

Is book ka har example website pe bina kuch install kiye chal jaata hai. Jab offline code karna ho, tab yeh steps ek baar kar lo.

## 1. Compiler install karo

1. msys2.org se **MSYS2** ka installer download karo aur default options ke saath chalao.
2. Jo MSYS2 window khulti hai usme `pacman -S mingw-w64-ucrt-x86_64-gcc` type karke Enter dabao. Poochhe toh `Y` likho.
3. `C:\msys64\ucrt64\bin` ko PATH mein jodo: Start menu → "Edit the system environment variables" → Environment Variables → apne user ke neeche `Path` chuno → Edit → New → folder paste karo → har window pe OK.
4. **Naya** Command Prompt kholo aur `g++ --version` likho. Version number dikha toh compiler chal raha hai.

## 2. VS Code install karo

1. code.visualstudio.com se VS Code download karke install karo.
2. Kholo, Extensions (Ctrl+Shift+X) mein jao aur Microsoft ka **C/C++** install karo.

## 3. Terminal se compile aur run karo

Practice ke liye ek folder banao, use VS Code mein kholo (File → Open Folder), `hello.cpp` banao, phir Ctrl+` se terminal kholo aur likho:

```
g++ -std=c++17 -Wall -o hello hello.cpp
hello
```

`-std=c++17` woh C++ version chunta hai jo yeh book use karti hai. `-Wall` warnings on karta hai, jo program chalane se pehle hi kai bugs pakad leti hain. File se input dena ho toh `hello < input.txt` chalao.

## Jab kaam na kare

| Tumhe dikhe | Fix |
|---|---|
| `'g++' is not recognized` | PATH wala step chhoot gaya, ya uske baad naya terminal nahi khola. |
| `No such file or directory` | Tum kisi aur folder mein ho. `dir` likh ke dekho kahan ho, aur `cd` se apne folder mein jao. |
| Program ki window khul ke turant band ho jaati hai | Double-click ki jagah terminal se chalao. |
