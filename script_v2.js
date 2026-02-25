document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("grid-container");

    // Dataset V2 Pendek - Fokus Pencapaian Karya Major (5 Mahakarya)
    const achievements = [
        {
            title: "Pustaka Identitas Visual & Merek",
            icon: "fa-solid fa-swatchbook",
            image: "Media/Anas10A.png",
            author: "Anas (10A)",
            desc: "Bermula dari rancangan logo hingga perumusan panduan palet warna dan tipografi sekolah yang seragam untuk aplikasi.",
            tujuan: [
                "Desain Logo produk original terselesaikan",
                "Katalog Aturan Warna & Font (Brand Guidelines)",
                "Pustaka Master Komponen UI (Tombol, Input, Kartu)"
            ],
            colorTheme: "var(--figma-red)",
            delay: "0.1s"
        },
        {
            title: "Rangkaian Antarmuka Pengguna (UI)",
            icon: "fa-solid fa-mobile-screen",
            image: "Media/Farand10B.png",
            author: "Farand (10B)",
            desc: "Produk layar statis yang siap mendemonstrasikan keluhan pengguna melalui tatap muka visual modern dan super halus.",
            tujuan: [
                "Layar Masuk (Login & Register) ramah pemula",
                "Dashboard Beranda (Home) padat informasi",
                "Tata Letak Galeri dan Riwayat Profil Siswa interaktif"
            ],
            colorTheme: "var(--figma-purple)",
            delay: "0.2s"
        },
        {
            title: "Simulasi Purwarupa Hidup (Live Prototype)",
            icon: "fa-solid fa-wand-magic-sparkles",
            image: "Media/Kevin10A.png",
            author: "Kevin (10A)",
            desc: "Mahakarya simulasi presentasi. Karya mati yang kini bisa ditekan, digeser, berpindah halaman layaknya HP sungguhan.",
            tujuan: [
                "Transisi Menu Pintar bergantian layar otomatis",
                "Simulasi Pop-up Alert dan Tombol Bersyarat",
                "Demo presentasi UX kepada Dewan Penguji Sekolah"
            ],
            colorTheme: "var(--figma-blue)",
            delay: "0.3s"
        },
        {
            title: "Uji Ergonomis & Aksesibilitas Publik",
            icon: "fa-solid fa-eye",
            image: "Media/Reza10B.png",
            author: "Reza (10B)",
            desc: "Laporan kesuksesan aplikasi yang diuji ke lapangan. Menjamin anak-anak pengguna kacamata dapat nyaman membaca aplikasi.",
            tujuan: [
                "Laporan rasio Keterbacaan Kontras Lulus WCAG",
                "Sertifikasi kelulusan Uji Coba Pengguna (User Testing)",
                "Catatan Feedback Validasi Resolusi Smartphone presisi"
            ],
            colorTheme: "var(--figma-green)",
            delay: "0.4s"
        },
        {
            title: "Dokumen Master Pengembang (Hand-off)",
            icon: "fa-solid fa-folder-tree",
            image: "Media/Abiyu10B.png",
            author: "Abiyu (10B)",
            desc: "Puncak serah terima industri. Proyek berisikan kumpulan susunan berkas grafis akurat skala piksel siap dibaca oleh arsitek Programmer!",
            tujuan: [
                "Arsip Skema Navigasi Perjalanan Pengguna Valid",
                "Spesifikasi Jarak Margin & Ukuran Font Akurat Ekstrak",
                "Serah Terima Produk Akhir (Pitch Deck Portofolio)"
            ],
            colorTheme: "#F59E0B",
            delay: "0.5s"
        }
    ];

    let html = "";
    achievements.forEach((achieve, index) => {
        let resultLis = achieve.tujuan.map(t => `<li><i class="fa-solid fa-check-circle" style="color:${achieve.colorTheme}"></i> ${t}</li>`).join("");

        // Alternasi gambar kiri-kanan
        let alignmentClass = (index % 2 === 0) ? '' : 'image-right';

        html += `
            <div class="achievement-card ${alignmentClass}" style="animation-delay: ${achieve.delay}">
                <div class="project-image-box">
                    ${achieve.image ? `<img src="${achieve.image}" alt="${achieve.title}" class="project-image">
                    <div class="project-author"><i class="fa-solid fa-user-pen"></i> Karya: ${achieve.author}</div>` :
                `<div style="opacity: 0.1; color: var(--text-secondary);"><i class="fa-solid fa-image fa-4x"></i><br>Tidak ada gambar</div>`}
                </div>
                <div class="achievement-content">
                    <div class="achievement-icon" style="color: ${achieve.colorTheme}; background: none; -webkit-text-fill-color: initial; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));">
                        <i class="${achieve.icon}"></i>
                    </div>
                    <h3 class="achievement-title">${achieve.title}</h3>
                    <p class="achievement-desc">${achieve.desc}</p>
                    
                    <ul class="result-list" style="border-left-color: ${achieve.colorTheme}">
                        ${resultLis}
                    </ul>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
});
