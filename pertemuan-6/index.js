// //cara mendeklarasikan array di javascript
// //1.array,[]
// //Cara 1. array literal
// let students= ["John","jack","Marcel","Sharon"];
// let john=["john doe",30,true,["16",17,18]];
// //cara 2.kata kunci 'new"
// let employees=new Array("john","Jack","zack","Mack")


// //menampilkan semua element array sekaligus
// console.log(students)
// john[2]=false;
// console.log(john)
// //menampilkan element terakhir dalam array
// console.log(students.length);
// console.log(students[students.length -1])
// //array method 
// let array =[1,2,3,"he is going to the school",false,true]
// //2.tostring(merubah array menjadi string)
// console.log(array.toString())
// //2.Join(
// console.log(array.join(""))
// console.log(array.join(" "))

// //3.pop() menghapus element terakhir
// array.pop
// console.log(array)
// //4.push()menambah element terakhir
// array.push("selamat ulang tahun")
// console.log(array)
// //5.shift() menghapus element pertama
// array.shift()
// console.log(array)
// //6.unshift() menambah element pertama
// array.unshift("what?")
// console.log(array)
// //7.splice() tambah/hapus element di tengah
// array.splice(4,1, "hello world")
// console.log(array)
// //8.slice() -ambil element array dan simpan ke array baru
// let numbers=array.slice(1,4)
// console.log(numbers)
// //9.concat()"menggabungkan"
// let num1=[1,2,3]
// let num2 =[4,5,6]
// let num3 = [7,8,9]
// let combinedNumber =num1.concat(num2,num3)
// console.log(combinedNumber)
//2. object
let john ={
    fullname:"john doe",
    age :30,
    isActive : true,
    grade:[80,90,100],
    addres:{
        street:"Jl.wortel monginsidi",
        city:"bitung"
    },
    sayhello:function(){
        console.log("hello my name is"+fullname);
    }
};
//menampilkan semua element dalam object
console.log(john);
//cara akses element dalam object
//cara 1.dotnation
console.log(john.fullname);
console.log(john.grade[1]);
console.log(john.addres.street);
john.sayhello()
//cara 2.brackeet 
console.log(john["fullname"]);
console.log(john["grade"][1]);
console.log(john["addres"]["city"]);
john["sayhello"]();

john.age =35;
john.job="programmer"
delete john.isActive
console.log(john);