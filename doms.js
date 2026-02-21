// mengambil elemen dari html dan simpan di variabel js
const inputUsia = document.getElementById('inputUsia');
const inputNama = document.getElementById('inputNama');
const tombol = document.getElementById('tombolKlik');
const teksHasil = document.getElementById('hasil');

// tambahkan event listener
tombol.addEventListener('click', function() {
    const usia = inputUsia.value; // mengambil angka yang di input dari user
    const nama = inputNama.value;
    // masukan loogika
    if (usia === "") {
        teksHasil.innerText = "isi dulu usianya";
        teksHasil.style.color = "orange";
    } else if (usia >= 17) {
        teksHasil.innerText = `Selamat ${nama} kamu boleh menonton`;
        teksHasil.style.color = "green";
    } else {
        teksHasil.innerText = `Maaf ${nama} usia kamu belum cukup untuk menonton`
        teksHasil.style.color = "red";
    }
})