// Turns g++ compile errors and runtime failures into plain words (English and Hinglish).
// Input comes from Compiler Explorer, so lines may carry ANSI colour codes.

const Q = "['‘’`]"; // g++ quotes names with ' (or curly quotes in some locales)
const N = "([^'‘’`]+)"; // a quoted name

export const stripAnsi = (s) => s.replace(/\u001b\[[0-9;]*[mK]/g, '');

// "<source>:3:5: error: message"  or  "hello.cpp:3:5: fatal error: message"
const DIAG = /^(?:.*?):(\d+):(\d+):\s+(fatal error|error|warning|note):\s+(.*)$/;
const LINK = /undefined reference to [`'‘](.+?)['’]/;

export function parseDiagnostics(lines) {
  const out = [];
  for (const raw of lines) {
    const line = stripAnsi(raw);
    const m = line.match(DIAG);
    if (m) out.push({ line: Number(m[1]), col: Number(m[2]), severity: m[3], message: m[4] });
    else if (LINK.test(line)) out.push({ line: null, col: null, severity: 'linker', message: line.slice(line.indexOf('undefined reference')) });
  }
  return out;
}

const r = (pattern) => new RegExp(pattern);

// Order matters: the first rule that matches wins.
const COMPILE_RULES = [
  {
    re: r(`^${Q}(cout|cin|endl|string|vector|sort|swap|max|min|pair|map|set)${Q} was not declared in this scope`),
    en: ['Missing std:: or using namespace std', '"$1" lives in the std namespace. Add `using namespace std;` under your #include lines, or write std::$1. Also check you included the right header (<iostream>, <string>, <vector>, <algorithm>).'],
    hinglish: ['std:: ya using namespace std bhool gaye', '"$1" std namespace mein rehta hai. #include lines ke neeche `using namespace std;` likho, ya std::$1 likho. Sahi header bhi check karo (<iostream>, <string>, <vector>, <algorithm>).'],
  },
  {
    re: r(`^${Q}${N}${Q} was not declared in this scope`),
    en: ['Unknown name', 'C++ has never seen "$1" here. Check the spelling, declare the variable before this line, or check it was not declared inside a different { } block.'],
    hinglish: ['Anjaan naam', 'C++ ne yahan "$1" kabhi dekha hi nahi. Spelling check karo, is line se pehle variable declare karo, ya dekho kahin woh kisi aur { } block ke andar toh declare nahi hua.'],
  },
  {
    re: r(`^${Q}${N}${Q} does not name a type`),
    en: ['Unknown type', '"$1" is not a type C++ knows. Check the spelling, add the header (like <vector> or <string>), or add `using namespace std;`.'],
    hinglish: ['Anjaan type', '"$1" koi aisa type nahi jo C++ jaanta ho. Spelling check karo, header jodo (jaise <vector> ya <string>), ya `using namespace std;` likho.'],
  },
  {
    re: r(`^expected (?:${Q}[,;]${Q} or )?${Q};${Q} before`),
    en: ['Missing semicolon', 'The line BEFORE this one is missing a ; at the end. g++ only notices when it reaches the next line.'],
    hinglish: ['Semicolon chhoot gaya', 'Is line se PEHLE wali line ke end mein ; nahi hai. g++ ko agli line pe pahunch ke pata chalta hai.'],
  },
  {
    re: r(`^expected ${Q}\\}${Q} at end of input`),
    en: ['Missing closing brace', 'A { was opened and never closed. Count your { and } in each function, if and loop. Indenting the code properly makes the missing one easy to spot.'],
    hinglish: ['Closing brace missing', 'Ek { khula aur band nahi hua. Har function, if aur loop mein { aur } gino. Code ko sahi indent karoge toh missing wala turant dikhega.'],
  },
  {
    re: r(`^expected declaration before ${Q}\\}${Q} token`),
    en: ['Extra closing brace', 'There is a } with no matching {. Remove the extra one, usually near the end of the file.'],
    hinglish: ['Extra closing brace', 'Ek } hai jiska koi { nahi. Extra wala hatao, aksar file ke end ke paas hota hai.'],
  },
  {
    re: r(`^expected unqualified-id`),
    en: ['Code outside a function', 'This line is outside every function, or a keyword is used as a name. Move the statement inside main() or another function, and check for an extra }.'],
    hinglish: ['Function ke bahar code', 'Yeh line kisi function ke andar nahi hai, ya kisi keyword ko naam ki tarah use kiya hai. Statement ko main() ya kisi function ke andar le jao, aur extra } check karo.'],
  },
  {
    re: r(`^expected ${Q}\\)${Q} before`),
    en: ['Missing closing bracket', 'A ( is not closed. Check the if, for, while or function call on this line: every ( needs a ).'],
    hinglish: ['Closing bracket missing', 'Ek ( band nahi hua. Is line ke if, for, while ya function call check karo: har ( ke liye ) chahiye.'],
  },
  {
    re: r(`^missing terminating ${Q}?["'] character`),
    en: ['Unclosed quote', 'A string or character started with a quote and never ended. Text goes in "double quotes", one character goes in \'single quotes\'.'],
    hinglish: ['Quote band nahi hua', 'String ya character quote se shuru hua aur khatam nahi hua. Text "double quotes" mein, ek character \'single quotes\' mein.'],
  },
  {
    re: r(`^expected primary-expression`),
    en: ['Something is missing in this expression', 'C++ expected a value here (a number, a variable, a call) and found a symbol instead. Look for things like `int x = ;`, a stray comma, or a missing operand.'],
    hinglish: ['Expression mein kuch missing hai', 'C++ ko yahan ek value chahiye thi (number, variable, call) par symbol mila. `int x = ;`, extra comma, ya missing operand jaisi cheez dhoondo.'],
  },
  {
    re: r(`^no match for ${Q}operator<<${Q}`),
    en: ['C++ cannot print this directly', 'cout cannot print a whole vector, array or struct at once. Print it element by element with a loop: for (int i = 0; i < n; i++) cout << a[i] << \' \';'],
    hinglish: ['C++ ise seedha print nahi kar sakta', 'cout poora vector, array ya struct ek saath print nahi kar sakta. Loop se ek ek element print karo: for (int i = 0; i < n; i++) cout << a[i] << \' \';'],
  },
  {
    re: r(`^no match for ${Q}operator>>${Q}`),
    en: ['C++ cannot read into this', 'cin can read into a plain variable (int, long long, string...). It cannot read into a const, a whole vector, or the result of an expression. Read into a[i] inside a loop.'],
    hinglish: ['C++ isme read nahi kar sakta', 'cin normal variable (int, long long, string...) mein padh sakta hai. const, poore vector, ya kisi expression ke result mein nahi. Loop ke andar a[i] mein padho.'],
  },
  {
    re: r(`^(?:invalid conversion from|cannot convert) ${Q}${N}${Q} to ${Q}${N}${Q}`),
    en: ['Wrong type of value', 'You gave a $1 where C++ needs a $2. For example "5" in quotes is text, 5 without quotes is a number.'],
    hinglish: ['Galat type ki value', 'Tumne $1 diya jahan C++ ko $2 chahiye. Jaise "5" quotes mein text hai, bina quotes ke 5 number hai.'],
  },
  {
    re: r(`^too (?:few|many) arguments to function ${Q}${N}${Q}`),
    en: ['Wrong number of arguments', 'The function is $1. Pass exactly as many values as it lists, in the same order.'],
    hinglish: ['Arguments ki ginti galat', 'Function hai $1. Utni hi values bhejo jitni yeh maangta hai, usi order mein.'],
  },
  {
    re: r(`^(?:no matching function for call to|invalid initialization of non-const reference)`),
    en: ['Arguments do not fit the function', 'The values you passed do not match the types the function expects. A function taking vector<int>& needs a real vector variable, not a number or a temporary.'],
    hinglish: ['Arguments function mein fit nahi hote', 'Jo values bheji unka type function ke expected type se match nahi karta. vector<int>& lene wale function ko asli vector variable chahiye, number ya temporary nahi.'],
  },
  {
    re: r(`^(?:redeclaration of|conflicting declaration|redefinition of) ${Q}${N}${Q}`),
    en: ['Declared twice', '"$1" is declared twice in the same block. Remove the type from the second one to reuse the variable (write x = 2; not int x = 2;).'],
    hinglish: ['Do baar declare kiya', '"$1" ek hi block mein do baar declare hua. Doosri baar type hatao taaki wahi variable use ho (int x = 2; nahi, x = 2; likho).'],
  },
  {
    re: r(`^lvalue required as left operand of assignment`),
    en: ['Assignment instead of comparison', 'A single = stores a value. To compare, use ==. In if (a + b = 3) you probably meant if (a + b == 3).'],
    hinglish: ['Comparison ki jagah assignment', 'Ek = value store karta hai. Compare karne ke liye == likho. if (a + b = 3) mein shayad tumhe if (a + b == 3) chahiye tha.'],
  },
  {
    re: r(`^${Q}else${Q} without a previous ${Q}if${Q}`),
    en: ['else without if', 'Usually a ; right after if (...) or a missing { } around the if body. Write if (x) { ... } else { ... }.'],
    hinglish: ['if ke bina else', 'Aksar if (...) ke turant baad ; laga hai, ya if ki body ke around { } missing hai. if (x) { ... } else { ... } likho.'],
  },
  {
    re: r(`has no member named ${Q}${N}${Q}`),
    en: ['No such function on this type', 'This type has no "$1". Check the spelling: vector uses push_back, pop_back, size, back, front, insert, erase.'],
    hinglish: ['Is type mein yeh function nahi hai', 'Is type mein "$1" nahi hai. Spelling check karo: vector mein push_back, pop_back, size, back, front, insert, erase hote hain.'],
  },
  {
    re: r(`^request for member ${Q}${N}${Q} in ${Q}${N}${Q}, which is of non-class type ${Q}${N}${Q}`),
    en: ['This is not an object', '"$2" is a plain $3, so it has no .$1(). Did you mean to use a vector or string here?'],
    hinglish: ['Yeh object nahi hai', '"$2" ek simple $3 hai, isliye isme .$1() nahi hota. Kya yahan vector ya string use karna tha?'],
  },
  {
    re: r(`^invalid types ${Q}${N}${Q} for array subscript`),
    en: ['Indexing something that is not an array', 'You wrote x[i] but x is a single value, not an array or vector. Check the variable name.'],
    hinglish: ['Jo array nahi uski indexing', 'Tumne x[i] likha par x ek single value hai, array ya vector nahi. Variable ka naam check karo.'],
  },
  {
    re: r(`No such file or directory`),
    en: ['Header file not found', 'The #include name is misspelled. Common ones: <iostream>, <vector>, <string>, <algorithm>, <bits/stdc++.h>.'],
    hinglish: ['Header file nahi mili', '#include ka naam galat likha hai. Common headers: <iostream>, <vector>, <string>, <algorithm>, <bits/stdc++.h>.'],
  },
  {
    re: r(`^return-statement with a value, in function returning ${Q}void${Q}`),
    en: ['void function returns a value', 'A void function cannot return a value. Change void to the type you return (like int), or write just return;.'],
    hinglish: ['void function value return kar raha hai', 'void function koi value return nahi kar sakta. void ko return type se badlo (jaise int), ya sirf return; likho.'],
  },
  {
    re: r(`undefined reference to [\`'‘](?:main|WinMain)`),
    en: ['No main function', 'Every program needs int main() { ... }. Check that it exists and is spelled main.'],
    hinglish: ['main function nahi hai', 'Har program ko int main() { ... } chahiye. Check karo ki woh hai aur uski spelling main hai.'],
  },
  {
    re: r(`undefined reference to [\`'‘](.+?)['’]`),
    en: ['Function declared but never written', '$1 is declared but its body { ... } is missing, or its name or parameters differ from the declaration.'],
    hinglish: ['Function declare kiya par likha nahi', '$1 declare hua par uski body { ... } nahi hai, ya uska naam ya parameters declaration se alag hain.'],
  },
];

const fill = (s, m) => s.replace(/\$(\d)/g, (_, i) => m[i] ?? '');

const UNKNOWN = {
  en: ['Compiler error', 'This one is not in our list yet. Read the line it points to and the line just before it.'],
  hinglish: ['Compiler error', 'Yeh error abhi humari list mein nahi hai. Bataayi gayi line aur uske theek pehle wali line dhyan se padho.'],
};

export function translateCompile(lines, lang = 'en') {
  const errors = parseDiagnostics(lines).filter((d) => d.severity !== 'warning' && d.severity !== 'note');
  return errors.slice(0, 3).map((d) => {
    for (const rule of COMPILE_RULES) {
      const m = d.message.match(rule.re);
      if (m) {
        const [title, fix] = rule[lang] ?? rule.en;
        return { line: d.line, message: d.message, title, fix: fill(fix, m) };
      }
    }
    const [title, fix] = UNKNOWN[lang] ?? UNKNOWN.en;
    return { line: d.line, message: d.message, title, fix };
  });
}

const RUNTIME_RULES = [
  {
    test: (r) => r.timedOut,
    en: ['Too slow, or an infinite loop', 'The program ran past the time limit. Check that every loop changes the variable in its condition, and compare your Big-O with the input size.'],
    hinglish: ['Bahut slow, ya infinite loop', 'Program time limit se zyaada chala. Check karo ki har loop apni condition wala variable badalta hai, aur apna Big-O input size se compare karo.'],
  },
  {
    test: (r) => r.text.includes('out_of_range'),
    en: ['Index out of range', 'You asked for an element past the end (or before the start). Valid indexes are 0 to size() - 1.'],
    hinglish: ['Index range se bahar', 'Tumne end ke baad (ya shuru se pehle) ka element maanga. Sahi indexes 0 se size() - 1 tak hain.'],
  },
  {
    test: (r) => r.text.includes('bad_alloc'),
    en: ['Out of memory', 'The program asked for more memory than allowed. Look for a vector made with a huge size, or one that keeps growing inside a loop.'],
    hinglish: ['Memory khatam', 'Program ne allowed se zyaada memory maangi. Bahut bade size ka vector, ya loop mein lagatar badhta vector dhoondo.'],
  },
  {
    test: (r) => r.exitCode === 139 || r.text.includes('SIGSEGV'),
    en: ['Segmentation fault', 'The program touched memory it does not own. Most often: a[i] with i outside 0 to size() - 1, an empty vector, or recursion that never stops.'],
    hinglish: ['Segmentation fault', 'Program ne aisi memory chhui jo uski nahi hai. Aksar: a[i] jahan i 0 se size() - 1 ke bahar hai, khaali vector, ya recursion jo kabhi rukta nahi.'],
  },
  {
    test: (r) => r.exitCode === 136 || r.text.includes('SIGFPE'),
    en: ['Division by zero', 'Somewhere you divide or take % by 0. Check the divisor before dividing.'],
    hinglish: ['Zero se divide', 'Kahin tum 0 se divide ya % kar rahe ho. Divide karne se pehle divisor check karo.'],
  },
  {
    test: (r) => r.exitCode === 134 || r.text.includes('SIGABRT'),
    en: ['Program aborted', 'The program stopped itself, usually because of an exception or a failed assert. Read the message above for the reason.'],
    hinglish: ['Program ruk gaya', 'Program ne khud ko rok diya, aksar exception ya fail hue assert ki wajah se. Upar ka message padho.'],
  },
  {
    test: (r) => r.exitCode !== 0,
    en: ['main returned $code', 'Judges treat any exit code other than 0 as a runtime error. End main with return 0;.'],
    hinglish: ['main ne $code return kiya', 'Judges 0 ke alawa har exit code ko runtime error maante hain. main ke end mein return 0; likho.'],
  },
];

export function translateRuntime({ exitCode, timedOut = false, stderr = [] }, lang = 'en') {
  if (!timedOut && exitCode === 0) return null;
  const run = { exitCode, timedOut, text: stderr.map(stripAnsi).join('\n') };
  const rule = RUNTIME_RULES.find((x) => x.test(run));
  const [title, fix] = rule[lang] ?? rule.en;
  return { title: title.replace('$code', exitCode), fix };
}
