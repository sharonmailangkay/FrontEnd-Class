// //JavaScript "Function" = Bagian dari kode program yang berfungsi untuk menjalankan suatu tugas tertentu

// //cara 1. Function Declaration  function hoisting hanya bisa dilakukan di cara pertama
// function greetings(){
//     console.log("Hello World")
// }

// greetings() //call function

// //cara 2. Function Expression
// const greetings2 = function (){
//     console.log("Hello world 2")
// }
// greetings2()

// // Function with input (parameter & argument)
// // and output (return value)

//                 parameter bisa lebih dari satu
function greetings(fullName){
    return "Hello" + fullName
}

//                     argument sebagai input

//let output2 = greetings2("Jane Doe")
//console.log(output2)

//Global, local, Block Scope dari Variable
let x = 10
console.log(x) //10 
function func1(){
    let y = 20 //local function variable
    console.log(x) //10
    console.log(y) //20   
    if(true){
        let z = 30 // Local blok variable
        console.log(x) //10  BLOCK
        console.log(y) //20
        console.log(z) //30
    }
}
func1()

//Mini Exercise: modifikasi mini exercise sebelumnya ttg menghitung BMI dengan menggunkanan function dimana function tsb memiliki input dan output, berat dan tinggi sebagai input dan BMIsebagai output

function calculateBMI(berat, tinggi){
    let bmi = berat / (tinggi * tinggi)
    return bmi > 25 ? "BMI anda adalah" + bmi + ",kategori":"BMI anda adalah" + bmi + ",kategori"
}

let output = calculateBMI(63, 1.6)
console.log(output)

// pelajari tentang IIFE & CallBack