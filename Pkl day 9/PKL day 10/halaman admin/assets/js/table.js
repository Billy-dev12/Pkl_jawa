var BaseURL = 'http://127.0.0.1:8000/api';

function loadData(tipe) {
    // Tentukan endpoint berdasarkan tombol yang diklik
    // Jika tipe 'kerja', akses /kerjas. Jika tidak, akses /list-nama
    let endpoint = (tipe === 'kerja') ? 'kerjas' : 'list-nama';
    // Tambahkan ini di dalam fungsi loadData(tipe)
    document.getElementById('btn-tambah').href = `index_copy.html?mode=${tipe}`;

    fetch(`${BaseURL}/${endpoint}`)
        .then(res => res.json())
        .then(hasil => {
            const jawa = document.getElementById('daftar-nama');
            const header = document.getElementById('header-tabel');
            const judul = document.getElementById('judul-table');
            jawa.innerHTML = '';

            // Update Header Tabel agar sesuai dengan datanya
            if (tipe === 'kerja') {
                judul.innerText = "Daftar Perusahaan";
                header.innerHTML = `
                    <tr>
                        <th>#</th>
                        <th>Nama Perusahaan</th>
                        <th>Alamat</th>
                        <th>Aksi</th>
                    </tr>`;
            } else {
                judul.innerText = "Daftar Nama";
                header.innerHTML = `
                    <tr>
                        <th>#</th>
                        <th>Nama</th>
                        <th>No HP</th>
                        <th>Perusahaan</th>
                        <th>Aksi</th>
                    </tr>`;
            }

            // Loop data
            hasil.data.forEach((item, index) => {
                let baris = '';
                if (tipe === 'kerja') {
                    // Tampilan jika data kerja
                    const { id, nama_perusahaan, alamat_perusahaan } = item;
                    baris = `
                        <tr>
                            <td>${index + 1}</td>
                            <td>${nama_perusahaan}</td>
                            <td>${alamat_perusahaan}</td>
                            <td>
                                <button class="btn btn-danger btn-sm" onclick="hapusData(${id}, 'kerja')">Hapus</button>
                                <a href="index_copy.html?id=${id}" class="btn btn-warning btn-sm">Edit</a>
                            </td>
                        </tr>`;
                } else {
                    // Tampilan jika data nama (seperti kode lamamu)
                    const { id, nama, no_hp, kerja } = item;
                    baris = `
                        <tr>
                            <td>${index + 1}</td>
                            <td>${nama}</td>
                            <td>${no_hp}</td>
                            <td>${kerja ? kerja.nama_perusahaan : '-'}</td>
                            <td>
                                <button class="btn btn-danger btn-sm" onclick="hapusData(${id}, 'nama')">Hapus</button>
                                <a href="index_copy.html?id=${id}" class="btn btn-warning btn-sm">Edit</a>
                            </td>
                        </tr>`;
                }
                jawa.innerHTML += baris;
            });
        });
}

// Panggil pertama kali untuk list nama
loadData('nama');

function hapusData(id, tipe) {
    let endpoint = (tipe === 'kerja') ? 'kerjas' : 'list-nama';

    fetch(`${BaseURL}/${endpoint}/${id}`, {
        method: 'DELETE'
    })
        .then(res => res.json())
        .then(hasil => {
            alert(hasil.pesan || hasil.massage); // antisipasi beda tulisan di json
            loadData(tipe); // reload data sesuai tipenya
        });
}