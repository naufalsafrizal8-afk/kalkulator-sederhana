function hitung(operasi) {
  let a = parseFloat(document.getElementById('angka1').value);
  let b = parseFloat(document.getElementById('angka2').value);
  let hasil;

  if (isNaN(a) || isNaN(b)) {
    tampilkanPopup("Masukkan kedua angka terlebih dahulu!");
    return;
  }

  switch (operasi) {
    case 'tambah': hasil = a + b; break;
    case 'kurang': hasil = a - b; break;
    case 'kali': hasil = a * b; break;
    case 'bagi': hasil = b !== 0 ? a / b : 'Tidak bisa dibagi 0'; break;
  }

  tampilkanPopup("Hasilnya adalah: " + hasil);
}

function tampilkanPopup(pesan) {
  const popup = document.getElementById("popup");
  const hasilEl = document.getElementById("hasil");
  hasilEl.textContent = pesan;
  popup.style.display = "flex";

  const tutupBtn = document.getElementById("tutup");
  tutupBtn.onclick = () => popup.style.display = "none";

  // Tutup popup kalau klik di luar kotak
  window.onclick = (e) => {
    if (e.target === popup) {
      popup.style.display = "none";
    }
  }
}
