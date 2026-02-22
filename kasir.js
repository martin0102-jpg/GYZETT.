let keranjangHarga = [];

const btnTambah = document.getElementById('tambahBarang');
const btnHitungFinal = document.getElementById('hitungFinal');
const listBelanja = document.getElementById('daftarBelanja');
const totalTeks = document.getElementById('totalTeks');
const struk = document.getElementById('struk');

btnTambah.addEventListener('click', function() {
    // Gunakan .value (v kecil)
    const nama = document.getElementById('namaBarang').value;
    const harga = parseInt(document.getElementById('hargaBarang').value);

    if (!nama || isNaN(harga) || harga <= 0) {
        alert("Masukkan nama dan harga barang yang benar");
        return;
    }

    keranjangHarga.push(harga);

    const itemBaru = document.createElement('li');
    // Gunakan toLocaleString (L besar, S besar)
    itemBaru.innerText = `${nama} - Rp ${harga.toLocaleString('id-ID')}`;
    listBelanja.appendChild(itemBaru);

    // Hitung total sementara
    let totalSekarang = 0;
    for (let i = 0; i < keranjangHarga.length; i++) {
        totalSekarang += keranjangHarga[i];
    }
    totalTeks.innerText = ` Rp ${totalSekarang.toLocaleString('id-ID')}`;

    document.getElementById('namaBarang').value = "";
    document.getElementById('hargaBarang').value = "";
});

btnHitungFinal.addEventListener('click', function() {
    let totalBelanja = 0;
    for (let i = 0; i < keranjangHarga.length; i++) {
        totalBelanja += keranjangHarga[i];
    }

    if (totalBelanja === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    let diskon = 0;
    const ismember = document.getElementById('statusMember').checked;

    if (totalBelanja > 500000 && ismember) {
        diskon = 20;
    } else if (ismember) {
        diskon = 10;
    } else if (totalBelanja > 500000) {
        diskon = 5;
    }

    const potonganharga = totalBelanja * (diskon / 100);
    const hargaAkhir = totalBelanja - potonganharga;

    // Menampilkan ke struk
    document.getElementById('resDiskon').innerText = `Diskon: ${diskon}% (Rp ${potonganharga.toLocaleString('id-ID')})`;
    document.getElementById('resTotal').innerText = `TOTAL AKHIR: Rp ${hargaAkhir.toLocaleString('id-ID')}`;
    
    // Munculkan struknya!
    struk.style.display = "block";
});