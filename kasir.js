let keranjangHarga = [];

const btnTambah = document.getElementById('tambahBarang');
const btnHitungFinal = document.getElementById('hitungFinal');
const listBelanja = document.getElementById('daftarBelanja');
const totalTeks = document.getElementById('totalTeks');
const struk = document.getElementById('struk');

btnTambah.addEventListener('click', function() {
    // Gunakan .value 
    const nama = document.getElementById('namaBarang').value;
    const harga = parseInt(document.getElementById('hargaBarang').value);

    if (!nama || isNaN(harga) || harga <= 0) {
        alert("Masukkan nama dan harga barang yang benar");
        return;
    }

    const itemBarang = {
        namaBarang : nama,
        hargaBarang : harga
    };
    keranjangHarga.push(itemBarang);


    // Hitung total sementara
    renderUlangDaftar();
    totalTeks.innerText = ` Rp ${totalSekarang.toLocaleString('id-ID')}`;

    document.getElementById('namaBarang').value = "";
    document.getElementById('hargaBarang').value = "";
});

btnHitungFinal.addEventListener('click', function() {
    let totalBelanja = 0;
    for (let i = 0; i < keranjangHarga.length; i++) {
        totalBelanja += keranjangHarga[i].hargaBarang;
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

function hapusBarang(index) {
    // hapus data dari array berdasarkan urutannya (index)
    keranjangHarga.splice(index, 1);
    
    // gambar ulang daftar di layar (supaya urutan tombol hapus tetap benar)
    renderUlangDaftar();
}

function renderUlangDaftar() {
     listBelanja.innerHTML = ""  // kosongkan layar dulu
     let totalSekarang = 0;

     keranjangHarga.forEach((item, i) => {
        const li = document.createElement('li');
        li.innerHTML = `
           ${item.namaBarang} - Rp ${item.hargaBarang.toLocaleString()}
           <button onclick = "hapusBarang(${i})">❌</button>
        `;

        listBelanja.appendChild(li);
        totalSekarang += item.hargaBarang;
     });
     totalTeks.innerText = `Rp ${totalSekarang.toLocaleString()}`;
}