// console.log("Hello World");

// //variables
// name = "Sivam";

// //case sensitive
// // starts from letter, digit, underscore, $
// fullname = "Sivam Gouda";
// console.log(fullname)

// age = 23;
// console.log(age)

// gender = "male"
// console.log(gender)

// //var, let, const

// let name;
// name = "Sivam"

// const age;
// age = 23

// // In const we can't declare the value after we have to give on that line onky.
// // Block Scope :
// {

// }

// //Global Scope

// //Data Types :

// //Primitive : Number, String, Boolean, Null, Undefined, Symbol, BigInt
// age = 23;
// price = 99.99;

// name = "Sivam";
// name = 'Sivam Gouda';

// isPass = false;

// x = null; // O/p of null is always "object".

// y = undefined;

// let b = BigInt(1234567890);

// let a = Symbol("Sivam");

//Non-primitive

//Object :   

// typeof is the keyword used to get the type.

const product = {
    _productname : "Motorola g60",
    productcolour : "Blue",
    variant : 128,
    price : 20000,
    isDiscount : true,
    Discper : 13
}
console.log(product)

// Operator : 
// Arithmetic Operator { +, -, *, /, %, ++, --, }
// Assignment Operator ( =, +=, -=, %=, **=)
// Comparison Operator { ==, !=, ===, !==}
// Logical Operator { &&, ||, ! }

// Conditional Statements

//if
// a = 18
// if (a>= 18){
//     console.log("Ready to vote");
// }
// else{
//     console.log("Not ready to vote");
// }

// a = 4
// if (a%2 == 0){
//     console.log("Even Number");
// }
// else{
//     console.log("Odd Number");
// }

// mark = 82;

// switch (mark) {
//     case mark > 80:
//         console.log("Grade A");
//         break;
//     case mark > 70:
//         console.log("Grade B");
//         break;
//     case mark > 60:
//         console.log("Grade C");
//         break;
//     case mark < 60:
//         console.log("Fail");
//         break;

//     default:
//         console.log("Invalid");
//         break;
// }

//Loops :

// for (let i = 1; i <=100; i++ ){
//     if ( i % 2 == 0){
//         console.log(i);
//     }
// }
// console.log("Odd numbers");
// for (let i = 1; i <=100; i++ ){
//     if(i % 2 !=0){
//         console.log(i);
//     }
// }

// //String : Collection of characters

// let str = "Hello World"
// console.log(typeof str);
// console.log(str.length);  //to find len of string


// let fullname = prompt("Enter your full name:");
// let myname = fullname.toLowerCase()
// console.log(`Username: @${myname}${fullname.length}`);

// let price = [250, 645, 300, 900, 500, 466, 789, 987, 998]

// for(let i = 0; i < price.length; i++){
//     price[i] = price[i]*(90/100);
//     console.log(price[i]);
// }

//  let mncs = ["Google", "Microsoft", "Netflix"];
//  mncs.unshift("TCS");
//  mncs.push("Infosys");
//  console.log(mncs);

//  function vowelCount(str) {
//     str = str.toLowerCase();
//     let count = 0;

//     for (let i = 0; i < str.length; i++){
//         if ( str[i] == 'a' || str[i] == 'e' || str[i] == 'i' || str[i] == 'o' || str[i] == 'u'){
//             count++;
//         }
//     }

//     return count;
//  }

//  let name = prompt("Enter a string");
//  console.log(`The Vowel count of string ${name} is ${vowelCount(name)}`);

//  let oddNumbers = (a) => {
//     let result = [];

//     for (let i=0; i<=100; i++){
//         if(i%2!==0){
//             result = i;
//         }
//     }
//     document.body.innerHTML=`Odd numbers from 1 to 100 ${result}`
//  }

let clicks = 0;

const btn = document.getElementById("btn");
const box = document.getElementById("box");
const count = document.getElementById("count");

btn.addEventListener("click", function(){
    let randomTop = Math.floor(Math.random()*220);
    let randomLeft = Math.floor(Math.random() * 380);

    box.style.top = randomTop + "px";
    box.style.left = randomLeft + "px";

    clicks++;

    count.innerText = `Button clicked: ${clicks} times`;

})
