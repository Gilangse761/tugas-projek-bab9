function FormSurat({ surat, handleSurat, submitSurat, resetSurat, hasil }) {
    return (
        <div className="form-card">
            <h2>2. Form Pengajuan Surat</h2>
            <form onSubmit={submitSurat}>
                <div className="form-group">
                    <label htmlFor="namaSurat">Nama Mahasiswa</label>
                    <input
                        type="text"
                        id="namaSurat"
                        name="nama"
                        value={surat.nama}
                        onChange={handleSurat}
                        placeholder="Masukkan nama pemohon"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="jenisSurat">Jenis Surat</label>
                    <select
                        id="jenisSurat"
                        name="jenisSurat"
                        value={surat.jenisSurat}
                        onChange={handleSurat}
                        required
                    >
                        <option value="">-- Pilih Jenis Surat --</option>
                        <option value="Surat Keterangan Aktif Kuliah">
                            Surat Keterangan Aktif Kuliah
                        </option>
                        <option value="Surat Pengantar Magang / PKL">
                            Surat Pengantar Magang / PKL
                        </option>
                        <option value="Surat Pengantar Penelitian">
                            Surat Pengantar Penelitian
                        </option>
                        <option value="Surat Keterangan Bebas Pustaka">
                            Surat Keterangan Bebas Pustaka
                        </option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="tanggal">Tanggal Pengajuan</label>
                    <input
                        type="date"
                        id="tanggal"
                        name="tanggal"
                        value={surat.tanggal}
                        onChange={handleSurat}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="keperluan">Keperluan</label>
                    <textarea
                        id="keperluan"
                        name="keperluan"
                        rows="3"
                        value={surat.keperluan}
                        onChange={handleSurat}
                        placeholder="Jelaskan keperluan pengajuan surat"
                        required
                    />
                </div>

                <div className="button-group">
                    <button type="submit" className="btn-submit">
                        Ajukan Surat
                    </button>
                    <button type="button" className="btn-reset" onClick={resetSurat}>
                        Reset
                    </button>
                </div>
            </form>

            {hasil && (
                <div className="hasil">
                    <h3>Hasil Pengajuan Surat:</h3>
                    <p><strong>Nama:</strong> {hasil.nama}</p>
                    <p><strong>Jenis Surat:</strong> {hasil.jenisSurat}</p>
                    <p><strong>Tanggal Pengajuan:</strong> {hasil.tanggal}</p>
                    <p><strong>Keperluan:</strong> {hasil.keperluan}</p>
                </div>
            )}
        </div>
    );
}

export default FormSurat;