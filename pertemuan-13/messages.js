//2.  Buat file messages.js.
import helloWorld from "helloWorld.js";

async function messages() {
  const msg = await helloWorld();
  console.log(msg);
}
messages();

//1. Mengapa kita perlu menambahkan await di dalam messages?
//=Karena helloWorld() mengembalikan Promise, bukan string langsung.
//=await dipakai agar kita bisa mendapatkan hasil resolvenya ("Hello World!")

//2. Apa yang terjadi jika await dihapus?
//=Variabel msg akan berisi Promise yang belum tentu selesai

//3. Mengapa kita perlu menggunakan export dan import di sini?
//=export default → membuat fungsi dapat dipanggil dari file lain.
//=import → untuk mengambil fungsi itu ke dalam file lain.
//=Tanpa export/import, helloWorld hanya bisa dipakai di file yang sama.
