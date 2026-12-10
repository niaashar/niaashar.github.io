
// Задание 1. Зарезервированные слова JavaScript
// Список зарезервированных слов:
// https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Lexical_grammar

// Задание 2. Шаблонные строки

let university = "TUSUR";

alert(` ${5}`);             // 5
alert(` ${"university"} `); // university
alert(` ${university}`);    // TUSUR


// Задание 3. Операторы сравнения

console.log(9 > 8);                  // true
console.log("апельсин" > "банан");    // false
console.log("4" > "24");             // true
console.log(undefined == null);      // true
console.log(undefined === null);     // false


// Задание 4. Тернарный оператор

let role = 'Студент';

let text = (role == 'Студент') ? 'Привет' :
    (role == 'Преподаватель') ? 'Здравствуйте' :
    (role == '') ? 'Нет логина' : '';

console.log(text); // Привет


// Задание 5. Преобразование типов

console.log("" + 2 + 0);       // "20"
console.log("" - 1 + 0);       // -1
console.log(true + false);     // 1
console.log(6 / "2");          // 3
console.log("4" * "5");        // 20
console.log(22 + 1 + "px");    // "23px"
console.log("$" + 3 + 7);      // "$37"
console.log("5" - 2);          // 3
console.log("7px" - 2);        // NaN
console.log("  -10  " + 5);    // "  -10  5"
console.log("  -10  " - 5);    // -15
console.log(null + 1);         // 1
console.log(undefined + 1);    // NaN
