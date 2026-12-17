# Audit antarmuka Naungi — subbab 3.4
Sumber: DPPL KELOMPOK 3.docx, 30 November 2026, 23 mockup pada bagian Perancangan Antarmuka. Dibandingkan dengan kode prototipe, bukan hasil inspeksi browser. Rancangan visual dipertahankan hijau-krem, namun tata letak disederhanakan.

| Mockup | Halaman | Objek/fitur yang dicocokkan | Perbedaan atau catatan |
|---|---|---|---|
| 1 | Beranda | Cari lokasi/nama kos, harga, Cari Kos, Masuk, Daftar | Jalur pemilik kos dan akun demo ditambahkan agar terarah. |
| 2 | Daftar pencari kos | Pilihan peran, nama, email, nomor HP, kata sandi, konfirmasi | Google login disimulasikan pada halaman Masuk; masuk via Google tidak membuat akun nyata. |
| 3 | Daftar pemilik | Jenis akun pemilik, data akun, konfirmasi | Nama kos, kota, dan alamat dimasukkan setelah daftar melalui dashboard; alur onboarding sengaja dipisah. |
| 4 | Pencarian kos | Lokasi, harga, fasilitas, ketersediaan, terapkan, reset, sort harga, kartu kos | Fasilitas menggunakan satu pilihan (mockup checkbox beberapa fasilitas). |
| 5 | Detail kos | Daftar kamar, harga, status Tersedia/Ditahan/Terisi, Pesan, fasilitas dan peraturan | Detail ukuran kamar dan identitas pemilik belum ditampilkan seperti mockup. |
| 6 | Form pemesanan | Kos/kamar, tanggal masuk, durasi, nama, nomor HP, catatan, ajukan | Deposit pada mockup tidak ada pada atribut pemesanan di rancangan DB; tidak ditambahkan tanpa kepastian. |
| 7 | Status pemesanan | Nomor, kamar, tanggal, status, langkah, pembayaran awal | Status diproses lewat akun admin sungguhan dalam prototipe, tidak menggunakan dropdown status fiktif. |
| 8 | Pembayaran awal | Nominal, batas waktu, unggah dummy, kirim bukti | Tidak menampilkan rekening riil atau tombol salin rekening. Batas bayar ditampilkan sebagai tanggal/waktu, bukan countdown visual. |
| 9 | Ringkasan penghuni | Hunian aktif, tagihan, keluhan dan pengumuman | Tata letak kartu berbeda. |
| 10 | Tagihan penghuni | Daftar, nominal, jatuh tempo, status, bayar, ringkasan dan filter status | Denda serta detail listrik/air belum direalisasikan penuh. |
| 11 | Riwayat pembayaran | Daftar pembayaran tagihan dan status | Riwayat sewa pertama belum digabung di halaman riwayat pembayaran. |
| 12 | Keluhan penghuni | Daftar, kategori, deskripsi, status, kirim keluhan, foto dummy | Foto tidak disimpan. |
| 13 | Pengumuman | Daftar pengumuman dan notifikasi | Digabung dengan notifikasi aplikasi. |
| 14 | Riwayat hunian | Kos, kamar, status, ajukan berhenti sewa | Detail tanggal selesai belum tampil. |
| 15 | Dashboard admin | Pemasukan, pemesanan, kamar tersedia, keluhan, perlu tindakan | Grafik enam bulan dan metrik tunggakan terpisah belum ditampilkan. |
| 16 | Kos & Kamar | Tambah kos, tambah kamar, cari dan filter data, status kamar | Dua menu untuk memudahkan pengelolaan, bukan satu menu gabungan. |
| 17 | Pemesanan | Daftar, pencarian, filter, Setujui/Tolak | Batas waktu 24 jam berlaku setelah disetujui; penghitung mundur belum tampil. |
| 18 | Penghuni | Daftar, pencarian dan filter, proses keluar, unduh CSV | Statistik rinci seperti mockup belum lengkap. |
| 19 | Tagihan admin | Daftar, Buat Tagihan, pencarian/filter, jenis manual/otomatis, simulasi UC31/UC32 | Simulasi menggunakan tanggal pilihan. |
| 20 | Verifikasi pembayaran | Daftar pembayaran awal/tagihan, status, Terima/Tolak | Pratinjau bukti gambar, input nominal diterima dan alasan penolakan khusus belum lengkap. |
| 21 | Keluhan admin | Cari/filter, tanggapi, prioritas, status dan catatan, unduh CSV | Statistik rinci berbeda. |
| 22 | Pengumuman admin | Buat, judul, isi, tampil kepada penghuni kos terkait | Statistik dan filter spesifik pengumuman belum lengkap. |
| 23 | Laporan | Rekap tagihan/pemasukan, cari/filter, unduh CSV | Grafik dan penyaringan berdasarkan periode belum lengkap. |

## Catatan dokumen
- Gambar 36–39 awal diikuti banyak caption bertuliskan Gambar 39 dan judul pencarian kos yang sama untuk layar berbeda.
- Teks subbab menyatakan setiap layar dilengkapi tabel spesifikasi objek (Id_Objek, jenis, nama, keterangan), tetapi tidak ditemukan tabel objek tersendiri pada struktur Word di subbab tersebut. Susun tabel objek dari screenshot final agar identitas dan nama tombol sesuai.
- Jadikan screenshot website final sebagai rancangan antarmuka versi terbaru; jangan mengklaim tata letak persis sama dengan mockup lama.
- Semua data dan tindakan merupakan prototipe dummy, bukan aplikasi produksi. Audit ini tidak menyatakan 100% seluruh objek atau 33 use case telah selesai.
