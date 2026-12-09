# BIF Project Showcase

Galeri karya Pembangunan Perangkat Lunak Bioinformatika (BIF1322), IPB University.

Alamat publik: https://bif-ipb.github.io/bif1322/showcase/

Website statis dengan intro, galeri delapan kelompok, preview slide PDF.js, video, dokumentasi proyek, dan Dean Appreciation. Gunakan server HTTP untuk pratinjau lokal.

## Memperbarui konten

- Data proyek: projects.js; anggota: teams.json.
- Video delapan kelompok disimpan di assets/video/ dan diputar langsung pada Project Premiere. Tautan Instagram di projects.js dicatat sebagai sumber publikasi.
- Dokumentasi: project-documents.js. Tautan dicocokkan dengan issue tiap kelompok pada 6 Desember 2026; source menyimpan rujukan GitHub.
- Slide menggunakan assets/deck-data/*.json (gzip-base64) agar ditampilkan dalam viewer tanpa memicu aplikasi pengunduh PDF. Materi delapan kelompok diperbarui dari pengumpulan M14 pada 9 Desember 2026.
- Status Dean Appreciation berada di index.html; saat publikasi, penilaian sedang berlangsung.
- Audio: Hanging Lanterns — Kalaido. Musik berhenti saat slide/video dibuka dan ketika tab tersembunyi. Browser dapat memerlukan interaksi sebelum memutar audio.

## Pustaka

Three.js untuk visualisasi DNA, PDF.js untuk slide, dan GitHub Primer Octicons untuk ikon antarmuka. Lisensi disertakan bersama aset masing-masing.

Versi eksperimen dan arsip planet disimpan secara lokal dan tidak diterbitkan.
