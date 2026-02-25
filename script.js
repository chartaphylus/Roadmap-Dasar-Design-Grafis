document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("timeline-container");

    // Dataset lengkap dengan Deskripsi Premium & 3 Tujuan Pembelajaran
    const nodes = [
        {
            id: "1.1", group: "1", title: "Tampilan Login Siswa", icon: "fa-solid fa-user-lock",
            desc: "Pengenalan menyeluruh terhadap antarmuka Figma dengan praktik langsung merancang halaman autentikasi siswa yang bersih dan modern.",
            tujuan: ["Mengenali antarmuka dan alat bantu dasar Figma", "Memahami hierarki teks dan pengelompokan elemen", "Mendesain formulir login yang ergonomis"]
        },
        {
            id: "1.2", group: "1", title: "Mendesain Logo Edukasi", icon: "fa-solid fa-pen-nib",
            desc: "Eksplorasi teknik manipulasi vektor untuk menghasilkan aset grafis seperti logo dari nol menggunakan operasi boolean.",
            tujuan: ["Menguasai penggunaan Pen Tool secara presisi", "Menerapkan operasi Boolean (Union, Subtract)", "Menciptakan representasi visual suatu brand"]
        },
        {
            id: "1.3", group: "1", title: "Tombol & Textfield Utama", icon: "fa-solid fa-toggle-on",
            desc: "Membangun tulang punggung komponen interaktif. Mengatur state (Hover, Pressed) pada tombol serta batasan input.",
            tujuan: ["Membangun Master Component yang reusable", "Mengatur varian status komponen utama", "Menstandarisasi ukuran dan padding (Spacing)"]
        },
        {
            id: "1.4", group: "1", title: "Sistem Navigasi Layar", icon: "fa-solid fa-compass",
            desc: "Merancang kerangka perpindahan (routing) dasar menggunakan bar navigasi bawah untuk aplikasi mobile atau sidebar untuk desktop.",
            tujuan: ["Membuat susunan Bottom Navigation Bar", "Mempelajari penempatan icon secara presisi", "Mengaitkan indikator halaman aktif"]
        },
        {
            id: "1.5", group: "1", title: "Desain Galeri Gambar", icon: "fa-solid fa-images",
            desc: "Mengelola tata letak gambar berjumlah banyak agar rapi dengan komposisi grid, spacing, dan penggunaan clipping mask.",
            tujuan: ["Menerapkan metode Image Masking", "Mendesain Grid layaknya gallery modern", "Menganalisis proporsi letak gambar"]
        },
        {
            id: "1.6", group: "1", title: "Antarmuka Beranda Aplikasi", icon: "fa-solid fa-house",
            desc: "Menggabungkan komponen-komponen terpisah menjadi satu layar utama (Home) yang padat informasi, menarik, dan informatif.",
            tujuan: ["Menyusun tata letak konten di layar penuh", "Mengombinasikan komponen ke dalam layout", "Menerapkan keseimbangan visual (Visual Balance)"]
        },
        {
            id: "1.7", group: "1", title: "Pendaftaran Pengguna Baru", icon: "fa-solid fa-address-card",
            desc: "Merancang tata cara pengisian form pendaftaran yang panjang agar tidak membosankan dan meminimalkan tingkat kesalahan (error-state).",
            tujuan: ["Mendesain alur input step-by-step", "Memberikan umpan balik visual (error/sukses)", "Mengatur jarak antar kolom pengisian"]
        },
        {
            id: "1.8", group: "1", title: "Halaman Profil Siswa", icon: "fa-solid fa-user",
            desc: "Mendisplay ringkasan data personal siswa secara ringkas beserta elemen pelengkap seperti foto, statistik ringan, dan menu pengaturan.",
            tujuan: ["Mendesain tata letak data pribadi yang rapi", "Menonjolkan foto profil dan status", "Menggunakan hirarki ukuran font yang tepat"]
        },
        {
            id: "1.9", group: "1", title: "Auto Layout Dinamis", icon: "fa-solid fa-layer-group",
            desc: "Meninggalkan cara konvensional! Menggunakan fitur revolusioner Auto Layout agar tata letak menyesuaikan isi teks secara otomatis.",
            tujuan: ["Memahami konsep margin dan padding di Auto Layout", "Membuat elemen responsif terhadap panjang teks", "Mengelola Plugin Icons untuk kemudahan desain"]
        },
        {
            id: "1.10", group: "1", title: "Dashboard Statistik Edukasi", icon: "fa-solid fa-chart-pie",
            desc: "Visualisasi data analitik seperti persentase kelulusan, nilai rapor, atau grafik absen ke dalam komponen dashboard modern.",
            tujuan: ["Mendesain komponen Chart/Grafik statistik", "Menyajikan data kompleks secara sederhana", "Pengelompokan kartu informasi (Cards Layout)"]
        },
        {
            id: "1.11", group: "1", title: "Grouping & Layering", icon: "fa-solid fa-folder-tree",
            desc: "Manajemen file sangat krusial. Merapikan layer, memberikan penamaan yang sistematis, dan mengelompokkan grup demi efisiensi tim.",
            tujuan: ["Menerapkan konvensi penamaan layer standar", "Menyederhanakan grup berlapis menjadi rapi", "Mempermudah orang lain membaca file desain"]
        },
        {
            id: "1.12", group: "1", title: "Proyek Mini: UI Utuh", icon: "fa-solid fa-mobile-screen",
            desc: "Ujian pemahaman: Merangkai keseluruhan desain dari awal menjadi purwarupa layar siap-tampil yang memukau secara visual.",
            tujuan: ["Mampu merancang aplikasi UI utuh 100%", "Mempertahankan konsistensi desain tiap layar", "Memecahkan kendala tata letak skala besar"]
        },

        {
            id: "2.1", group: "2", title: "Frame & Artboard Lanjutan", icon: "fa-solid fa-crop-simple",
            desc: "Transisi ke spesifikasi teknis platform. Mengatur artboard khusus dengan constraints agar desain beradaptasi ke berbagai resolusi.",
            tujuan: ["Memilih perangkat uji coba responsif", "Menggunakan constraints untuk resizability", "Menerapkan grid kolom (Layout Grid)"]
        },
        {
            id: "2.2", group: "2", title: "Design System & Tokens", icon: "fa-solid fa-swatchbook",
            desc: "Bekerja cerdas bukan keras. Membangun fondasi warna, tipografi, dan shadow global yang terpusat dan dapat diedit masal (Design System).",
            tujuan: ["Membuat Color Palette Styles", "Membuat Typography Styles", "Mendokumentasikan System Desain"]
        },
        {
            id: "2.3", group: "2", title: "High-Fidelity Prototyping", icon: "fa-solid fa-wand-magic-sparkles",
            desc: "Memberikan simulasi nyawa sesungguhnya pada desain mati. Membuat efek slide, pop-up, dan transisi layar animasi (Smart Animate).",
            tujuan: ["Menghubungkan koneksi antar titik frame", "Menerapkan transisi Smart Animate", "Mensimulasikan aksi klik, scroll, dan drag"]
        },
        {
            id: "2.4", group: "2", title: "Kolaborasi Multi-User", icon: "fa-solid fa-users",
            desc: "Simulasi dunia industri sungguhan. Bekerja bersama orang lain, saling meninggalkan kometar, memberikan feedback langsung pada kanvas desain.",
            tujuan: ["Mempraktikkan cara kerja real-time editor", "Memberi dan membalas instruksi komentar", "Melakukan inspeksi Developer Handoff"]
        },
        {
            id: "2.5", group: "2", title: "Peta Alur Kerja (Userflow)", icon: "fa-solid fa-sitemap",
            desc: "Menerjemahkan ide abstrak ke dalam flowchart alur interaksi logis lewat dukungan plugin eksternal penyedia Userflow instan.",
            tujuan: ["Mengunduh dan memasang Plugin pendukung", "Memetakan perjalanan aksi (User Journey)", "Memudahkan tim melihat tujuan desain"]
        },
        {
            id: "2.6", group: "2", title: "Pengujian Praktis Desain", icon: "fa-solid fa-flask",
            desc: "Desain bukanlah desain yang baik jika penggunanya kesusahan. Waktunya menguji purwarupa prototipe kepada teman kelas secara langsung.",
            tujuan: ["Melaksanakan sesi User Testing ringan", "Mengamati kesulitan pengguna secara objektif", "Mencatat ulasan dan rintangan bernavigasi"]
        },
        {
            id: "2.7", group: "2", title: "Cek Standar Aksesibilitas", icon: "fa-solid fa-eye",
            desc: "Audit terakhir. Memastikan rasio kontras warna tombol terbaca oleh penderita mata minus dan tombolnya cukup besar untuk disentuh ujung jari.",
            tujuan: ["Mengecek skor Web Content Accessibility Guidelines (WCAG)", "Mensimulasikan kendala tuna netra warna", "Menyesuaikan Touch-Target mobile"]
        },
        {
            id: "2.8", group: "2", title: "Final Redesign (Proyek UX)", icon: "fa-solid fa-paintbrush",
            desc: "Puncak evaluasi: Mengambil desain aplikasi tua sekolah, mengkritisi kekurangannya, memoles layernya, merubah struktur warnanya hingga premium.",
            tujuan: ["Menemukan permasalahan UX eksisting", "Menawarkan iterasi desain yang lebih inovatif", "Menyajikan presentasi hasil Redesign (Showcase)"]
        }
    ];

    let html = "";
    nodes.forEach((node, index) => {
        let tujuanLis = node.tujuan.map(t => `<li><i class="fa-solid fa-check-circle" style="color:var(--figma-blue); margin-right:8px;"></i>${t}</li>`).join("");

        // Alternasi kiri-kanan untuk tampilan desktop
        const positionClass = (index % 2 === 0) ? "left" : "right";

        html += `
            <div class="node-row ${positionClass}" data-group="${node.group}" id="row-${index}">
                <div class="node-card">
                    <div class="node-header">
                        <div class="header-content">
                            <div class="node-icon"><i class="${node.icon}"></i></div>
                            <h4 class="node-title">${node.title}</h4>
                        </div>
                        <div class="node-badge">Bab ${node.id}</div>
                    </div>
                    <div class="node-body">
                        <p class="node-desc">${node.desc}</p>
                        <div class="tujuan-box">
                            <h5 class="tujuan-title"><i class="fa-solid fa-bullseye"></i> Tujuan Pembelajaran:</h5>
                            <ul class="tujuan-list">
                                ${tujuanLis}
                            </ul>
                        </div>
                    </div>
                    <!-- Node Connector Dot -->
                    <div class="connector-dot"></div>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;

    // --- LOGIKA MENGGAMBAR AKAR CABANG (SVG) RESPONSIVE ---
    function drawRoots() {
        const svg = document.getElementById("timeline-svg");
        const rows = document.querySelectorAll(".node-row");
        const wrapper = document.querySelector(".roadmap-wrapper");

        let svgHTML = `
            <defs>
                <linearGradient id="root-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#F24E1E"/>
                    <stop offset="25%" stop-color="#A259FF"/>
                    <stop offset="60%" stop-color="#1ABCFE"/>
                    <stop offset="100%" stop-color="#0ACF83"/>
                </linearGradient>
            </defs>
        `;

        const isMobile = window.innerWidth <= 900;

        // Pada Desktop Batang di Tengah (50%), Pada Mobile Batang di Kiri (40px)
        const trunkX = isMobile ? 40 : wrapper.offsetWidth / 2;
        let lastTrunkY = 0;

        rows.forEach((row, index) => {
            const isLeft = !isMobile && row.classList.contains("left");
            const card = row.querySelector(".node-card");

            // Kordinat pembungkus utama
            const wrapRect = wrapper.getBoundingClientRect();
            // Kordinat baris
            const rowRect = row.getBoundingClientRect();
            // Kordinat kartu
            const cardRect = card.getBoundingClientRect();

            // Titik Y pertengahan kartu
            const nodeY = (rowRect.top - wrapRect.top) + (cardRect.height / 2);

            // Titik X cabang masuk ke kartu
            let nodeX;
            if (isMobile) {
                // Di mobile, cabang masuk dari arah kiri kartu
                nodeX = (cardRect.left - wrapRect.left);
            } else {
                // Di desktop, arah kanan untuk node kiri, arah kiri untuk node kanan
                nodeX = isLeft ? (cardRect.right - wrapRect.left) : (cardRect.left - wrapRect.left);
            }

            // Memindahkan titik dot connector css ke posisi akurat
            const dot = row.querySelector(".connector-dot");
            if (isMobile) {
                dot.style.left = "-8px"; dot.style.right = "auto";
                dot.style.top = "50%"; dot.style.transform = "translateY(-50%)";
            } else {
                if (isLeft) { dot.style.right = "-8px"; dot.style.left = "auto"; }
                else { dot.style.left = "-8px"; dot.style.right = "auto"; }
                dot.style.top = "50%"; dot.style.transform = "translateY(-50%)";
            }

            // Garis akar: Titik mulai ada jarak sebelum kartu Y saat ini
            const controlY = Math.max(lastTrunkY, nodeY - 60);

            // Kurva menggambar sambungan dari batang ke kartu
            // M (Start Batang), C (Control P1 di batang, Control P2 membelok, End di ujung kartu)
            svgHTML += `
                <path class="root-path"
                      d="M ${trunkX},${controlY} C ${trunkX},${nodeY} ${(trunkX + nodeX) / 2},${nodeY} ${nodeX},${nodeY}" 
                      fill="none" stroke="url(#root-grad)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
            `;

            // Menggambar garis lurus batang utama (dari turun terakhir menuju titik cabang terbaru)
            if (controlY > lastTrunkY) {
                svgHTML += `<path class="trunk-path" d="M ${trunkX},${lastTrunkY} L ${trunkX},${controlY + 1}" fill="none" stroke="url(#root-grad)" stroke-width="8" stroke-linecap="round"/>`;
            }
            lastTrunkY = controlY;
        });

        // Memanjangkan batang penutup ke bawah tanah sedikit
        svgHTML += `<path class="trunk-path" d="M ${trunkX},${lastTrunkY} L ${trunkX},${lastTrunkY + 80}" fill="none" stroke="url(#root-grad)" stroke-width="8" stroke-linecap="round"/>`;

        svg.innerHTML = svgHTML;
    }

    // Panggil logika menggambar saat elemen HTML & Web Font selesai berdimensi
    setTimeout(drawRoots, 300);
    window.addEventListener("resize", () => {
        clearTimeout(window.resizeTimer);
        window.resizeTimer = setTimeout(drawRoots, 200);
    });

    // Efek transisi Fade In
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".node-row").forEach((row, i) => {
        row.style.transitionDelay = `${(i % 5) * 0.1}s`;
        observer.observe(row);
    });
});
