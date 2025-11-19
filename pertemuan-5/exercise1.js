// Nama: Mailangkay, Sharon Georgina

// 1. IIFE

let bmiIIFE = (function (berat, tinggi) {
    let bmi = berat / (tinggi * tinggi);
    return bmi > 25 
        ? "BMI anda adalah " + bmi + ", kategori kelebihan berat badan"
        : "BMI anda adalah " + bmi + ", kategori berat badan normal";
})(80, 1.7);

console.log(" Hasil BMI dengan IIFE ");
console.log(bmiIIFE);

// 2. Callback Function

function calculateBMI(berat, tinggi, callback) {
    let bmi = berat / (tinggi * tinggi);
    return callback(bmi);  
}

let result = calculateBMI(80, 1.7, function (bmi) {
    if (bmi > 25) {
        return "BMI anda adalah " + bmi + ", kategori kelebihan berat badan";
    } else {
        return "BMI anda adalah " + bmi + ", kategori berat badan normal";
    }
});

console.log(" Hasil BMI dengan Callback ");
console.log(result);


