"use strict";

// Завдання 1

console.log("JavaScript успішно підключено!");

//Завдання 2

const name = "Олександр";
let age = 18;
let avg = 10.5;
let isStudent = true;
let undefVar;
const zero = null;
const bigIntVar = 9007199254740991999n;
const symbol = Symbol("id");

console.log("Ім'я:", name, "| Тип:", typeof name);
console.log("Вік:", age, "| Тип:", typeof age);
console.log("Середній бал:", avg, "| Тип:", typeof avg);
console.log("Статус студента:", isStudent, "| Тип:", typeof isStudent);
console.log("Без значення:", undefVar, "| Тип:", typeof undefVar);
console.log("Значення null:", zero, "| Тип:", typeof zero);
console.log("Велике ціле число:", bigIntVar, "| Тип:", typeof bigIntVar);
console.log("Унікальний ідентифікатор:", symbol, "| Тип:", typeof symbol);

// Завдання 3

const val1 = "125";
const res1 = Number(val1);
console.log(`Початкове: ${val1} (${typeof val1}) -> Результат: ${res1} (${typeof res1})`);

const val2 = "15.75";
const res2 = Number(val2);
console.log(`Початкове: ${val2} (${typeof val2}) -> Результат: ${res2} (${typeof res2})`);

const val3 = 250;
const res3 = String(val3);
console.log(`Початкове: ${val3} (${typeof val3}) -> Результат: "${res3}" (${typeof res3})`);

const val4 = true;
const res4 = String(val4);
console.log(`Початкове: ${val4} (${typeof val4}) -> Результат: "${res4}" (${typeof res4})`);

const val5 = "false";
const res5 = Boolean(val5);
console.log(`Початкове: "${val5}" (${typeof val5}) -> Результат: ${res5} (${typeof res5})`);

const val6 = 0;
const res6 = Boolean(val6);
console.log(`Початкове: ${val6} (${typeof val6}) -> Результат: ${res6} (${typeof res6})`);

const val7 = 1;
const res7 = Boolean(val7);
console.log(`Початкове: ${val7} (${typeof val7}) -> Результат: ${res7} (${typeof res7})`);

const val8 = null;
const res8 = Number(val8);
console.log(`Початкове: ${val8} (${typeof val8}) -> Результат: ${res8} (${typeof res8}))`);
const val9 = "45px";
const res9 = parseInt(val9, 10);
console.log(`Початкове: "${val9}" (${typeof val9}) -> Результат: ${res9} (${typeof res9}))`);

const val10 = "12.5kg";
const res10 = parseFloat(val10);
console.log(`Початкове: "${val10}" (${typeof val10}) -> Результат: ${res10} (${typeof res10}))`);

// Завдання 4

const strNum1 = "25";
const strNum2 = "5";

const num1 = Number(strNum1);
const num2 = Number(strNum2);

console.log("Сума:", num1 + num2);
console.log("Різниця:", num1 - num2);
console.log("Добуток:", num1 * num2);

const concatResult = strNum1 + strNum2;
console.log('"25" + "5" без перетворення:', concatResult);
console.log("'+' для рядків виконує конкатенацію (склеювання), а не математичне додавання, тому отримуємо рядок '255'.");

//завдання 5

console.log('Number("hello"):', Number("hello"));
console.log('Number(""):', Number(""));
console.log('Boolean("0"):', Boolean("0"));
console.log('Boolean(""):', Boolean(""));
console.log('String(null):', String(null));
console.log('"10" + 5:', "10" + 5);
console.log('"10" - 5:', "10" - 5);
console.log('typeof null:', typeof null);