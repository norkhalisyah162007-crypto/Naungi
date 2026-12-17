# Naungi — Prototipe DPPL dengan alur akun

## Jalankan
Ekstrak ZIP, buka folder Naungi_Alur di VS Code, lalu buka index.html di browser atau via Live Server. Tidak memerlukan Laravel, MySQL, atau XAMPP.

## Alur pengujian pertama: pemilik kos baru
1. Beranda → Daftarkan Kos → Daftar sebagai pemilik kos.
2. Isi informasi contoh (misalnya nama Pemilik Contoh, email pemilik@demo.test, kata sandi contoh minimal 8 karakter). Klik Daftar dan Simulasikan verifikasi email.
3. Dashboard admin kosong → Daftarkan kos → isi nama, alamat, fasilitas, deskripsi, peraturan, harga awal.
4. Data kamar → Tambah kamar → isi nomor dan harga kamar. Kos tampil di daftar publik setelah memiliki kamar.

## Alur pengujian kedua: pemesanan hingga menjadi penghuni
1. Klik Ganti akun demo atau Keluar → Daftar sebagai pencari kos. Buat akun dummy yang berbeda. Verifikasi email contoh.
2. Beranda → Cari Kos → pilih kos yang baru ditambahkan → pilih kamar → Pesan → isi tanggal masuk, durasi dan catatan → ajukan.
3. Gunakan tautan Akses demo di footer untuk kembali ke akun pemilik kos tadi. Dashboard → Pemesanan → Setujui.
4. Ganti akun demo menjadi calon penghuni tadi → Pemesanan Saya → Bayar sewa pertama → Kirim bukti dummy.
5. Kembali ke akun pemilik → Verifikasi pembayaran → Terima. Kamar berstatus Terisi; akun calon penghuni memperoleh peran penghuni.
6. Ganti akun demo ke akun pengguna tadi; dashboard penghuni tampil. Admin bisa menambahkan tagihan manual dan pengumuman; penghuni bisa melaporkan keluhan.

Tersedia akun demo yang sudah terisi: Raka Demo (calon penghuni dengan pemesanan awal), Nina Demo (penghuni aktif), Admin Demo (pemilik kos contoh). Akses melalui tombol Coba akun demo. Semua akun baru yang telah diverifikasi juga ada di daftar akun demo. Untuk mengulang pengujian gunakan Reset data simulasi.

Data tersimpan di localStorage browser. Identitas akun dan pembatasan halaman hanya simulasi frontend, bukan keamanan nyata. Tidak ada password, email, file bukti pembayaran, atau uang yang benar-benar dikirim/disimpan ke server. Data contoh dan gambar ilustrasi bukan data nyata. Tidak semua proses otomatis/33 use case DPPL direalisasikan penuh. Batas bayar 24 jam ditampilkan, dan status kedaluwarsa diperiksa saat membuka halaman (bukan cron). Tagihan manual dapat dibuat admin. Tidak ada tagihan periodik otomatis dan SMTP yang sebenarnya.

## Tambahan UC31 dan UC32
- Tagihan otomatis dibuat mulai bulan setelah pembayaran sewa pertama, berdasarkan tanggal penghuni masuk dan harga kamar. Apabila tanggal masuk 29–31 tidak ada di bulan berikutnya, jatuh tempo pada hari terakhir bulan tersebut.
- Pengingat H-3, H-1, dan terlambat muncul sebagai notifikasi penghuni. Email hanya dicatat pada riwayat dummy.
- Pengingat dan tagihan tidak dibuat ganda. Tagihan lunas atau menunggu verifikasi tidak diberikan pengingat.
- Pada Admin > Tagihan, ubah tanggal simulasi, klik Jalankan simulasi. Coba akun Admin Demo dan Nina Demo dengan tanggal 17, 19, 21 Desember 2026, kemudian 1 Januari 2027. Kembali ke akun Nina untuk melihat notifikasi.
- Waktu simulasi tidak menjalankan cron sungguhan. Pekerjaan dicek saat halaman dibuka dan setiap menit selama browser terbuka. Data bulan mendatang yang dibuat saat simulasi tetap tersimpan ketika tanggal dikembalikan. Reset data simulasi untuk memulai ulang.
- Daftar gambar subbab 3.4 sudah diperiksa (23 mockup). Lihat Audit_DPPL.md untuk hasil perbandingan, termasuk keterbatasan.

## Jika menggunakan proyek versi Alur sebelumnya
Salin dppl-extra.js ke folder yang sama dengan app.js, kemudian tambahkan <script src="dppl-extra.js"></script> tepat setelah tag script app.js pada index.html. Jangan menghapus app.js. Tambahan ini berdiri sendiri dan menyertakan CSS; tidak wajib menyalin ulang style.css. Jika tombol Google sudah ditambahkan manual pada app.js, skrip tambahan tidak menggandakan tombol dengan href #google.

## Revisi langganan dan tampilan NAUNGI
- Basic Rp50.000 (maksimal 20 kamar), Pro Rp100.000 (maksimal 50 kamar), Business Rp200.000 (maksimal 100 kamar), masing-masing per 30 hari. Jumlah properti tidak dibatasi; semua kamar terdaftar dihitung, kosong maupun terisi.
- Pilih paket melalui Daftarkan Kos, tinjau rincian, daftar/masuk sebagai pemilik, verifikasi, konfirmasi pembayaran simulasi. Langganan Saya menampilkan masa aktif, kuota, properti, perpanjangan, perubahan paket, serta riwayat.
- Perpanjangan paket sama menambah 30 hari setelah masa aktif. Perubahan paket memulai 30 hari baru dengan biaya penuh, tanpa prorata; paket yang lebih kecil tidak dapat dipilih jika kuota tidak cukup.
- Langganan tidak aktif: tidak menerima pemesanan baru atau menambah properti/kamar; pengelolaan penghuni yang sudah ada tetap berjalan.
- Data sebelumnya di localStorage dipertahankan. Pemilik dengan properti lama dan tanpa langganan diberi data awal simulasi 30 hari; bukan transaksi pembayaran. Data lama melebihi 100 kamar tidak dapat menambah kamar sampai tersedia paket khusus.
- Admin bisa menghapus pengumuman milik propertinya setelah konfirmasi.
- Akses pengujian: buka index.html#demo langsung. Tidak tersedia dalam menu publik. Ini bukan kontrol keamanan. Jangan gunakan data pribadi asli. Sistem lokal tanpa backend, autentikasi dan transaksi nyata. Tampilan publik dibuat menyerupai produk, tetapi proyek tetap prototipe akademik.

## Penyempurnaan bahasa antarmuka
Nama akun uji bawaan diperbarui tanpa mengubah ID atau email login. Kata "dummy", "contoh", dan "demo" di label antarmuka normal diganti dengan istilah layanan; keterangan transaksi dan data uji tetap diperlihatkan pada tindakan terkait. Gunakan akun uji, bukan data asli. Pembayaran, unggahan, dan email tidak dikirim ke server.
Halaman #demo tetap dapat dibuka secara langsung. Setelah masuk sebagai pemilik, buka kembali #demo dan pilih Uji otomatisasi tagihan (alternatif: #admin/testing). Uji Google tersedia melalui #demo, bukan tombol autentikasi publik; tidak ada koneksi Google nyata. Pekerjaan otomatis tagihan normal tetap berjalan.

## Revisi persetujuan dan ketentuan
- Tautan Syarat dan Ketentuan dan Kebijakan Privasi tersedia di footer; isi kebijakan langganan/pemesanan juga dapat dibuka dalam dialog tanpa meninggalkan formulir.
- Checkbox wajib pada pendaftaran, pemesanan kamar, serta konfirmasi langganan. Tombol aktif hanya setelah dicentang; validasi langkah submit juga memeriksa persetujuan.
- Kotak pemberitahuan besar pada rincian langganan diganti dengan keterangan ringkas dekat tombol konfirmasi. Proses tidak menagih uang, dan tidak boleh memakai data pembayaran asli.
- Ketentuan ini merupakan rancangan prototipe akademik, bukan dokumen layanan komersial. Penegakan sanksi belum diimplementasikan.
