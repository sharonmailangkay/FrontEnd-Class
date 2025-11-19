let fullName = "John Doe"
let age =30
let address = "Manado"

//2. Arrow Funtion
function sayGreetings(fullName){
    return 'Hello my name is ${fullName}';

}
console.log(sayGreetings("John Doe"));

const sayGreetings2 = () => {
    return 'Hello my name is ${fullName}';
};

//Arrow fucntion pada callback
let numbers = [1, 2, 3, 4, 5];
let output = numbers.map((item) => item);
console.log(output);

//Arrow function pada IIFE
let output2 = (() => "hello")();
console.log(output2);

//3. Default Parameter
// const sayGreetings3 = (fullName, age, address) =>
//     if (fullName === undefined) {
//         fullName = "John";
//     }   
//     if (age === undefined) {
//         age = 30;
//     }
//     if (address === undefined) {
//         address = "Manado";
//     }


const sayGreetings3 = (fullName = "John", age = 30, address = "Manado") =>
    'Halo, nama saya ${fullName}, umur saya ${age} tahun, dan saya tinggal di ${address}'

console.log(sayGreetings());