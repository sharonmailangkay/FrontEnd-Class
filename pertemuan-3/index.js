//JavaScript Variable & Operators
//1. JavaScripts Variable
//kalau deklarasi variable pakai "let" & "const"
//kalau let bisa diganti ganti sedangkan cost sudah konstan tidak bisa diganti
//javascript bersifat case sensitive

// let fullName = "John Doe"    //yg sering dipakai di javascript (konvensi camel case)
// let full_name = "John Doe"   //snake case
// let FullName = "John Doe"    //Pascal case

console.log(fullName)

//tipe-tipe data yang ada di javascript
const gender = "male" //string
let age = 30 //number integer
let weight = 90.6 //number float
let isMarried = false //boolean
let grade = null //null atau nilai kosong
let address //undefined

console.log(gender, age, weight, isMarried, grade, address)

// kalau ingin variabel sama tekan ctrl /

//2. Javascript Operator
//a. Arithmetic operator (+, -, *, /, %, **)
// let bil1 = 20
// let bil2 = 5
console.log(bil1 + bil2) //25
console.log(bil1 - bil2) //15
console.log(bil1 * bil2) //100
console.log(bil1 / bil2) //4
console.log(bil1 % bil2) //0
console.log(bil1 ** bil2) //3200000

//mini exercise
//buatlah program untuk menghitung luas lingkaran dimana r/jari-jari anda tentukan sendiri dan tampilkan hasilnya

const PHI = 3.14
let r = 5
let luas = PHI * (r*r)
console.log(luas)

//b. Assignment Operator (=, +=, -=, *=, /=)
let bilangan = 5 
bilangan = bilangan + 10
bilangan += 5
console.log(bilangan)

//c. String Operator (+) Concatination (gabungkan)
let firstName = "John"
let lastName = "Doe"
let fullName = firstName + "" + lastName
console.log(fullName)

//d. Relational Operator (==, ===, >, <, >=, <=, !=)
let bil1 = 10
let bil2 = 20
let bil3 = "10"

console.log(bil1 == bil3) //true
console.log(bil1 === bil3) //false
console.log(bil1 > bil2) //false
console.log(bil1 < bil2) //true

//e. Logical Operator (&&, ||, !)
console.log(true && true) //true
console.log(false && false) //true

console.log(true || true) //true
console.log(false || false) // true

//f. Ternary Operator (? :)
let age = 16
let isEligible = age >= 17 ? "Bisa buat KTP" : "belum bisa"
console.log(isEligible)

//Mini Exercise
//buatlah program yang menghitung BMI (body mass index)
//rumus BMI = berat(kg) / (tinggi (m) * tinggi (m)) 
//jika hasilnya BMI > 25 -> "BMI anda adalah ......., kategori kelebihan berat badan"
//BMI < 25 -> "BMI anda adalah .........., kategori berat badan normal"


let berat = 90.5
let tinggi = 1.77
let bmi = berat / (tinggi * tinggi)
let hasil = bmi > 25 ? "BMI anda adalah" + bmi + ",kategori"
console