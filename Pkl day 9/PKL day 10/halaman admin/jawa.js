var BaseURL = 'http://127.0.0.1:8000/api';

function loadData(tipe) {
    let endpoint = (tipe === 'kerja') ? 'kerjas' : 'list-nama';
    document.getElementById('btn-tambah').href = `index_copy.html?mode=${tipe}`;

    fetch(`${BaseURL}/${endpoint}`)
        .then(res => res.json())
        .then(hasil => {
            const jawa = document.getElementById('daftar-nama');
            const header = document.getElementById('header-tabel');
            const judul = document.getElementById('judul-table');
            jawa.innerHTML = '';

            // Update UI (Header & Judul)
            if (tipe === 'kerja') {
                judul.innerText = "Daftar Perusahaan";
                header.innerHTML = `<tr><th>#</th><th>Nama Perusahaan</th><th>Alamat</th><th>Aksi</th></tr>`;
            } else {
                judul.innerText = "Daftar Nama";
                header.innerHTML = `<tr><th>#</th><th>Nama</th><th>No HP</th><th>Perusahaan</th><th>Aksi</th></tr>`;
            }

            // ==========================================
            // DISINI MULAI DESTRUCTURING-NYA
            // ==========================================
            hasil.data.forEach((item, index) => {
                let baris = '';

                if (tipe === 'kerja') {
                    // Ambil properti yang dibutuhkan dari 'item' (perusahaan)
                    const { id, nama_perusahaan, alamat_perusahaan } = item;

                    baris = `
                        <tr>
                            <td>${index + 1}</td>
                            <td>${nama_perusahaan}</td>
                            <td>${alamat_perusahaan}</td>
                            <td>
                                <button class="btn btn-danger btn-sm" onclick="hapusData(${id}, 'kerja')">Hapus</button>
                                <a href="index_copy.html?id=${id}&mode=kerja" class="btn btn-warning btn-sm">Edit</a>
                            </td>
                        </tr>`;
                } else {
                    // Ambil properti dari 'item' (orang). 
                    // Kita bahkan bisa ambil 'kerja' yang merupakan objek di dalamnya!
                    const { id, nama, no_hp, kerja } = item;

                    baris = `
                        <tr>
                            <td>${index + 1}</td>
                            <td>${nama}</td>
                            <td>${no_hp}</td>
                            <td>${kerja ? kerja.nama_perusahaan : '-'}</td>
                            <td>
                                <button class="btn btn-danger btn-sm" onclick="hapusData(${id}, 'nama')">Hapus</button>
                                <a href="index_copy.html?id=${id}&mode=nama" class="btn btn-warning btn-sm">Edit</a>
                            </td>
                        </tr>`;
                }
                jawa.innerHTML += baris;
            });
        });
}