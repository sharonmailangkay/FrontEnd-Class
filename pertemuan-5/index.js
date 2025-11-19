// //IIFE & Callback Function
// // 1. IIFE (Immediately Invoked Function Expression)
// // Self-executing annoymous Function
 (function (){
     console.log("Hello World");             //annonymous Function
 })();
 // IIFE with parameter & return value
 (function (fullName){
     console.log("waddup"+ fullName);             //annonymous Function })("Yong");

// //2. Callback Function
// function passed into another function as an argument

// function greetings(callback){
//     callback();
// }
// //callback function must be an anonymous function
// greetings(function (){
//     console.log("waddup callback");
// });

function greetings(callback){
    let result = callback ("Yong");
    console.log(result);         //argumen
}
//callback function must be an anonymous function
greetings(function (fullName){      //parameter
    return "Waddup " + fullName;
});

//Exercise #01
//Buatlah program untuk menghitung BMI dimana menggunakan
//1. IIFE
//2. Callback Function
//yang memiliki parameter dan return value