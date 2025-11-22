/* Task_04*/
 // a) "be" in "To be or not to be!"
let str1 = "To be or not to be!";
let re1 = /be/;
console.log("Contains 'be'? ", re1.test(str1));  // true

// b) "BE" case-insensitive
let re2 = /BE/i;
console.log("Contains 'BE' (ignore case)? ", re2.test(str1));  // true

// c) "be" matches full string?
let re3 = /^be$/;
console.log("Matches full string? ", re3.test(str1));  // false

// d) only numbers?
let str2 = "1234";
let re4 = /^\d+$/;
console.log("1234 only numbers? ", re4.test(str2));  // true

// e) Date DD-MM-YYYY
let str3 = "24-12-2020";
let re5 = /^(\d{1,2})-(\d{1,2})-(\d{4})$/;
console.log("Is valid date? ", re5.test(str3));  // true

let match = str3.match(re5);
if (match) {
    console.log("Month extracted from date: ", match[2]);  // 12
}
