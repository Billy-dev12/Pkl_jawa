document.addEventListener('DOMContentLoaded', function () {
    const BaseURL = 'http://127.0.0.1:8000/api';
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');
    const mode = params.get('mode') || 'nama';

    const wadahForm = document.getElementById('tempat-form');

    // 1. BUAT VARIABEL TEMPLATE FORM
    let formTemplate = '';

    if (mode === 'kerja') {
        document.getElementById('judul-form').innerText = "Form Data Perusahaan";
        formTemplate = `
            <form id="formData">
                <input type="hidden" id="id">
                <div class="mb-3">
                    <label class="form-label">Nama Perusahaan</label>
                    <input type="text" class="form-control" id="nama_perusahaan" required>
                </div>
                <div class="mb-3">
                    <label class="form-label">Alamat Perusahaan</label>
                    <textarea class="form-control" id="alamat_perusahaan" required></textarea>
                </div>
                <button type="submit" class="btn btn-success">Simpan Perusahaan</button>
                <a href="index.html" class="btn btn-secondary">Kembali</a>
            </form>`;
    } else {
        document.getElementById('judul-form').innerText = "Form Data Nama";
        formTemplate = `
            <form id="formData">
                <input type="hidden" id="id">
                <div class="mb-3">
                    <label class="form-label">Nama Lengkap</label>
                    <input type="text" class="form-control" id="nama" required>
                </div>
                <div class="mb-3">
                    <label class="form-label">No HP</label>
                    <input type="text" class="form-control" id="no_hp" required>
                </div>
                <div class="mb-3">
                    <label class="form-label">Pilih Pekerjaan</label>
                    <select id="kerja_id" class="form-select" required>
                        <option value="">-- Pilih Pekerjaan --</option>
                    </select>
                </div>
                <button type="submit" class="btn btn-primary">Simpan Nama</button>
                <a href="index.html" class="btn btn-secondary">Kembali</a>
            </form>`;
    }

    // Suntikkan template ke HTML
    wadahForm.innerHTML = formTemplate;

    // 2. LOGIKA EDIT (Jalankan SETELAH form disuntikkan)
    if (idParam) {
        let endpoint = (mode === 'kerja') ? 'kerjas' : 'list-nama';
        fetch(`${BaseURL}/${endpoint}/${idParam}`)
            .then(res => res.json())
            .then(hasil => {
                const data = hasil.data;
                document.getElementById('id').value = data.id;
                if (mode === 'kerja') {
                    document.getElementById('nama_perusahaan').value = data.nama_perusahaan;
                    document.getElementById('alamat_perusahaan').value = data.alamat_perusahaan;
                } else {
                    document.getElementById('nama').value = data.nama;
                    document.getElementById('no_hp').value = data.no_hp;
                    loadKerja(data.kerja_id);
                }
            });
    } else if (mode === 'nama') {
        loadKerja();
    }

    // 3. LOGIKA SUBMIT
    document.getElementById('formData').addEventListener('submit', function (e) {
        e.preventDefault();
        const id = document.getElementById('id').value;
        let url = (mode === 'kerja') ? `${BaseURL}/kerjas` : `${BaseURL}/list-nama`;
        let method = id ? 'PUT' : 'POST';
        if (id) url += `/${id}`;

        // Ambil data dari form sesuai mode
        let bodyData = {};
        if (mode === 'kerja') {
            bodyData = {
                nama_perusahaan: document.getElementById('nama_perusahaan').value,
                alamat_perusahaan: document.getElementById('alamat_perusahaan').value
            };
        } else {
            bodyData = {
                nama: document.getElementById('nama').value,
                no_hp: document.getElementById('no_hp').value,
                kerja_id: document.getElementById('kerja_id').value
            };
        }

        fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bodyData)
        })
        .then(res => res.json())
        .then(hasil => {
            alert(hasil.message || "Berhasil!");
            window.location.href = 'index.html';
        });
    });

    function loadKerja(selectedId = null) {
        fetch(`${BaseURL}/kerjas`)
            .then(res => res.json())
            .then(hasil => {
                const select = document.getElementById('kerja_id');
                if (!select) return;
                hasil.data.forEach(item => {
                    const option = document.createElement('option');
                    option.value = item.id;
                    option.textContent = item.nama_perusahaan;
                    if (selectedId && selectedId == item.id) option.selected = true;
                    select.appendChild(option);
                });
            });
    }
});