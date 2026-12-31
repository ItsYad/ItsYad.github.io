import { ProjectCategoryId, ProjectItem, LocalizedText } from "@/types/portfolio";

export const projectCategories: {
  id: ProjectCategoryId;
  label: LocalizedText;
}[] = [
  {
    id: "all",
    label: { id: "Semua Proyek", en: "All Projects" },
  },
  {
    id: "backend-engineering",
    label: { id: "Rekayasa Backend", en: "Backend Engineering" },
  },
  {
    id: "web-development",
    label: { id: "Pengembangan Web", en: "Web Development" },
  },
  {
    id: "product-innovation",
    label: { id: "Produk & Inovasi", en: "Product & Innovation" },
  },
  {
    id: "research-documentation",
    label: { id: "Riset & Dokumentasi", en: "Research & Documentation" },
  },
  {
    id: "data-analysis",
    label: { id: "Analisis & Algoritma", en: "Data & Algorithms" },
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "event-ticketing-booking",
    number: "01",
    title: {
      id: "Event Ticketing & Booking System",
      en: "Event Ticketing & Booking System",
    },
    category: "backend-engineering",
    categoryLabel: {
      id: "Rekayasa Backend",
      en: "Backend Engineering",
    },
    projectType: {
      id: "Sistem Backend & Arsitektur",
      en: "Backend Architecture System",
    },
    context: {
      id: "Konstruksi Perangkat Lunak · GitHub",
      en: "Software Construction · GitHub",
    },
    technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Pytest"],
    concept: {
      id: "Sistem backend pemesanan tiket acara berarsitektur Clean Architecture, Domain-Driven Design (DDD), dan CQRS dengan pemisahan layer Domain, Application, Infrastructure, dan Presentation.",
      en: "An event ticketing and booking backend built with Clean Architecture, Domain-Driven Design (DDD), and CQRS across Domain, Application, Infrastructure, and Presentation layers.",
    },
    technicalHighlight: {
      id: "Arsitektur: 4 Aggregate Roots (Event, Booking, Ticket, Refund), Money Value Object, Domain Events, dan Alembic Migrations.",
      en: "Architecture: 4 Aggregate Roots (Event, Booking, Ticket, Refund), Money Value Object, Domain Events, and Alembic Migrations.",
    },
    role: {
      id: "Backend Developer (Proyek Mata Kuliah Konstruksi Perangkat Lunak)",
      en: "Backend Developer (Software Construction Coursework)",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Terhubung ke repository GitHub ItsYad/Event-Ticketing-Booking-System (Week 12–13 Clean Architecture).",
      en: "Connected to GitHub repository ItsYad/Event-Ticketing-Booking-System (Week 12–13 Clean Architecture).",
    },
    features: {
      id: [
        "Manajemen Event & Kategori Tiket: buat event, publikasi, pembatalan event, tambah/nonaktifkan kategori tiket, laporan penjualan, dan daftar peserta.",
        "Alur Booking & Pembayaran: pembuatan booking berstatus PendingPayment dengan batas waktu otomatis 15 menit, validasi nominal pembayaran (Money Value Object), dan kedaluwarsa otomatis.",
        "Manajemen Tiket & Check-In Gate: penerbitan kode tiket unik per transaksi lunas serta validasi check-in gate (anti duplikat check-in & cek status event/waktu).",
        "Alur Refund Terkontrol: pengajuan refund hanya untuk booking Paid yang belum check-in, persetujuan/penolakan admin, hingga status pencairan dana (PaidOut).",
      ],
      en: [
        "Event & Ticket Category Management: create, publish, and cancel events, manage ticket categories, sales reports, and participant lists.",
        "Booking & Payment Lifecycle: PendingPayment reservation with a 15-minute payment deadline, strict Money Value Object validation, and expiration handling.",
        "Ticket Issuance & Gate Check-In: unique ticket codes on payment and strict gate check-in validation (prevents duplicate check-ins or cancelled events).",
        "Controlled Refund Workflow: refund requests blocked if any ticket is already checked in, supporting approval, rejection, and payout tracking.",
      ],
    },
    architectureNotes: {
      id: "Dipisahkan menjadi 4 layer: `src/domain` (aggregates `Event`, `Booking`, `Ticket`, `Refund`, `Money`, `DomainEvent`), `src/application` (CQRS commands, queries, DTOs, handlers), `src/infrastructure` (PostgreSQL + In-Memory repositories, SQLAlchemy mappers, Alembic `0001_initial.py`), dan `src/presentation` (FastAPI routers & Pydantic schemas), dilengkapi test suite `tests/domain` dan `tests/application`.",
      en: "Organized into 4 clean layers: `src/domain` (`Event`, `Booking`, `Ticket`, `Refund` aggregates, `Money`, `DomainEvent`), `src/application` (CQRS commands, queries, DTOs, handlers), `src/infrastructure` (PostgreSQL & In-Memory repos, SQLAlchemy mappers, Alembic `0001_initial.py`), and `src/presentation` (FastAPI routers & schemas), backed by `tests/domain` and `tests/application`.",
    },
    endpointsOrModules: [
      "POST /api/v1/events",
      "GET /api/v1/events",
      "POST /api/v1/bookings",
      "POST /api/v1/tickets/check-in",
      "GET /api/v1/tickets/customer/{customer_id}",
      "POST /api/v1/refunds",
      "GET /health",
    ],
    githubRepoName: "Event-Ticketing-Booking-System",
    repoUrl: "https://github.com/ItsYad/Event-Ticketing-Booking-System",
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "Backend API (Jalankan lokal via FastAPI + PostgreSQL)",
      en: "Backend API (Local FastAPI + PostgreSQL)",
    },
    screenshotPlaceholder: "[ARCHITECTURE SPEC — Event Ticketing & Booking System]",
    featured: true,
  },
  {
    id: "capstone-3b",
    number: "02",
    title: {
      id: "MyIF Capstone Backend (capstone-3b)",
      en: "MyIF Capstone Backend (capstone-3b)",
    },
    category: "backend-engineering",
    categoryLabel: {
      id: "Rekayasa Backend",
      en: "Backend Engineering",
    },
    projectType: {
      id: "Kontrak OpenAPI & Layanan Go",
      en: "OpenAPI Contract & Go Backend",
    },
    context: {
      id: "MyIF Capstone Modul 3 · GitHub",
      en: "MyIF Capstone Module 3 · GitHub",
    },
    technologies: ["Go", "OpenAPI 3.0.3", "PostgreSQL 16", "Docker Compose", "JWT HS256", "bcrypt"],
    concept: {
      id: "Kontrak API (1.212 baris OpenAPI 3.0.3) dan layanan backend Go untuk Katalog Proyek Mitra & Penugasan Kelompok MyIF Capstone, lengkap dengan autentikasi JWT, rate limiting login, dan unit test.",
      en: "A 1,212-line OpenAPI 3.0.3 API specification and Go backend foundation for the MyIF Capstone Partner Project Catalog & Group Assignment module, featuring JWT HS256 auth, login rate limiting, and unit tests.",
    },
    technicalHighlight: {
      id: "Jalur Tantangan T7 (Kontrak API & Dokumentasi): JSON snake_case ID, paginasi datar, RFC 3339, dan Docker Compose multi-profil.",
      en: "Challenge Track T7 (API Contract & Docs): Indonesian snake_case JSON, flat pagination, RFC 3339 timestamps, and multi-profile Docker Compose.",
    },
    role: {
      id: "Kontributor Tim 3-B — MyIF Capstone",
      en: "Team 3-B Contributor — MyIF Capstone",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Proyek tim pada repository GitHub ItsYad/capstone-3b.",
      en: "Team project hosted on GitHub repository ItsYad/capstone-3b.",
    },
    features: {
      id: [
        "Autentikasi JWT HS256 (`AuthService`) dengan batas gagal login 5x per 15 menit, validasi minimal 32 karakter secret, dan hashing bcrypt.",
        "Impor CSV idempoten & parsial oleh koordinator untuk pengguna, mitra, kelompok, dan anggota.",
        "Alur Proyek Mitra (v1 & v2): daftar katalog, detail proyek, pengajuan, moderasi, penutupan, dan rekapitulasi.",
        "Penugasan Kelompok: penugasan satuan & massal, pindah/batal penugasan, pengumuman hasil, riwayat, dan ekspor.",
      ],
      en: [
        "JWT HS256 Authentication (`AuthService`) with 5-attempt/15-min login rate limiting, 32-char secret check, and bcrypt hashing.",
        "Coordinator CSV bulk import (idempotent & partial reporting) for users, partners, groups, and members.",
        "Partner Project lifecycle (v1 & v2): catalog listing, detail, submission, moderation, closing, and summary reports.",
        "Group Assignment management: single/bulk assignment, transfer, cancellation, announcement, audit history, and export.",
      ],
    },
    architectureNotes: {
      id: "Spesifikasi lengkap terdefinisi di `openapi.yaml` dan divalidasi lewat `spec_test.go`. Implementasi `internal/service/auth.go`, `internal/http/middleware/auth.go`, dan `cors_logger.go` teruji melalui `auth_test.go` dan `middleware_test.go`, serta mendukung orkestrasi kontainer PostgreSQL 16 + Prism mock server via `docker-compose.yml`.",
      en: "Full API contract defined in `openapi.yaml` and validated by `spec_test.go`. Core auth service (`internal/service/auth.go`) and HTTP middleware (`auth.go`, `cors_logger.go`) are unit-tested (`auth_test.go`, `middleware_test.go`) alongside PostgreSQL 16 and Prism mock server profiles in `docker-compose.yml`.",
    },
    endpointsOrModules: [
      "POST /api/v1/auth/login",
      "POST /api/v1/impor/{pengguna,mitra,kelompok,anggota}",
      "GET /api/v1/proyek & /api/v2/proyek",
      "POST /api/v1/proyek/{kode}/moderasi",
      "POST /api/v1/penugasan/massal",
      "GET /api/v1/penugasan/ekspor",
      "GET /healthz & /openapi.yaml",
    ],
    githubRepoName: "capstone-3b",
    repoUrl: "https://github.com/ItsYad/capstone-3b",
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "Docker Compose & OpenAPI Spec tersedia di repo",
      en: "Docker Compose & OpenAPI Spec available in repo",
    },
    screenshotPlaceholder: "[API CONTRACT — MyIF Capstone 3-B]",
  },
  {
    id: "ml-buildlab",
    number: "03",
    title: {
      id: "ML BuildLab",
      en: "ML BuildLab",
    },
    category: "web-development",
    categoryLabel: {
      id: "Pengembangan Web",
      en: "Web Development",
    },
    projectType: {
      id: "Aplikasi Web Full-Stack",
      en: "Full-Stack Web Application",
    },
    context: {
      id: "GitHub Repository · Screenshot UI Tersedia",
      en: "GitHub Repository · UI Screenshot Included",
    },
    technologies: ["Express.js", "MySQL", "JWT", "bcryptjs", "Multer", "HTML/CSS/JS"],
    concept: {
      id: "Aplikasi web full-stack simulator build hero dan item Mobile Legends dengan kalkulasi statistik real-time (Physical Attack, Magic Power, HP, Defense, Movement Speed, Total Gold), penyimpanan build pribadi, dan REST API Node.js.",
      en: "A full-stack Mobile Legends hero and item build simulator with real-time stat calculation (Physical Attack, Magic Power, HP, Defense, Movement Speed, Total Gold), personal build CRUD, and a Node.js REST API.",
    },
    technicalHighlight: {
      id: "Backend Express.js + MySQL2 dengan autentikasi JWT, upload gambar via Multer, serta 5 halaman SPA.",
      en: "Express.js + MySQL2 backend with JWT auth, Multer image uploads, and a 5-view SPA.",
    },
    role: {
      id: "Full-Stack Developer",
      en: "Full-Stack Developer",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Terhubung ke repository GitHub ItsYad/ml-BuildLab.",
      en: "Connected to GitHub repository ItsYad/ml-BuildLab.",
    },
    features: {
      id: [
        "Simulator Build 6-Slot Interaktif: pilih hero, pasang hingga 6 item, dan hitung otomatis total Physical Attack, Magic Power, HP, Defense, Movement Speed, serta harga.",
        "Autentikasi Modal Login & Register: menggunakan JWT (`jsonwebtoken`) dan hashing password `bcryptjs` dengan proteksi middleware `authenticateToken`.",
        "Manajemen Hero, Item & Build (`CRUD`): REST API terpisah untuk `/api/heroes`, `/api/items`, `/api/builds/my`, dan `/api/users`.",
        "Dukungan Upload Gambar: endpoint `Multer` untuk mengunggah aset gambar hero/item ke folder `/uploads`.",
      ],
      en: [
        "Interactive 6-Slot Build Simulator: select a hero, equip up to 6 items, and dynamically compute Physical Attack, Magic Power, HP, Defense, Speed, and Total Cost.",
        "JWT Auth Modal (Login & Register): backed by `jsonwebtoken`, `bcryptjs`, and protected `authenticateToken` middleware.",
        "Full CRUD REST API: modular Express routes for `/api/auth`, `/api/heroes`, `/api/items`, `/api/builds`, and `/api/users`.",
        "Asset Upload Pipeline: Multer file upload support served statically from `/uploads`.",
      ],
    },
    architectureNotes: {
      id: "Backend di `backend/server.js` menghubungkan 5 modul route (`auth.js`, `heroes.js`, `items.js`, `builds.js`, `users.js`) ke database MySQL (`mysql2`), sekaligus menyajikan file frontend SPA (`frontend/index.html`, `script.js`, `style.css`).",
      en: "Express entry point (`backend/server.js`) wires 5 modular route handlers (`auth.js`, `heroes.js`, `items.js`, `builds.js`, `users.js`) to MySQL (`mysql2`) while serving the vanilla JS SPA.",
    },
    endpointsOrModules: [
      "POST /api/auth/register & /login",
      "GET/POST/PUT/DELETE /api/heroes",
      "GET/POST/PUT/DELETE /api/items",
      "GET /api/builds/my & POST /api/builds",
      "GET /api/users",
    ],
    githubRepoName: "ml-BuildLab",
    repoUrl: "https://github.com/ItsYad/ml-BuildLab",
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "Jalankan lokal melalui Node.js + MySQL",
      en: "Local runtime via Node.js + MySQL",
    },
    screenshotPlaceholder: "[UI SCREENSHOT — ML BuildLab]",
    screenshots: [
      {
        src: "/images/projects/ml-buildlab.png",
        caption: {
          id: "Halaman utama ML BuildLab dengan navigasi Home, Heroes, Items, Builds, dan Simulator.",
          en: "ML BuildLab landing view with Home, Heroes, Items, Builds, and Simulator navigation.",
        },
      },
    ],
  },
  {
    id: "vibevault",
    number: "04",
    title: {
      id: "VibeVault",
      en: "VibeVault",
    },
    category: "backend-engineering",
    categoryLabel: {
      id: "Rekayasa Backend",
      en: "Backend Engineering",
    },
    projectType: {
      id: "Layanan Backend & Antarmuka Data",
      en: "Backend Service & Interface",
    },
    context: {
      id: "PBKK (Berpasangan) · GitHub",
      en: "PBKK (Pair Project) · GitHub",
    },
    technologies: ["FastAPI", "Streamlit", "SQLite", "JWT", "bcrypt"],
    concept: {
      id: "Platform eksplorasi dan koleksi hiburan pribadi (film & musik) yang memadukan REST API FastAPI dengan antarmuka multi-halaman Streamlit, lengkap dengan Kuis Selera untuk badge personal dan Personal Moodboard.",
      en: "A personal film & music discovery and collection platform pairing a FastAPI REST backend with a multi-page Streamlit UI, featuring a Taste Quiz badge system and customizable Personal Moodboard.",
    },
    technicalHighlight: {
      id: "Fitur: Discovery filter mood/tipe, Surprise Me! randomizer, Koleksi Saved/Pinned, dan Moodboard kustom.",
      en: "Features: Mood/type Discovery filter, Surprise Me! randomizer, Saved/Pinned collection, and custom Moodboard.",
    },
    role: {
      id: "Co-Developer (Proyek Berpasangan PBKK)",
      en: "Co-Developer (PBKK Pair Project)",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Proyek berpasangan PBKK pada repository GitHub ItsYad/VibeVault.",
      en: "Pair project for PBKK hosted on GitHub repository ItsYad/VibeVault.",
    },
    features: {
      id: [
        "Registrasi dengan Kuis Selera: pengguna memilih preferensi tipe (`film`/`musik`) dan mood (`Epic`, `Dark`, `Dreamy`, `Chill`, `Energetic`, `Melancholic`) untuk memperoleh badge profil otomatis.",
        "Discovery & Surprise Me!: penelusuran katalog berdasarkan tipe dan mood, plus tombol acak `/items/surprise`.",
        "Koleksi Pribadi (`Saved` & `Pinned`): simpan item atau pin ke Moodboard, serta hapus item dari koleksi.",
        "Personal Moodboard Kustom: color picker tema warna, quote/caption pribadi, toggle publik/privat, dan pratinjau kartu pinned items.",
      ],
      en: [
        "Taste Quiz Onboarding: users select media preference (`film`/`musik`) and favorite mood during registration to earn a personalized badge.",
        "Discovery & Surprise Me!: filter items by type and mood or trigger `/items/surprise` random recommendation.",
        "Personal Collection (`Saved` & `Pinned`): save items, pin favorites to the Moodboard, or remove entries.",
        "Custom Personal Moodboard: theme color picker, custom quote/caption, public/private toggle, and live HTML card preview.",
      ],
    },
    architectureNotes: {
      id: "Backend FastAPI (`backend/main.py`) mengelola inisialisasi SQLite (`database.py`), autentikasi JWT + bcrypt (`auth_helper.py`), serta 4 router (`auth`, `items`, `collection`, `moodboard`). Frontend (`frontend/app.py`) mengonsumsi API melalui session state token Bearer.",
      en: "FastAPI backend (`backend/main.py`) initializes SQLite (`database.py`), JWT + bcrypt auth (`auth_helper.py`), and 4 routers (`auth`, `items`, `collection`, `moodboard`), consumed by a 4-page Streamlit app (`frontend/app.py`).",
    },
    endpointsOrModules: [
      "POST /auth/register & /auth/login",
      "GET /items & GET /items/surprise",
      "GET/POST /collection/ & DELETE /collection/{id}",
      "GET/POST /moodboard/",
    ],
    githubRepoName: "VibeVault",
    repoUrl: "https://github.com/ItsYad/VibeVault",
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "FastAPI (localhost:8000) & Streamlit (localhost:8501)",
      en: "FastAPI (localhost:8000) & Streamlit (localhost:8501)",
    },
    screenshotPlaceholder: "[ARCHITECTURE SPEC — VibeVault]",
  },
  {
    id: "fp-tegraf",
    number: "05",
    title: {
      id: "Knight's Tour & LIS Visualizer (FP_Tegraf)",
      en: "Knight's Tour & LIS Visualizer (FP_Tegraf)",
    },
    category: "web-development",
    categoryLabel: {
      id: "Pengembangan Web",
      en: "Web Development",
    },
    projectType: {
      id: "Visualisasi Algoritma Web",
      en: "Web Algorithm Visualizer",
    },
    context: {
      id: "Teori Graf · GitHub · 2 Screenshot UI",
      en: "Graph Theory · GitHub · 2 UI Screenshots",
    },
    technologies: ["JavaScript", "HTML5", "CSS3", "SVG Tree", "Warnsdorff's Heuristic", "Dynamic Programming"],
    concept: {
      id: "Dua aplikasi web visualisasi algoritma graf & DP: Program 1 menyelesaikan Knight's Tour pada papan catur 8×8 secara animatif, dan Program 2 mencari Longest Increasing Subsequence (LIS) beserta Decision Tree SVG.",
      en: "Two interactive graph and DP visualizers: Program 1 animates the 8×8 Knight's Tour problem, and Program 2 computes Longest Increasing Subsequence (LIS) with an SVG Decision Tree.",
    },
    technicalHighlight: {
      id: "Algoritma: Warnsdorff's Heuristic + Backtracking (FP 1) dan Dynamic Programming + Decision Tree SVG (FP 2).",
      en: "Algorithms: Warnsdorff's Heuristic + Backtracking (FP 1) and Dynamic Programming + SVG Decision Tree (FP 2).",
    },
    role: {
      id: "Pengembang Proyek Akhir Teori Graf",
      en: "Graph Theory Final Project Developer",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Terhubung ke repository GitHub ItsYad/FP_Tegraf (`FP 1` & `FP 2`).",
      en: "Connected to GitHub repository ItsYad/FP_Tegraf (`FP 1` & `FP 2`).",
    },
    features: {
      id: [
        "Knight's Tour 8×8 (`FP 1`): mendukung mode Open Tour & Closed Tour, pemilihan posisi awal lewat input koordinat atau klik papan, slider kecepatan animasi (1–1000ms), dan penomoran langkah 1–64.",
        "LIS Solver (`FP 2`): input urutan bilangan fleksibel (koma/spasi) atau generator angka acak.",
        "Decision Tree SVG (`FP 2`): merender pohon keputusan secara dinamis pada `<svg id='treeSvg'>`, menampilkan seluruh kemungkinan LIS terpanjang dan langkah-langkah tabel DP.",
      ],
      en: [
        "8×8 Knight's Tour (`FP 1`): supports Open Tour and Closed Tour modes, click-to-set start square, animation speed slider (1–1000ms), and step numbering 1–64.",
        "LIS Solver (`FP 2`): accepts comma- or space-separated sequences plus random sequence generation.",
        "SVG Decision Tree (`FP 2`): dynamically renders the decision tree in `<svg id='treeSvg'>` alongside all optimal LIS sequences and DP step breakdowns.",
      ],
    },
    architectureNotes: {
      id: "Terbagi menjadi dua aplikasi web mandiri (`FP 1/` dan `FP 2/`) tanpa dependensi eksternal, memisahkan manipulasi DOM, logika heuristic Warnsdorff + backtracking, serta generator tree SVG.",
      en: "Structured as two zero-dependency web apps (`FP 1/` and `FP 2/`) separating DOM board/input handlers, Warnsdorff + backtracking solver, and SVG decision tree rendering.",
    },
    endpointsOrModules: [
      "FP 1/script.js — solveTour(), Warnsdorff's Heuristic",
      "FP 2/script.js — solveLIS(), SVG Decision Tree",
    ],
    githubRepoName: "FP_Tegraf",
    repoUrl: "https://github.com/ItsYad/FP_Tegraf",
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "Buka index.html pada folder FP 1 & FP 2",
      en: "Open index.html in FP 1 & FP 2 folders",
    },
    screenshotPlaceholder: "[UI SCREENSHOT — FP_Tegraf Visualizer]",
    screenshots: [
      {
        src: "/images/projects/fp-tegraf-knights-tour.png",
        caption: {
          id: "Program 1: Knight's Tour Problem 8×8 dengan pilihan Open/Closed Tour dan kontrol kecepatan.",
          en: "Program 1: 8×8 Knight's Tour Problem with Open/Closed Tour mode and speed slider.",
        },
      },
      {
        src: "/images/projects/fp-tegraf-lis.png",
        caption: {
          id: "Program 2: Longest Increasing Subsequence (LIS) dengan Decision Tree SVG.",
          en: "Program 2: Longest Increasing Subsequence (LIS) with SVG Decision Tree.",
        },
      },
    ],
  },
  {
    id: "pathfinding-visualizer",
    number: "06",
    title: {
      id: "Pathfinding Visualizer (BFS & Dijkstra)",
      en: "Pathfinding Visualizer (BFS & Dijkstra)",
    },
    category: "web-development",
    categoryLabel: {
      id: "Pengembangan Web",
      en: "Web Development",
    },
    projectType: {
      id: "Aplikasi Web Interaktif",
      en: "Interactive Web Application",
    },
    context: {
      id: "GitHub Repository · Screenshot UI Tersedia",
      en: "GitHub Repository · UI Screenshot Included",
    },
    technologies: ["JavaScript", "HTML5", "CSS3", "BFS", "Dijkstra's Algorithm"],
    concept: {
      id: "Aplikasi web interaktif untuk memvisualisasikan pencarian jalur terpendek menggunakan Breadth-First Search (BFS) dan Algoritma Dijkstra dengan fitur menggambar rintangan, memindahkan node awal/akhir, dan penghitung statistik real-time.",
      en: "An interactive web visualizer for shortest-path search using Breadth-First Search (BFS) and Dijkstra's Algorithm with wall drawing, movable start/end nodes, and live traversal statistics.",
    },
    role: {
      id: "Developer",
      en: "Developer",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Terhubung ke repository GitHub ItsYad/Pathfinding.",
      en: "Connected to GitHub repository ItsYad/Pathfinding.",
    },
    features: {
      id: [
        "Pilihan Algoritma Ganda: bandingkan traversal Breadth-First Search (BFS) dan Dijkstra's Algorithm di grid interaktif.",
        "3 Mode Interaksi Grid: Draw Walls (klik & drag dinding), Move Start Node, dan Move End Node.",
        "Kontrol & Edukasi Lengkap: Clear Path, Clear Walls, Reset All, modal 'How to Use', dan modal 'About Algorithms'.",
        "Statistik Real-Time: melacak jumlah Nodes Visited selama animasi pencarian jalur terpendek.",
      ],
      en: [
        "Dual Algorithm Modes: compare Breadth-First Search (BFS) and Dijkstra's Algorithm on an interactive grid.",
        "3 Grid Interaction Modes: Draw Walls (click & drag), Move Start Node, and Move End Node.",
        "Full Controls & Built-in Docs: Clear Path, Clear Walls, Reset All, plus 'How to Use' and 'About Algorithms' modals.",
        "Live Telemetry: tracks Nodes Visited and shortest path visualization.",
      ],
    },
    architectureNotes: {
      id: "Dibangun dengan HTML5, CSS3 grid styling (`styles.css`), dan Vanilla ES6 JavaScript (`script.js`) yang mengelola state grid, antrean BFS/Dijkstra, animasi visited cell, serta rekonstruksi jalur terpendek.",
      en: "Built with HTML5, CSS3 grid gradients/animations (`styles.css`), and Vanilla ES6 JavaScript (`script.js`) managing grid state, BFS/Dijkstra queues, step animations, and path backtracking.",
    },
    endpointsOrModules: [
      "index.html — Grid, Controls & Algorithm Modals",
      "script.js — BFS & Dijkstra Traversal Engine",
    ],
    githubRepoName: "Pathfinding",
    repoUrl: "https://github.com/ItsYad/Pathfinding",
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "Aplikasi statis (index.html)",
      en: "Static web app (index.html)",
    },
    screenshotPlaceholder: "[UI SCREENSHOT — Pathfinding Visualizer]",
    screenshots: [
      {
        src: "/images/projects/pathfinding-visualizer.png",
        caption: {
          id: "Tampilan interaktif Pathfinding Visualizer dengan kontrol algoritma BFS/Dijkstra, mode gambar dinding, dan grid.",
          en: "Interactive Pathfinding Visualizer with BFS/Dijkstra selector, wall drawing mode, and live grid.",
        },
      },
    ],
  },
  {
    id: "lapola-id",
    number: "07",
    title: {
      id: "Lapola.id — Jasa Cetak Foto Polaroid",
      en: "Lapola.id — Polaroid Print Service Web",
    },
    category: "web-development",
    categoryLabel: {
      id: "Pengembangan Web",
      en: "Web Development",
    },
    projectType: {
      id: "Website Usaha & Katalog",
      en: "Business Landing & Storefront",
    },
    context: {
      id: "Usaha Digital · GitHub Pages Live · 2 Screenshot UI",
      en: "Digital Venture · GitHub Pages Live · 2 UI Screenshots",
    },
    technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    concept: {
      id: "Website landing dan pemesanan untuk usaha jasa cetak foto Polaroid Lapola (dirintis sejak 2019), dilengkapi pratinjau unggah foto, pilihan filter visual, kalkulator harga otomatis, dan pemesanan langsung via WhatsApp.",
      en: "Landing and ordering web application for the Lapola Polaroid photo printing business (founded 2019), featuring photo upload preview, visual filters, automatic pricing calculator, and direct WhatsApp ordering.",
    },
    role: {
      id: "Founder & Web Developer",
      en: "Founder & Web Developer",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Terhubung ke repository ItsYad/lapola.id dan live di GitHub Pages.",
      en: "Connected to ItsYad/lapola.id and live on GitHub Pages.",
    },
    features: {
      id: [
        "Halaman Landing (`index.html`): identitas brand Lapola, logo resmi, dan tombol CTA menuju alur pemesanan.",
        "Pratinjau & Filter Foto (`homepage.html`): pengguna mengunggah foto lokal (`#foto-input`) dan mencoba filter None, Monochrome, Sepia, atau Auto sebelum cetak.",
        "Kalkulator Harga Otomatis: menghitung total harga pesanan (Rp15.000/unit) secara instan sesuai input jumlah.",
        "Integrasi Pemesanan WhatsApp: tombol langsung menuju WhatsApp resmi untuk konfirmasi pesanan.",
      ],
      en: [
        "Landing Page (`index.html`): Lapola brand identity, logo presentation, and direct order CTA.",
        "Live Photo Preview & Filter (`homepage.html`): upload a photo (`#foto-input`) and preview None, Monochrome, Sepia, or Auto filters.",
        "Instant Price Calculator: dynamically computes total price (Rp15,000/unit) based on order quantity.",
        "WhatsApp Order Flow: direct WhatsApp link integration for instant customer order submission.",
      ],
    },
    architectureNotes: {
      id: "Situs statis dua halaman (`index.html` + `landing.css` untuk landing dan `homepage.html` + `style.css` + `script.js` untuk halaman pemesanan dengan loading screen animasi) yang di-host di GitHub Pages.",
      en: "Two-page static web storefront (`index.html` + `landing.css` for landing, `homepage.html` + `style.css` + `script.js` for interactive preview/pricing with loading transition) hosted on GitHub Pages.",
    },
    endpointsOrModules: [
      "index.html — Landing & Brand Intro",
      "homepage.html — Photo Preview, Filter & Price Calculator",
    ],
    githubRepoName: "lapola.id",
    repoUrl: "https://github.com/ItsYad/lapola.id",
    demoUrl: "https://itsyad.github.io/lapola.id/",
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "[LIVE DEMO PLACEHOLDER]",
      en: "[LIVE DEMO PLACEHOLDER]",
    },
    screenshotPlaceholder: "[LIVE WEB — Lapola.id]",
    screenshots: [
      {
        src: "/images/projects/lapola-id-landing.png",
        caption: {
          id: "Halaman Landing Lapola.id yang aktif di GitHub Pages.",
          en: "Live Lapola.id landing page hosted on GitHub Pages.",
        },
      },
      {
        src: "/images/projects/lapola-id.png",
        caption: {
          id: "Halaman Pemesanan (`homepage.html`) dengan unggah foto, filter visual, kalkulator harga, dan CTA WhatsApp.",
          en: "Order page (`homepage.html`) with photo upload, visual filter selector, price calculator, and WhatsApp CTA.",
        },
      },
    ],
  },
  {
    id: "keuangan-bulanan",
    number: "08",
    title: {
      id: "Pengelola Keuangan Bulanan",
      en: "Monthly Finance Manager",
    },
    category: "web-development",
    categoryLabel: {
      id: "Pengembangan Web",
      en: "Web Development",
    },
    projectType: {
      id: "Aplikasi Web Produktivitas",
      en: "Productivity Web App",
    },
    context: {
      id: "GitHub Pages Live · Screenshot UI Tersedia",
      en: "GitHub Pages Live · UI Screenshot Included",
    },
    technologies: ["JavaScript", "HTML5", "CSS3", "jsPDF", "CSV Export", "GitHub Pages"],
    concept: {
      id: "Aplikasi web untuk mencatat pemasukan dan pengeluaran bulanan, mengatur batas budget dengan peringatan saldo menipis, mengelola pengingat tagihan, serta mengekspor laporan ke CSV/Excel dan PDF.",
      en: "A web app for tracking monthly income and expenses, setting budget thresholds with low-balance alerts, managing bill reminders, and exporting reports to CSV/Excel and PDF.",
    },
    role: {
      id: "Solo Developer",
      en: "Solo Developer",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Terhubung ke repository ItsYad/Keuangan dan aktif di GitHub Pages.",
      en: "Connected to ItsYad/Keuangan and live on GitHub Pages.",
    },
    features: {
      id: [
        "CRUD Transaksi Lengkap: tambah, edit, dan hapus transaksi pemasukan/pengeluaran dengan pembaruan saldo otomatis dan reset bulanan.",
        "Kontrol Batas Budget: fitur Atur Budget yang memicu peringatan otomatis saat saldo turun di bawah 20% batas budget.",
        "Ekspor Laporan Ganda: unduh rekap transaksi ke file CSV (`keuangan.csv`) maupun dokumen PDF via `jsPDF` (`keuangan.pdf`).",
        "Pengingat Tagihan Interaktif: daftar reminder tagihan rutin (kos, listrik, internet) yang dapat ditandai selesai.",
      ],
      en: [
        "Full Transaction CRUD: add, edit, and delete income/expense entries with automatic balance recalculation and monthly reset check.",
        "Budget Threshold Alerts: set a budget limit and receive alerts when remaining balance drops below 20%.",
        "Dual Report Export: export ledger data to CSV/Excel (`keuangan.csv`) and formatted PDF via `jsPDF` (`keuangan.pdf`).",
        "Bill Reminder Checklist: built-in recurring bill reminders with one-click paid completion.",
      ],
    },
    architectureNotes: {
      id: "Menggunakan HTML5, CSS3 (`styles.css`), dan JavaScript klien (`script.js`) dengan state array transaksi, kalkulasi agregat reduce, Blob API untuk ekspor CSV, serta `jsPDF` untuk generasi PDF langsung di browser.",
      en: "Client-side HTML5, CSS3 (`styles.css`), and JavaScript (`script.js`) managing transaction state, reduce-based income/expense summaries, Blob CSV downloads, and `jsPDF` PDF generation.",
    },
    endpointsOrModules: [
      "addTransaction(), editTransaction(), deleteTransaction()",
      "setBudget() & updateBalance()",
      "exportToExcel() & exportToPDF()",
      "loadReminders() & markPaid()",
    ],
    githubRepoName: "Keuangan",
    repoUrl: "https://github.com/ItsYad/Keuangan",
    demoUrl: "https://itsyad.github.io/Keuangan/",
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "[LIVE DEMO PLACEHOLDER]",
      en: "[LIVE DEMO PLACEHOLDER]",
    },
    screenshotPlaceholder: "[LIVE WEB — Pengelola Keuangan Bulanan]",
    screenshots: [
      {
        src: "/images/projects/keuangan-bulanan.png",
        caption: {
          id: "Tampilan langsung Pengelola Keuangan Bulanan di GitHub Pages (Transaksi, Ringkasan Saldo, Ekspor CSV/PDF, Reminder).",
          en: "Live Monthly Finance Manager on GitHub Pages (Ledger, Balance Summary, CSV/PDF Export, Reminders).",
        },
      },
    ],
  },
  {
    id: "typing-invaders",
    number: "09",
    title: {
      id: "Typing Invaders (FP_PBO_TypingInvaders)",
      en: "Typing Invaders (FP_PBO_TypingInvaders)",
    },
    category: "product-innovation",
    categoryLabel: {
      id: "Produk & Inovasi",
      en: "Product & Innovation",
    },
    projectType: {
      id: "Gim Edukasi Desktop (C# WinForms)",
      en: "Desktop Educational Game (C# WinForms)",
    },
    context: {
      id: "Pemrograman Berorientasi Objek · GitHub",
      en: "Object-Oriented Programming · GitHub",
    },
    technologies: ["C#", ".NET WinForms", "OOP Inheritance", "SoundPlayer", "File I/O"],
    concept: {
      id: "Gim arcade mengetik berbasis C# Windows Forms bertema kosakata OOP (`encapsulation`, `polymorphism`, `inheritance`, dll.) di mana pemain mengetik kata pada alien biasa maupun Boss Alien sebelum melewati pertahanan.",
      en: "A C# Windows Forms typing-shooter game themed around OOP terminology (`encapsulation`, `polymorphism`, `inheritance`, etc.) where players type words to defeat normal and boss aliens.",
    },
    technicalHighlight: {
      id: "Struktur OOP: Pewarisan `Alien` → `NormalAlien` & `BossAlien`, `MainForm` 100ms game loop, dan `LeaderboardForm` persisten.",
      en: "OOP Design: `Alien` base class → `NormalAlien` & `BossAlien` subclasses, 100ms `MainForm` loop, and persistent `LeaderboardForm`.",
    },
    role: {
      id: "Pengembang Proyek Akhir PBO",
      en: "OOP Final Project Developer",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Terhubung ke repository GitHub ItsYad/FP_PBO_TypingInvaders.",
      en: "Connected to GitHub repository ItsYad/FP_PBO_TypingInvaders.",
    },
    features: {
      id: [
        "Bank Kata Edukatif OOP: 30 istilah pemrograman berorientasi objek yang muncul dinamis pada entitas musuh.",
        "Hierarki Musuh Polimorfik: `NormalAlien` dan `BossAlien` mewarisi kelas `Alien` dengan nilai poin berbeda.",
        "Audio & Rendering Double-Buffered: musik latar looping, efek suara tembakan (`SoundPlayer`), dan canvas 1000×600.",
        "Leaderboard Top-5 Persisten: menyimpan dan menampilkan 5 skor tertinggi ke `leaderboard.txt` melalui `LeaderboardForm`.",
      ],
      en: [
        "OOP Terminology Word Bank: 30 object-oriented concepts dynamically spawned on incoming enemies.",
        "Polymorphic Enemy Hierarchy: `NormalAlien` and `BossAlien` inheriting from `Alien` with distinct point rewards.",
        "Audio & Double-Buffered Canvas: looping BGM, hit sound effects (`SoundPlayer`), and 1000×600 WinForms rendering.",
        "Persistent Top-5 Leaderboard: saves and displays top 5 scores via `leaderboard.txt` and `LeaderboardForm`.",
      ],
    },
    architectureNotes: {
      id: "Aplikasi desktop .NET WinForms (`TypingInvaders.sln`) yang memisahkan entitas domain (`Alien.cs`, `NormalAlien.cs`, `BossAlien.cs`), UI leaderboard (`Leaderboard.cs`), dan game loop utama (`MainForm.cs` + `Program.cs`).",
      en: ".NET WinForms desktop solution (`TypingInvaders.sln`) separating enemy domain classes (`Alien.cs`, `NormalAlien.cs`, `BossAlien.cs`), `Leaderboard.cs`, and the main timer/input loop in `MainForm.cs`.",
    },
    endpointsOrModules: [
      "Alien.cs → NormalAlien.cs & BossAlien.cs",
      "MainForm.cs — GameLoop (100ms), InputBox_KeyDown",
      "Leaderboard.cs — Top 5 Score Persistence",
    ],
    githubRepoName: "FP_PBO_TypingInvaders",
    repoUrl: "https://github.com/ItsYad/FP_PBO_TypingInvaders",
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "Desktop App (Visual Studio / .NET Solution)",
      en: "Desktop App (Visual Studio / .NET Solution)",
    },
    screenshotPlaceholder: "[CODE ARCHITECTURE — Typing Invaders C#]",
  },
  {
    id: "fp-komnum",
    number: "10",
    title: {
      id: "Modified Newton-Raphson Solver (FP_Komnum)",
      en: "Modified Newton-Raphson Solver (FP_Komnum)",
    },
    category: "data-analysis",
    categoryLabel: {
      id: "Analisis & Algoritma",
      en: "Data & Algorithms",
    },
    projectType: {
      id: "Komputasi Numerik Python",
      en: "Python Numerical Computation",
    },
    context: {
      id: "Komputasi Numerik (Kelompok R03) · GitHub",
      en: "Numerical Computation (Group R03) · GitHub",
    },
    technologies: ["Python", "Numerical Methods", "Modified Newton-Raphson"],
    concept: {
      id: "Implementasi Python untuk mencari akar persamaan nonlinear `f(x) = x³ + 6x² - 19x - 84` menggunakan metode Newton-Raphson Modifikasi (memanfaatkan turunan pertama dan kedua) beserta pelacakan galat sejati (Et) dan hampiran (Ea).",
      en: "Python solver computing roots of `f(x) = x³ + 6x² - 19x - 84` via the Modified Newton-Raphson method (using first and second derivatives) with true error (Et) and approximate error (Ea) tracking.",
    },
    role: {
      id: "Anggota Kelompok R03 (NRP 5053241042)",
      en: "Group R03 Member (NRP 5053241042)",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Proyek kelompok mata kuliah Komputasi Numerik pada repository GitHub ItsYad/FP_Komnum.",
      en: "Group coursework project for Numerical Computation on GitHub ItsYad/FP_Komnum.",
    },
    features: {
      id: [
        "Definisi Analitik Fungsi & Turunan: `fungsi(x)`, `turunan_pertama(x)`, dan `turunan_kedua(x)` untuk `x³ + 6x² - 19x - 84`.",
        "Iterasi Newton-Raphson Modifikasi: mempercepat konvergensi dan menjaga stabilitas pada titik awal `x₀ = 1` menuju akar sejati `x = 4`.",
        "Tabel Evaluasi Galat: mencetak nilai `x_baru`, Error Sejati (`Et`), dan Error Relatif Hampiran (`Ea`) setiap iterasi.",
      ],
      en: [
        "Analytic Function & Derivatives: `fungsi(x)`, `turunan_pertama(x)`, and `turunan_kedua(x)` for `x³ + 6x² - 19x - 84`.",
        "Modified Newton-Raphson Iteration: faster and more stable convergence from `x₀ = 1` toward true root `x = 4`.",
        "Error Telemetry Table: logs `x_baru`, True Error (`Et`), and Approximate Relative Error (`Ea`) per iteration.",
      ],
    },
    architectureNotes: {
      id: "Skrip Python terstruktur (`R03_ProgramKomnum_20.py`) yang mengimplementasikan rumus `xₙ₊₁ = xₙ - [f(xₙ)·f′(xₙ)] / [(f′(xₙ))² - f(xₙ)·f″(xₙ)]` secara modular.",
      en: "Modular Python CLI script (`R03_ProgramKomnum_20.py`) implementing `xₙ₊₁ = xₙ - [f(xₙ)·f′(xₙ)] / [(f′(xₙ))² - f(xₙ)·f″(xₙ)]`.",
    },
    endpointsOrModules: [
      "R03_ProgramKomnum_20.py — metode_newton_raphson_modifikasi()",
    ],
    githubRepoName: "FP_Komnum",
    repoUrl: "https://github.com/ItsYad/FP_Komnum",
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "Skrip CLI Python (`R03_ProgramKomnum_20.py`)",
      en: "Python CLI Script (`R03_ProgramKomnum_20.py`)",
    },
    screenshotPlaceholder: "[ALGORITHM SPEC — Modified Newton-Raphson]",
  },
  {
    id: "mygamelist",
    number: "11",
    title: {
      id: "MyGameList",
      en: "MyGameList",
    },
    category: "web-development",
    categoryLabel: {
      id: "Pengembangan Web",
      en: "Web Development",
    },
    projectType: {
      id: "Aplikasi Web Full-Stack",
      en: "Full-Stack Web Application",
    },
    technologies: ["Express.js", "PostgreSQL", "React", "JWT"],
    concept: {
      id: "Aplikasi web untuk mengelola dan mengeksplorasi koleksi gim pribadi.",
      en: "A web application for managing and exploring personal game collections.",
    },
    technicalHighlight: {
      id: "Fitur Teknis: Autentikasi dual-token berbasis JWT.",
      en: "Technical Feature: JWT dual-token authentication.",
    },
    role: {
      id: "Kontributor Proyek Kelompok",
      en: "Group Project Contributor",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Proyek kelompok (repository belum dipublikasikan di profil GitHub pribadi).",
      en: "Group project (repository not yet published on personal GitHub profile).",
    },
    repoPlaceholder: {
      id: "Repository tim / belum dipublikasikan",
      en: "Team repository / not yet public",
    },
    demoPlaceholder: {
      id: "[LIVE DEMO PLACEHOLDER]",
      en: "[LIVE DEMO PLACEHOLDER]",
    },
    screenshotPlaceholder: "[PROJECT SCREENSHOT PLACEHOLDER — MyGameList]",
  },
  {
    id: "edusmart",
    number: "12",
    title: {
      id: "EduSmart",
      en: "EduSmart",
    },
    category: "web-development",
    categoryLabel: {
      id: "Pengembangan Web",
      en: "Web Development",
    },
    projectType: {
      id: "Platform Edukasi Web",
      en: "Educational Web Platform",
    },
    technologies: ["React", "Tailwind CSS", "TanStack Query", "Redux"],
    concept: {
      id: "Platform edukasi dengan manajemen state frontend modern dan arsitektur autentikasi.",
      en: "An educational platform with modern frontend state management and authentication architecture.",
    },
    technicalHighlight: {
      id: "Fitur Teknis: Rotasi refresh token JWT.",
      en: "Technical Feature: JWT refresh token rotation.",
    },
    role: {
      id: "Pengembang Frontend (Tugas Pengembangan Frontend)",
      en: "Frontend Developer (Frontend Development Coursework)",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Proyek Pengembangan Frontend (tautan repository publik menunggu konfirmasi).",
      en: "Frontend Development project (public repository link pending confirmation).",
    },
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "[LIVE DEMO PLACEHOLDER]",
      en: "[LIVE DEMO PLACEHOLDER]",
    },
    screenshotPlaceholder: "[PROJECT SCREENSHOT PLACEHOLDER — EduSmart]",
  },
  {
    id: "katalog-film",
    number: "13",
    title: {
      id: "Katalog Film",
      en: "Katalog Film",
    },
    category: "web-development",
    categoryLabel: {
      id: "Pengembangan Web",
      en: "Web Development",
    },
    projectType: {
      id: "Aplikasi Web Django",
      en: "Django Web Application",
    },
    technologies: ["Django", "Python"],
    concept: {
      id: "Aplikasi web untuk menelusuri dan mengelola daftar film favorit.",
      en: "A web application for browsing and managing favorite movie collections.",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Cakupan kontribusi dan tautan repository menunggu konfirmasi.",
      en: "Contribution scope and repository link pending confirmation.",
    },
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "[LIVE DEMO PLACEHOLDER]",
      en: "[LIVE DEMO PLACEHOLDER]",
    },
    screenshotPlaceholder: "[PROJECT SCREENSHOT PLACEHOLDER — Katalog Film]",
  },
  {
    id: "seavera",
    number: "14",
    title: {
      id: "SEAVERA",
      en: "SEAVERA",
    },
    category: "product-innovation",
    categoryLabel: {
      id: "Produk & Inovasi",
      en: "Product & Innovation",
    },
    projectType: {
      id: "Proposal Inovasi Produk",
      en: "Product Innovation Proposal",
    },
    context: {
      id: "Tim KABLEKODING · EI Innovative Series 2026 (FIA UB)",
      en: "Team KABLEKODING · EI Innovative Series 2026 (FIA UB)",
    },
    technologies: ["Product Concept", "Traceability", "Agri-Tech", "Business Plan"],
    concept: {
      id: "Proposal solusi pengeringan dan ketertelusuran (traceability) rumput laut berbasis teknologi pintar untuk mendukung petani rumput laut di Kepulauan Riau pada ajang Business Plan Competition EI Innovative Series 2026.",
      en: "A smart technology proposal for seaweed drying and traceability solutions supporting seaweed farmers in the Riau Islands, entered in the EI Innovative Series 2026 Business Plan Competition.",
    },
    role: {
      id: "Anggota Tim KABLEKODING — BPC EI Innovative Series 2026",
      en: "Team KABLEKODING Member — BPC EI Innovative Series 2026",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Disertai sertifikat partisipasi resmi BPC EI Innovative Series 2026 (No. 024/Esertif/Ei Lab/FIA/2026).",
      en: "Supported by official BPC EI Innovative Series 2026 participation certificate (No. 024/Esertif/Ei Lab/FIA/2026).",
    },
    repoPlaceholder: {
      id: "[PROPOSAL DOCUMENT PLACEHOLDER]",
      en: "[PROPOSAL DOCUMENT PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "[DECK / PROTOTYPE PLACEHOLDER]",
      en: "[DECK / PROTOTYPE PLACEHOLDER]",
    },
    screenshotPlaceholder: "[EVIDENCE — BPC EI Innovative Series 2026]",
    screenshots: [
      {
        src: "/images/achievements/bpc-ei-innovative-ub-2026.png",
        caption: {
          id: "Sertifikat Partisipasi Business Plan Competition EI Innovative Series 2026 (Universitas Brawijaya).",
          en: "Certificate of Participation — Business Plan Competition EI Innovative Series 2026 (Universitas Brawijaya).",
        },
      },
    ],
    featured: true,
  },
  {
    id: "analisis-akaunting",
    number: "15",
    title: {
      id: "Analisis Akaunting",
      en: "Analisis Akaunting",
    },
    category: "research-documentation",
    categoryLabel: {
      id: "Riset & Dokumentasi",
      en: "Research & Documentation",
    },
    projectType: {
      id: "Analisis Perangkat Lunak",
      en: "Software Analysis",
    },
    context: {
      id: "Evolusi Perangkat Lunak",
      en: "Software Evolution",
    },
    technologies: ["Laravel", "Vue.js", "Tailwind CSS"],
    concept: {
      id: "Analisis perangkat lunak open-source Akaunting yang berfokus pada pemetaan skala fitur, komponen, struktur basis data, dan change impact analysis.",
      en: "Open-source software analysis of Akaunting focusing on feature scale, components, database structure, and change impact analysis.",
    },
    role: {
      id: "Anggota Tim Analisis (Evolusi Perangkat Lunak)",
      en: "Analysis Team Member (Software Evolution)",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Analisis berkelompok pada mata kuliah Evolusi Perangkat Lunak.",
      en: "Group analysis for the Software Evolution course.",
    },
    repoPlaceholder: {
      id: "[DOCUMENTATION LINK PLACEHOLDER]",
      en: "[DOCUMENTATION LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "[DOCUMENTATION PREVIEW PLACEHOLDER]",
      en: "[DOCUMENTATION PREVIEW PLACEHOLDER]",
    },
    screenshotPlaceholder: "[PROJECT SCREENSHOT PLACEHOLDER — Analisis Akaunting]",
  },
  {
    id: "gudangtetangga",
    number: "16",
    title: {
      id: "GudangTetangga",
      en: "GudangTetangga",
    },
    category: "research-documentation",
    categoryLabel: {
      id: "Riset & Dokumentasi",
      en: "Research & Documentation",
    },
    projectType: {
      id: "Dokumentasi Rekayasa Perangkat Lunak",
      en: "Software Engineering Documentation",
    },
    context: {
      id: "Dokumen SKPL & DPPL",
      en: "SRS & SDD Documentation",
    },
    technologies: ["SKPL", "DPPL", "System Design"],
    concept: {
      id: "Konsep aplikasi web lelang barang antik yang didukung oleh penyusunan dokumen spesifikasi kebutuhan (SKPL) dan perancangan perangkat lunak (DPPL).",
      en: "An antique auction web application concept supported by formal Software Requirements Specification (SKPL) and Design (DPPL) documentation.",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Dokumen SKPL & DPPL Rekayasa Perangkat Lunak.",
      en: "Software Engineering SKPL & DPPL documentation project.",
    },
    repoPlaceholder: {
      id: "[DOCUMENTATION LINK PLACEHOLDER]",
      en: "[DOCUMENTATION LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "[PROTOTYPE PLACEHOLDER]",
      en: "[PROTOTYPE PLACEHOLDER]",
    },
    screenshotPlaceholder: "[PROJECT SCREENSHOT PLACEHOLDER — GudangTetangga]",
  },
  {
    id: "steam-review-tfidf",
    number: "17",
    title: {
      id: "Steam Review TF-IDF Analysis",
      en: "Steam Review TF-IDF Analysis",
    },
    category: "data-analysis",
    categoryLabel: {
      id: "Analisis & Algoritma",
      en: "Data & Algorithms",
    },
    projectType: {
      id: "Analisis Teks & NLP",
      en: "Text Analysis & NLP",
    },
    technologies: ["Python", "TF-IDF", "NLP", "Jupyter Notebook"],
    concept: {
      id: "Ekstraksi kata kunci dan analisis teks terhadap dataset ulasan pengguna Steam menggunakan metode pembobotan kata TF-IDF, yang juga ditulis sebagai artikel Medium.",
      en: "Keyword extraction and text analysis on a Steam user review dataset using TF-IDF weighting, also documented as a Medium article.",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Tautan notebook dan artikel Medium menunggu konfirmasi.",
      en: "Notebook and Medium article links pending confirmation.",
    },
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "[NOTEBOOK / REPORT PLACEHOLDER]",
      en: "[NOTEBOOK / REPORT PLACEHOLDER]",
    },
    screenshotPlaceholder: "[PROJECT VISUAL PLACEHOLDER — Steam Review TF-IDF Analysis]",
  },
  {
    id: "smart-mirror",
    number: "18",
    title: {
      id: "Smart Mirror",
      en: "Smart Mirror",
    },
    category: "product-innovation",
    categoryLabel: {
      id: "Produk & Inovasi",
      en: "Product & Innovation",
    },
    projectType: {
      id: "Eksplorasi Interaksi Manusia & Komputer",
      en: "Human-Computer Interaction Concept",
    },
    context: {
      id: "Interaksi Manusia & Komputer (IMK / HCI)",
      en: "Human-Computer Interaction (HCI)",
    },
    technologies: ["HCI", "Interaction Design", "Prototyping"],
    concept: {
      id: "Perancangan konsep cermin pintar yang mengeksplorasi pengalaman interaksi pengguna secara intuitif beserta laporan dan materi presentasi.",
      en: "A smart mirror concept exploring intuitive user interaction experiences, complete with presentation and report deliverables.",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Cakupan kontribusi (individu/tim) menunggu konfirmasi sebelum publikasi final.",
      en: "Individual or team ownership details pending final confirmation.",
    },
    repoPlaceholder: {
      id: "[REPOSITORY / BRIEF PLACEHOLDER]",
      en: "[REPOSITORY / BRIEF PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "[INTERACTIVE PROTOTYPE PLACEHOLDER]",
      en: "[INTERACTIVE PROTOTYPE PLACEHOLDER]",
    },
    screenshotPlaceholder: "[PROJECT VISUAL PLACEHOLDER — Smart Mirror]",
  },
  {
    id: "booking-lapangan-api",
    number: "19",
    title: {
      id: "Booking Lapangan API",
      en: "Booking Lapangan API",
    },
    category: "backend-engineering",
    categoryLabel: {
      id: "Rekayasa Backend",
      en: "Backend Engineering",
    },
    projectType: {
      id: "REST API & Database Backend",
      en: "REST API & Database Backend",
    },
    context: {
      id: "Backend Engineering · GitHub",
      en: "Backend Engineering · GitHub",
    },
    technologies: ["Go", "net/http", "PostgreSQL 16", "pgx/v5", "Docker Compose", "REST API"],
    concept: {
      id: "API backend berbasis Go (net/http) dan PostgreSQL untuk melihat daftar lapangan olahraga dan melakukan pemesanan slot waktu dengan pencegahan bentrok jadwal (double-booking).",
      en: "A Go (net/http) and PostgreSQL backend API for listing sports courts and booking time slots with strict double-booking conflict prevention.",
    },
    technicalHighlight: {
      id: "Arsitektur berlapis (handler, service, repository), constraint unik PostgreSQL uq_lapangan_slot (409 Conflict), dan skrip uji otomatis.",
      en: "Layered architecture (handler, service, repository), PostgreSQL unique constraint uq_lapangan_slot (409 Conflict), and automated test script.",
    },
    role: {
      id: "Backend Developer (Individu)",
      en: "Backend Developer (Individual)",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Terhubung ke repository GitHub ItsYad/remidi-BE-5053241042-Booking-Lapangan.",
      en: "Connected to GitHub repository ItsYad/remidi-BE-5053241042-Booking-Lapangan.",
    },
    features: {
      id: [
        "Daftar Lapangan (GET /courts): menampilkan daftar lapangan tersedia beserta data awal (Futsal A, Badminton 1, Basket Outdoor).",
        "Pemesanan Slot (POST /bookings): validasi input (court_id, tanggal YYYY-MM-DD, jam_mulai 0–23, nama_pemesan) dengan respons 201 Created, 404 Not Found, dan 409 Conflict jika slot sudah terpesan.",
        "Detail Pemesanan (GET /bookings/{id}): mengambil detail reservasi berdasarkan ID.",
        "Containerized PostgreSQL & Uji Otomatis: dilengkapi docker-compose.yml, db/init.sql, serta skrip PowerShell uji untuk verifikasi end-to-end.",
      ],
      en: [
        "Court Listing (GET /courts): lists available sports courts seeded via db/init.sql (Futsal A, Badminton 1, Basket Outdoor).",
        "Slot Booking (POST /bookings): validates input (court_id, YYYY-MM-DD date, hour 0–23, customer name) returning 201 Created, 404 Not Found, or 409 Conflict on duplicate slots.",
        "Booking Detail (GET /bookings/{id}): retrieves reservation details by ID.",
        "Containerized PostgreSQL & Automated Testing: includes docker-compose.yml, db/init.sql, and PowerShell test script uji for end-to-end verification.",
      ],
    },
    architectureNotes: {
      id: "Terstruktur dalam `cmd/api/main.go` (entrypoint & dependency wiring), `internal/handler/booking.go` (HTTP routing & JSON responses), `internal/service/booking.go` (validasi & aturan bisnis), `internal/repository/booking.go` (query `pgx/v5`), serta `db/init.sql` (tabel `courts` & `bookings` dengan constraint `uq_lapangan_slot`).",
      en: "Structured into `cmd/api/main.go` (entrypoint & dependency wiring), `internal/handler/booking.go` (HTTP routing & JSON responses), `internal/service/booking.go` (validation & business logic), `internal/repository/booking.go` (`pgx/v5` queries), and `db/init.sql` (`courts` & `bookings` tables with `uq_lapangan_slot` unique constraint).",
    },
    endpointsOrModules: [
      "GET /courts",
      "POST /bookings",
      "GET /bookings/{id}",
      "db/init.sql (courts, bookings)",
    ],
    githubRepoName: "remidi-BE-5053241042-Booking-Lapangan",
    repoUrl: "https://github.com/ItsYad/remidi-BE-5053241042-Booking-Lapangan",
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "Backend API (Jalankan lokal via Go + Docker PostgreSQL di port 8080)",
      en: "Backend API (Local Go + Docker PostgreSQL on port 8080)",
    },
    screenshotPlaceholder: "[ARCHITECTURE SPEC — Booking Lapangan API (Go & PostgreSQL)]",
    featured: true,
  },
  {
    id: "ets-backend-go",
    number: "20",
    title: {
      id: "Go Backend Engineering & Task Manager API (ETSBackend)",
      en: "Go Backend Engineering & Task Manager API (ETSBackend)",
    },
    category: "backend-engineering",
    categoryLabel: {
      id: "Rekayasa Backend",
      en: "Backend Engineering",
    },
    projectType: {
      id: "Layanan Go & Pengujian Otomatis",
      en: "Go Services & Automated Testing",
    },
    context: {
      id: "Pengembangan Backend Dasar · GitHub",
      en: "Basic Backend Development · GitHub",
    },
    technologies: ["Go", "net/http", "REST API", "go test", "Modular Architecture"],
    concept: {
      id: "Kumpulan modul rekayasa backend berbahasa Go dari mata kuliah Pengembangan Backend Dasar, mencakup implementasi REST API Task Manager, sistem peminjaman sumber daya (template-ets), serta unit test terotomasi pada setiap modul.",
      en: "A collection of Go backend engineering modules from Basic Backend Development coursework, including a Task Manager REST API, a resource lending system (template-ets), and automated `go test` suites per module.",
    },
    technicalHighlight: {
      id: "6 modul progresif (pertemuan-01 s.d. pertemuan-06) + modul ETS (peminjaman.go, sumberdaya.go, models.go) dengan verifikasi `go test`.",
      en: "6 progressive modules (pertemuan-01 through pertemuan-06) + ETS module (peminjaman.go, sumberdaya.go, models.go) verified via `go test`.",
    },
    role: {
      id: "Backend Developer (Individu)",
      en: "Backend Developer (Individual)",
    },
    rolePlaceholder: {
      id: "[ROLE PLACEHOLDER — Peran spesifik menunggu konfirmasi]",
      en: "[ROLE PLACEHOLDER — Specific role pending confirmation]",
    },
    ownershipNote: {
      id: "Terhubung ke repository GitHub ItsYad/ETSBackend5053241042.",
      en: "Connected to GitHub repository ItsYad/ETSBackend5053241042.",
    },
    features: {
      id: [
        "Task Manager REST API (pertemuan-06): pemisahan `api.go`, `store.go`, `main.go`, dan `main_test.go` untuk manajemen task berbasis HTTP.",
        "Modul Evaluasi Tengah Semester (template-ets): pengelolaan domain peminjaman dan sumber daya (`peminjaman.go`, `sumberdaya.go`, `models.go`, `helper.go`).",
        "Automated Unit Testing: setiap modul dilengkapi `main_test.go` untuk memvalidasi logika dan endpoint secara otomatis.",
      ],
      en: [
        "Task Manager REST API (pertemuan-06): separated `api.go`, `store.go`, `main.go`, and `main_test.go` for HTTP-based task management.",
        "Midterm Evaluation Module (template-ets): domain logic for resource lending (`peminjaman.go`, `sumberdaya.go`, `models.go`, `helper.go`).",
        "Automated Unit Testing: each module includes `main_test.go` for automated logic and endpoint verification.",
      ],
    },
    architectureNotes: {
      id: "Menggunakan standar library Go (`net/http`, `testing`) dengan pemisahan handler HTTP, store in-memory, dan model domain.",
      en: "Built with Go standard library (`net/http`, `testing`) separating HTTP handlers, in-memory storage, and domain models.",
    },
    endpointsOrModules: [
      "pertemuan-06/api.go",
      "pertemuan-06/store.go",
      "template-ets/peminjaman.go",
      "template-ets/sumberdaya.go",
    ],
    githubRepoName: "ETSBackend5053241042",
    repoUrl: "https://github.com/ItsYad/ETSBackend5053241042",
    repoPlaceholder: {
      id: "[REPOSITORY LINK PLACEHOLDER]",
      en: "[REPOSITORY LINK PLACEHOLDER]",
    },
    demoPlaceholder: {
      id: "Backend Go Modules (Jalankan lokal via `go test ./...` / `go run`)",
      en: "Backend Go Modules (Run locally via `go test ./...` / `go run`)",
    },
    screenshotPlaceholder: "[ARCHITECTURE SPEC — ETSBackend5053241042 (Go)]",
  },
];
