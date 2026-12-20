// Ubah isi file ini untuk memperbarui seluruh website.
export const profile = {
  name: "Yesinka Vlorena Mutiasari",
  initials: "YV",
  roles: ["Mahasiswa Informatika Tingkat Akhir", "Data Analytics & Data Science Enthusiast", "Front-end & Web Developer", "Mobile Developer"],
  campus: "Universitas Bhinneka Nusantara",
  intro:
    "Mahasiswa Informatika tingkat akhir yang berfokus pada data analytics dan data science. Saya membangun NutriMate, sistem rekomendasi makanan personal, pernah magang di bidang machine learning, dan terus memperdalam Python, SQL, serta pengembangan web.",
  linkedin: "https://www.linkedin.com/in/yesinka-vlorena-mutiasari-6252283a6/",
  github: "https://github.com/yesinkavlorena",
  email: "yesinka28@gmail.com",
  instagram: "yesxszv",
};

export const techGroups = [
  { group: "Data & Machine Learning", items: [["Python", "Py"], ["Pandas", "Pd"]] },
  { group: "Web & Back-end", items: [["JavaScript", "JS"], ["React", "Re"], ["PHP", "PHP"], ["Laravel", "La"]] },
  { group: "Database, Mobile & Tools", items: [["SQL", "SQL"], ["MySQL", "My"], ["Kotlin", "Kt"], ["Git", "Git"]] },
];

export const projects = [
  {
    title: "NutriMate Web",
    type: "Web",
    desc: "Tugas Akhir: sistem rekomendasi makanan personal dengan Hybrid Recommender System (Health-Based + Content-Based Filtering).",
    stack: ["Laravel 12", "PHP 8.2", "MySQL", "Bootstrap"],
    link: "https://github.com/yesinkavlorena/nutrimate-app",
  },
  {
    title: "NutriMate Android",
    type: "Mobile",
    desc: "Aplikasi Android pengenalan makanan lewat kamera, dengan estimasi gizi, Food Diary, dan pencarian tempat makan terdekat.",
    stack: ["Kotlin", "Jetpack Compose", "CameraX", "Gemini API"],
    link: "",
  },
  {
    title: "Aviation Anomaly Detection",
    type: "Data",
    desc: "Proyek magang: deteksi anomali komunikasi penerbangan dengan machine learning. Peran saya: preprocessing data.",
    stack: ["Python", "TensorFlow", "Pandas", "Scikit-learn"],
    link: "https://github.com/neimasilk/Aviation-Anomaly-Detection",
  },
  {
    title: "Space Station Tracker",
    type: "Web",
    desc: "Pelacak posisi Stasiun Luar Angkasa Internasional secara langsung di atas peta interaktif.",
    stack: ["React", "Vite", "REST API"],
    link: "",
  },
  {
    title: "Prediksi Risiko Diabetes",
    type: "Data",
    desc: "Tugas Data Mining: klasifikasi risiko diabetes rendah atau akut pada wanita dewasa suku Pima Indian (768 data) dengan KNN, seleksi fitur Random Forest, dan Min-Max Scaling. Akurasi data uji 80%.",
    stack: ["Python", "KNN", "Random Forest", "Cross-Validation"],
    link: "",
  },
];

// Urut dari atas ke bawah: paling lama sampai paling baru
export const timeline = [
  { when: "2022", title: "Mulai kuliah Informatika", where: "Universitas Bhinneka Nusantara", note: "Memulai studi di Program Studi Informatika." },
  { when: "2024", title: "Penerima Pendanaan P2MW", where: "Program Pembinaan Mahasiswa Wirausaha", note: "Menerima pendanaan program kewirausahaan mahasiswa." },
  { when: "Mar - Agu 2025", title: "Machine Learning Intern", where: "Universitas Bhinneka Nusantara", note: "Magang 6 bulan. Berperan pada preprocessing data dalam proyek deteksi anomali komunikasi penerbangan." },
  { when: "Sekarang", title: "Mengembangkan NutriMate", where: "Tugas akhir", note: "Membangun NutriMate dalam dua bentuk: aplikasi web untuk rekomendasi makanan dan aplikasi Android untuk pengenalan makanan lewat kamera." },
];

export const certs = [
  { title: "Sertifikat Kompetensi Keahlian Basis Data", year: 2026, type: "Sertifikasi" },
  { title: "AI Basics: Overview of AI", year: 2024, type: "Sertifikasi" },
];

// Isi workshop data yang pernah kamu ikuti, contoh: { title: "Nama Workshop", year: 2025, type: "Workshop" }
export const workshops = [];

export const featured = [
  {
    id: "nutrimate-web",
    tab: "NutriMate Web",
    title: "NutriMate Web",
    sub: "Personal Food Recommendation System | Tugas Akhir",
    desc: "Aplikasi web yang merekomendasikan makanan berdasarkan kebutuhan energi, makronutrien, dan preferensi pengguna.",
    steps: [
      ["Health-Based Filtering", "Menyaring makanan menurut waktu makan, target kalori dengan toleransi ±20%, dan kecocokan protein, lemak, serta karbohidrat."],
      ["Content-Based Filtering", "Menghitung kemiripan dengan 7 makanan favorit pengguna memakai Cosine Similarity."],
      ["Hybrid Score", "Menggabungkan kemiripan dan skor makronutrien, lalu menampilkan 5 rekomendasi teratas."],
    ],
    chips: ["Laravel 12", "PHP 8.2", "MySQL", "Bootstrap", "Dataset 236 makanan", "BMI, BMR & TDEE", "Riwayat rekomendasi"],
    link: "https://github.com/yesinkavlorena/nutrimate-app",
  },
  {
    id: "nutrimate-android",
    tab: "NutriMate Android",
    title: "NutriMate Android",
    sub: "Pengenalan Makanan & Informasi Gizi Berbasis Kamera | Tugas Akhir",
    desc: "Aplikasi Android untuk kesehatan dan nutrisi. Pengguna memotret makanan, lalu aplikasi mengenali jenisnya dan menampilkan estimasi kalori, protein, lemak, dan karbohidrat. Tersedia juga Food Diary, riwayat scan, profil kebutuhan kalori, dan pencarian tempat makan terdekat.",
    steps: [
      ["Scan makanan", "Foto diambil dengan CameraX, dikecilkan, lalu dikirim ke Sistem kemudian dikenali menggunakan API dari Google Gemini."],
      ["Estimasi gizi", "Hasilnya berupa nama makanan, porsi, kalori, makronutrien, dan tingkat keyakinan."],
      ["Catat & pantau", "Simpan ke Food Diary dan bandingkan dengan target kalori harian dari BMI, BMR (Harris-Benedict), dan TDEE."],
    ],
    chips: ["Kotlin", "Jetpack Compose", "CameraX", "Gemini API", "GPS & OpenStreetMap", "Food Diary", "BMI, BMR & TDEE"],
    link: "",
  },
  {
    id: "aviation",
    tab: "Aviation Anomaly Detection",
    title: "Aviation Anomaly Detection",
    sub: "Real-Time Anomaly Detection in Aviation Communications | Proyek magang",
    desc: "Proyek machine learning untuk mendeteksi anomali pada komunikasi penerbangan. Dikerjakan dalam tim empat orang, dan saya bertanggung jawab pada preprocessing data.",
    steps: [
      ["Preprocessing data (peran saya)", "Menyiapkan dan merapikan data mentah agar siap dipakai model."],
      ["Pengembangan model", "Model machine learning dikembangkan oleh rekan tim."],
      ["Evaluasi model", "Performa model diuji oleh rekan tim."],
    ],
    chips: ["Python", "TensorFlow", "Pandas", "Scikit-learn"],
    link: "https://github.com/neimasilk/Aviation-Anomaly-Detection",
  },
];

