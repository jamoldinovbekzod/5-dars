//                                                        UYGA VAZIFA

// For1. a va b butun sonlari berilgan (a < b). a va b sonlari orasidagi barcha butun
// sonlarni (a va b ni ham) chiqaruvchi va chiqarilgan sonlar sonini chiqaruvchi
// programma tuzilsin. (a va b xam chiqarilsin).

// let a = +prompt("a sonini kiriting: ");
// let b = +prompt("b sonini kiriting: ");
// let count = 0;

// for (let i = a; i <= b; i++){
//     console.log(i);
//     count++;
// }
// console.log(count);

// For2. a va b butun sonlari berilgan (a < b). a va b sonlari orasidagi barcha butun
// sonlarni (a va b dan tashqari) kamayish tartibida chiqaruvchi va chiqarilgan sonlar
// sonini chiqaruvchi progma tuzilsin.

// let a = +prompt("a sonini kiriting: ");
// let b = +prompt("b sonini kiriting: ");
// let count = 0;
// for (let i = b - 1; i > a; i--){
//     console.log(i);
//     count++;
// }
// console.log(count);

// For3. Bir kg konfetning narxi berilgan (haqiqiy son). 1, 2, 10 kg konfetni narxini
// chiqaruvchi programma tuzilsin.

// let price = +prompt("1 kg konfet narxini kiriting: ");
// for (let i = 1; i <= 10; i++){
//     narxi = price * i;
//     console.log(narxi);
// }

// For4. Bir kg konfetning narxi berilgan (haqiqiy son). 1.2, 1.4, ..., 2 kg konfetni
// narxini chiqaruvchi programma tuzilsin.

// let price = +prompt("1 kg konfet narxini kiriting: ");
// for (let i = 1.2; i <= 2; i += 0.2){
//     narxi = price * i;
//     console.log(narxi);
// }

// For5. a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun
// sonlar yig'indisini chiqaruvchi programma tuzilsin.

// let a = +prompt("a sonini kiriting: ");
// let b = +prompt("b sonini kiriting: ");
// let yigindi = 0;
// for (let i = a; i <= b; i++){
//     yigindi += i;
// }
// console.log(yigindi);

// For6. a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun
// sonlar ko'paytmasini chiqaruvchi programma tuzilsin.

// let a = +prompt("a sonini kiriting: ");
// let b = +prompt("b sonini kiriting: ");
// let kopaytma = 1;
// for (let i = a; i <= b; i++){
//     kopaytma *= i;
// }
// console.log(kopaytma);

// For7. a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun
// sonlar kvadratlarining yig'indisini chiqaruvchi programma tuzilsin.

// let a = +prompt("a sonini kiriting: ");
// let b = +prompt("b sonini kiriting: ");
// let yigindi = 0;
// for (let i = a; i <= b; i++){
//     kvadrat = i * i;
//     yigindi += kvadrat;
// }
// console.log(yigindi);

// For8. n butun soni berilgan (n > 0). Quyidagi yig'indini hisoblovchi programma
// tuzilsin. S=1+1/2+1/3+...+1/n

// let n=+prompt("n sonini kiriting: ");
// let yigindi = 0;
// for (let i = 1; i <= n; i++){
//     yigindi += 1 / i;
// }
// console.log(yigindi);

// For9. n butun soni berilgan (n > 0). Quyidagi ko'paytmani hisoblovchi programma
// tuzilsin. S=1.1*1.2* 1.3*... *n

// let n = +prompt("n sonini kiriting:");
// let kopaytma = 1;
// for (let i = 11; i <= n * 10; i++) {
//     kopaytma *= i / 10;
// }
// console.log(kopaytma);

// For10. n butun soni berilgan (n > 0). Shu sonning kvadratini quyidagi formula
// asosida hisoblovchi programma tuzilsin.n ^ 2=1 + 3 + 5 +... + (2 * n - 1).
// Har bir qo'shiluvchidan keyin natijani ekranga chiqarib boring. Natijda ekranda 1
// dan n gacha bo'lgan sonlar kvadrati chiqariladi.

// let n = +prompt("n sonini kiriting:");
// let yigindi = 0;
// let kopaytma = 0;
// for (let i = 1; i <= n; i++) {
//     kopaytma = i * 2 - 1;
//     yigindi += kopaytma;
//     console.log(yigindi);
// }

// For11. n butun soni va a haqiqiy soni berilgan (n > 0). a ning n - darajasini
// aniqlovchi programma tuzilsin.
// a^n=a*a*a...a;

// let n = +prompt("n sonini kiriting:");
// let a = +prompt("a sonini kiriting:");
// let daraja = 1;
// for (let i = 1; i <= n; i++){
//     daraja *= a;
// }
//  console.log(daraja);

// For12. n butun soni va a haqiqiy soni berilgan (n > 0). Bir sikldan foydalanib a
// ning 1 dan n gacha bo'lgan barcha darajalarini chiqaruvchi programma tuzilsin.

// let n = +prompt("n sonini kiriting:");
// let a = +prompt("a sonini kiriting:");
// let daraja = 1;
// for (let i = 1; i <= n; i++){
//     daraja *= a;
//     console.log(daraja);
// }

// For13. n butun soni va a haqiqiy soni berilgan (n > 0). Bir sikldan foydalanib
// quyidagi a ning 1 dan n gacha bo'lgan barcha darajalarini chiqaruvchi va yig'indini
// hisoblovchi programma tuzilsin.
// S = 1+a^1+a^2 + a^3 + ... a^n
// let n = +prompt("n sonini kiriting:");
// let a = +prompt("a sonini kiriting:");
// let daraja = 1;
// let yigindi = 1;
// for (let i = 1; i <= n; i++){
//     daraja *= a;
//     yigindi += daraja;
//     console.log(daraja);
// }
// console.log(yigindi);

// For14. n butun soni berilgan (n > 0). Bir sikldan foydalangan holda quyidagi
// yig'indini hisoblovchi programma tuzilsin. S = 1! + 2! + 3! + ... + n!


// let n = +prompt("n sonini kiriting:");
// let yigindi = 0;
// let faktorial = 1;
// for (let i = 1; i <= n; i++){
//     faktorial *= i;
//     yigindi +=faktorial;
// }
// console.log(yigindi);

// For15. N va K butun sonlari berilgan. Quyidagi yig'indini chiqaruvchi programma
// tuzilsin.
// S = 1^K + 2^K + ... + N^K

// let N = +prompt("N sonini kiriting:");
// let K = +prompt("K sonini kiriting:");
// let yigindi = 0;
// let daraja = 1;
// for (let i = 1; i <= N; i++){
//     daraja = i ** K;
//     yigindi += daraja;
// }
// console.log(yigindi);

// For16. N butun soni berilgan. Quyidagi yig'indini chiqaruvchi programma tuzilsin.
// S = 1^1 + 2^2 + … + N^N

// let N = +prompt("N sonini kiriting:");
// let yigindi = 0;
// let daraja = 1;
// for(let i = 1; i <= N; i++){
//     daraja = i ** i;
//     yigindi += daraja;
// }
// console.log(yigindi);

// For17. A va B butun soni berilgan (A < B). A va B sonlari orasidagi barcha butun
// sonlarni chiqaruvchi programma tuzilsin. Bunda A soni 1 marta, (A + 1) soni 2
// marta chiqariladi va xokazo.

// let A = +prompt("A sonini kiriting:");
// let B = +prompt("B sonini kiriting:");
// let tartib = 0;
// for (let i = A; i <= B;) {
//     console.log(i);
//     tartib++;

//     if (tartib == i - A + 1) {
//         i++;
//         tartib = 0;
//     }
// }
