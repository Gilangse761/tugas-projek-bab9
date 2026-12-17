function FormFeedback({
    feedback,
    handleFeedback,
    submitFeedback,
    resetFeedback,
    hasil,
}) {
    return (
        <div className="form-card">
            <h2>3. Form Kritik dan Saran</h2>
            <form onSubmit={submitFeedback}>
                <div className="form-group">
                    <label htmlFor="namaFeedback">Nama</label>
                    <input
                        type="text"
                        id="namaFeedback"
                        name="nama"
                        value={feedback.nama}
                        onChange={handleFeedback}
                        placeholder="Masukkan nama Anda"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="penilaian">Penilaian Layanan</label>
                    <select
                        id="penilaian"
                        name="penilaian"
                        value={feedback.penilaian}
                        onChange={handleFeedback}
                        required
                    >
                        <option value="">-- Pilih Penilaian --</option>
                        <option value="Sangat Baik">Sangat Baik</option>
                        <option value="Baik">Baik</option>
                        <option value="Cukup">Cukup</option>
                        <option value="Kurang">Kurang</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="pesan">Kritik dan Saran</label>
                    <textarea
                        id="pesan"
                        name="pesan"
                        rows="3"
                        value={feedback.pesan}
                        onChange={handleFeedback}
                        placeholder="Tuliskan kritik dan saran Anda"
                        required
                    />
                </div>

                <div className="button-group">
                    <button type="submit" className="btn-submit">
                        Kirim Feedback
                    </button>
                    <button type="button" className="btn-reset" onClick={resetFeedback}>
                        Reset
                    </button>
                </div>
            </form>

            {hasil && (
                <div className="hasil">
                    <h3>Hasil Kritik dan Saran:</h3>
                    <p><strong>Nama:</strong> {hasil.nama}</p>
                    <p><strong>Penilaian Layanan:</strong> {hasil.penilaian}</p>
                    <p><strong>Kritik dan Saran:</strong> {hasil.pesan}</p>
                </div>
            )}
        </div>
    );
}

export default FormFeedback;