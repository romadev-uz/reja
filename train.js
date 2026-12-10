//     MIT TASKS
console.log(`Welcome to MIT Tasks\n`);

//  PACKAGES
const moment = require("moment");

//   TASKS
// Task D
/*
Shunday function tuzing, u 2ta string parametr ega bolsin, 
hamda agar har ikkala string bir hil harflardan iborat bolsa true 
aks holda false qaytarsin

MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;
*/

function checkContent(el1, el2) {
  let result;
  if (
    !el1 ||
    !el2 ||
    el1.replaceAll(" ", "").length !== el2.replaceAll(" ", "").length
  ) {
    console.log(`Iltimos ikkala so'zingiz uzunligi bir xil bo'lsin!`);
  } else {
    const arr1 = el1.toLowerCase().replaceAll(" ", "").split("").sort().join();
    const arr2 = el2.toLowerCase().replaceAll(" ", "").split("").sort().join();
    result = arr1 === arr2 ? console.log(true) : console.log(false);
  }
  return result;
}

checkContent("mitgroup", "gmtiprou");
checkContent("Hello", "el loh");

///\\\///\\\///\\\
// Task C
/* 
Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin,
hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. 
Har bir method ishga tushgan vaqt ham log qilinsin.

MASALAN: 
const shop = new Shop(4, 5, 2); 
shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! 
shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!
*/

// const time = moment().format("h:mm");

// class Shop {
//   constructor(non = 0, lagmon = 0, cola = 0) {
//     this.non = non;
//     this.lagmon = lagmon;
//     this.cola = cola;
//   }

//   qoldiq() {
//     console.log(
//       `Hozir ${time}da ${this.non}ta non, ${this.lagmon}ta lagmon, ${this.cola}ta cola mavjud!\n***`,
//     );
//   }

//   sotish(product, amount) {
//     if (!product || !Number.isInteger(amount) || amount <= 0) {
//       console.log(`Mahsulot nomi va musbat son kiriting!`);
//     } else if (["non", "lagmon", "cola"].includes(product)) {
//       this[product] -= amount;
//       console.log(`${time}da ${amount}ta ${product} sotildi!\n***`);
//       this.qoldiq();
//       return;
//     } else {
//       console.log(`Bizda ${product.toUpperCase()} mavjud emas!\n***`);
//     }
//   }

//   qabul(product, amount) {
//     if (!product || !Number.isInteger(amount) || amount <= 0) {
//       console.log(`Mahsulot nomi va musbat son kiriting!`);
//     } else if (["non", "lagmon", "cola"].includes(product)) {
//       this[product] += amount;
//       console.log(`${time}da ${amount}ta ${product} qabul qilindi!\n***`);
//       this.qoldiq();
//       return;
//     } else {
//       console.log(`${product.toUpperCase()}ni qabul qila olmaymiz!\n***`);
//     }
//   }
// }

// const shop = new Shop(4, 5, 2);

// shop.qoldiq();
// shop.sotish("non", 3);
// shop.qabul("cola", 4);
// shop.sotish("max", 9);
// shop.qabul("banan", 7);

///\\\///\\\///\\\
// Task B
// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

// function countDigits(str) {
//   let count = 0;
//   for (let i = 0; i < str.length; i++) {
//     if (str[i] >= 0 && str[i] <= 9) {
//       count++;
//     }
//   }
//   return count === 0
//     ? console.log("Afsuski raqam mavjud emas")
//     : console.log(count);
// }

// countDigits("ad2a54y79wet0sfgb9");

///\\\///\\\///\\\
// TASK A
// Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
// MASALAN countLetter("e", "engineer") 3ni return qiladi.

// masalani yechimi:

// function counterLetter(letter, word) {
//   let count = 0;
//   for (let i = 0; i < word.length; i++) {
//     if (word[i] === letter) {
//       count++;
//     }
//   }
//   return count === 0 ? "bunday harf mavjud emas" : count;
// }

// console.log("Task javobi:");
// console.log(counterLetter("e", "engineer"), "\n\n\n");

//
//
//
//
//
//

//       21-22-DARS SYNCHRONOUS & ASYNCHRONOUS

// console.log("Jack Ma maslahatlari");
// const list = [
//   "yaxshi talaba bo'ling", // 0-20
//   "to'g'ri boshliq tanlang va ko'proq hato qiling", // 20-30
//   "o'zingizga ishlashni boshlang", // 30-40
//   "siz kuchli bo'lgan narsalarni qiling", // 40-50
//   "yoshlarga investitsiya qiling", // 50-60
//   "endi dam oling foydasi yo'q endi", // 60
// ];

//        SYNCHRONOUS FUNCTION
// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("please insert number", null);
//   else if (a > 0 && a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setInterval(() => {
//       callback(null, list[5]);
//     }, 2000);
//   }
// }

//    Call qismi
// console.log("passed here 0");

// //  shu yerdagi 1chi argumentni o'rniga 60 > raqam yozib ko'rsangiz setInterval ishlaydi
// maslahatBering(42, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log("javob:", data);
//   }
// });

// console.log("passed here 1");

/* Hozir javob:

   passed here 0
   passed here 1
   javob: endi dam oling foydasi yo'q endi

   chunki setTimeout methodi macrotask hisoblanib  funksiyalar ishlashi navbatida eng oxirida turadi      synchron func >> async func || promise >> setTimeout || setInterval
*/

// console.log("**********************");

//       ASYNCHRONOUS FUNCTION

// async function giveAdvise(a) {
//   if (typeof a !== "number") throw new Errror("please insert number");
//   else if (a > 0 && a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//       setTimeout(() => {
//         resolve(list[5]);
//       }, 3000);
//     });
//   }
// }

// //    Call 1-usul   via   -- then, catch (promise hell bo'ladi)
// console.log("passed here 0");
// giveAdvise(19)
//   .then((data) => {
//     giveAdvise(32)
//       .then((data) => {
//         giveAdvise(45)
//           .then((data) => {
//             console.log("javob:", data, "\n");
//           })
//           .catch((err) => {
//             console.log("ERROR:", err);
//           });
//         console.log("javob:", data, "\n");
//       })
//       .catch((err) => {
//         console.log("ERROR:", err);
//       });
//     console.log("javob:", data, "\n");
//   })
//   .catch((err) => {
//     console.log("ERROR:", err);
//   });
// console.log("passed here 1");

//\\//\\
// console.log("==================");

//       Call 2-usul  via  -- async, await (promise hell bo'lmaydi)
// async function run() {
//   let javob = await giveAdvise(23);
//   console.log(javob);
//   javob = await giveAdvise(36);
//   console.log(javob);
//   javob = await giveAdvise(73);
//   console.log(javob);
//   javob = await giveAdvise(58);
//   console.log(javob);
//   javob = await giveAdvise(44);
//   console.log(javob);
// }
// run();
