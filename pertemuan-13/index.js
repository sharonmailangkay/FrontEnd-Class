
import { ambilDataUser } from "./ambilDataUser.js";

ambilDataUser();

//1. Mengapa kita butuh .json() setelah fetch()?
//=Karena fetch() hanya mengembalikan HTTP Response object, bukan data langsung.
//=.json() dipakai untuk mengubah body response menjadi objek JSON agar bisa diolah di JavaScript.
//2. Jika API gagal merespons, bagaimana cara menambahkan error handling?
//=Gunakan .catch() dalam promise chaining, atau try...catch pada async/await.





