function hitungTotal(nama, belanja, Member) {
    let diskon = 0;

    if (belanja > 500000 && Member) {
        diskon = 20;
    } else if (Member) {
        diskon = 10;
    }

    const potongan = belanja * (diskon / 100);
    const hargaAkhir = belanja - potongan;

    return `pelanggan: ${nama} | diskon: ${diskon} | total: Rp ${hargaAkhir}`;

}

function bolehNonton(nama,usia) {
    if(usia >= 17) {
        return `silahkan masuk, ${nama}`
    }else {
        return `pulang dek ${nama}, belum cukup umur`
    }
}

console.log(hitungTotal("kautsar", 1200000, true));
console.log(hitungTotal("rayhan", 1300000, false));
console.log(hitungTotal("jawir", 200000, false));

console.log(bolehNonton("martin", 20));
console.log(bolehNonton("fithra", 15));


