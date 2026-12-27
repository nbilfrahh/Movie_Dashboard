# Layar Lebar – Dashboard Film 1980–2016

**NIM:** 2311102071  
**Nama:** Trie Nabilla Farhah

## 1. Judul dan Tujuan Dashboard

**Layar Lebar** merupakan dashboard interaktif yang menyajikan informasi dan analisis data film dunia pada periode 1980–2016 berdasarkan TMDB 5000 Movie Dataset.

Dashboard ini bertujuan untuk memberikan gambaran mengenai karakteristik film berdasarkan genre, tren jumlah film setiap tahun, serta distribusi kualitas film berdasarkan rating. Selain itu, pengguna dapat melakukan eksplorasi data melalui filter genre dan pilihan metrik yang tersedia.

## 2. Sumber dan Deskripsi Dataset

Dataset yang digunakan dalam dashboard ini adalah **TMDB 5000 Movie Dataset** yang diperoleh melalui Kaggle.

- **Sumber dataset:** [TMDB 5000 Movie Dataset – Kaggle](https://www.kaggle.com/datasets/tmdb/tmdb-movie-metadata)
- **Nama file:** `tmdb_5000_movies.csv`
- **Jumlah data awal:** 4.803 film.
- **Periode analisis:** 1980–2016.

Dataset memuat berbagai informasi mengenai film, antara lain:
- Judul film.
- Genre film.
- Tanggal rilis.
- Rating film.
- Jumlah vote.
- Budget produksi.
- Pendapatan film (revenue).

### Pra-pemrosesan Data

Sebelum digunakan dalam dashboard, data melalui beberapa tahapan pra-pemrosesan, yaitu:

1. Memfilter film berdasarkan tahun rilis 1980–2016.
2. Memilih 10 genre dengan jumlah film terbanyak.
3. Memungkinkan satu film masuk ke lebih dari satu kategori genre.
4. Menghitung rating hanya untuk film yang memiliki minimal 10 vote.
5. Mengabaikan nilai budget dan revenue sebesar 0 dalam perhitungan rata-rata karena dianggap sebagai data kosong.

## 3. Penjelasan Visualisasi

Dashboard Layar Lebar menggunakan tiga jenis visualisasi utama dan beberapa komponen pendukung.

### A. Bar Chart (Perbandingan Antar Genre)

Bar chart digunakan untuk membandingkan nilai rata-rata antar genre berdasarkan tiga metrik yang dapat dipilih pengguna, yaitu:

- **Rating rata-rata:** Menampilkan rata-rata rating film pada setiap genre.
- **Pendapatan rata-rata:** Menampilkan rata-rata pendapatan film dalam juta USD.
- **Budget rata-rata:** Menampilkan rata-rata anggaran produksi film dalam juta USD.

Pengguna dapat memilih metrik melalui dropdown dan mengklik batang pada grafik untuk memfilter dashboard berdasarkan genre yang dipilih.

### B. Line Chart (Tren Jumlah Film per Tahun)

Line chart digunakan untuk menggambarkan perubahan jumlah film berdasarkan tahun rilis selama periode 1980–2016.

Visualisasi ini membantu pengguna mengamati perkembangan jumlah film dalam dataset dari tahun ke tahun.

### C. Pie Chart (Komposisi Kualitas Rating)

Pie chart digunakan untuk menunjukkan distribusi film berdasarkan kelompok rating.

Rating dibagi menjadi empat kategori:

- Di bawah 5.
- 5–5,9.
- 6–6,9.
- 7 ke atas.

Perhitungan distribusi rating hanya menggunakan film yang memiliki minimal 10 vote.

### D. Summary Cards (Ringkasan Statistik)

Dashboard menyediakan tiga kartu ringkasan untuk menampilkan informasi utama:

- **Jumlah Film:** Total film berdasarkan genre yang sedang dipilih.
- **Rating Rata-rata:** Nilai rata-rata rating film.
- **Total Pendapatan (USD):** Akumulasi pendapatan film dalam juta USD.

### E. Top 5 Movies (Lima Film Terlaris)

Bagian ini menampilkan lima film dengan pendapatan tertinggi berdasarkan genre yang sedang dipilih. Informasi yang ditampilkan meliputi judul film, tahun rilis, rating, dan pendapatan.

## 4. Fitur Interaktif

Dashboard dilengkapi dengan beberapa fitur interaktif:

- Filter genre untuk menampilkan data berdasarkan kategori film.
- Dropdown untuk memilih metrik pada bar chart.
- Interaksi klik pada bar chart untuk memilih genre.
- Pembaruan otomatis pada kartu statistik dan seluruh visualisasi ketika filter genre berubah.
- Tampilan responsif untuk penggunaan melalui desktop maupun smartphone.

## 5. Teknologi yang Digunakan

- **HTML** – Membuat struktur halaman dashboard.
- **CSS** – Mengatur tampilan dan tata letak dashboard.
- **JavaScript** – Mengolah data dan mengatur interaksi pengguna.
- **Chart.js 4.4.1** – Membuat visualisasi data dalam bentuk grafik.

## 6. Catatan

Dashboard ini merupakan proyek visualisasi data berdasarkan TMDB 5000 Movie Dataset. Hasil analisis dibatasi pada data dan periode yang tersedia dalam dataset, sehingga tidak merepresentasikan keseluruhan produksi film dunia.