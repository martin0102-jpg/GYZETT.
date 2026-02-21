const btnHitung = document.getElementById('hitungButton')

btnHitung.addEventListener('click', function() {
    // ambil data
    const nama = document.getElementById('namaPelanggan').value;
    const belanja = parseInt(document.getElementById('totalBelanja').value);
    const ismember = document.getElementById('statusMember').checked;
    const struk = document.getElementById('struk');

    const teksHasil = document.getElementById('resTotal');

    if (!nama || !belanja) {
        alert("mohooon isi nama dan total belaja terlebih dahulu");
        return;
    
    }

    if (belanja < 0) {
    teksHasil.innerText = "Harga tidak valid";
    teksHasil.style.color = "blue"; 
    struk.style.display = "block";  
    struk.style.backgroundColor = "#ffcdd2";

    document.getElementById('resNama').innerText = "";
    document.getElementById('resDiskon').innerText = "";
    return; 
    } 

    // logika dsikon
    let diskon = 0;
    if (belanja > 500000 && ismember) {
        diskon = 20;
    } else if ( ismember) {
        diskon = 10;
    } else if (belanja > 500000) {
        diskon = 5;
    }

    // hitung
    const potongan = belanja * (diskon / 100);
    const hargaAkhir = belanja - potongan

    if (hargaAkhir > 500000) {
        struk.style.backgroundColor = "#8ef997";
    } else {
        struk.style.backgroundColor = "#f9f9f9"
    }


    // tampilkan ke pelanggan
    document.getElementById('resNama').innerText = (`pelanggan : ${nama}`);
    document.getElementById('resDiskon').innerText = `Diskon : ${diskon}% (Rp ${potongan})`;
    document.getElementById('resTotal').innerText = `Total harga akhir  : Rp ${hargaAkhir}`;

    // munculkan struknya
    struk.style.display ="block";
    struk.style.borderLeft = "5px solid green"

});