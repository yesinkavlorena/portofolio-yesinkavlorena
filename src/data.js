// Ubah isi file ini untuk memperbarui seluruh website.
// Teks yang berbeda per bahasa ditulis sebagai { id: "...", en: "..." }.
export const profile = {
  name: "Yesinka Vlorena Mutiasari",
  initials: "YV",
  roles: {
    id: ["Data Analytics & Data Science Enthusiast", "Front-end & Web Developer", "Mobile Developer"],
    en: ["Data Analytics & Data Science Enthusiast", "Front-end & Web Developer", "Mobile Developer"],
  },
  campus: "Universitas Bhinneka Nusantara",
  intro: {
    id: "Mahasiswa Informatika tingkat akhir yang berfokus pada data analytics dan data science. Saya membangun NutriMate, yaitu sistem rekomendasi makanan personal, saya pernah magang di lab data science UBHINUS terutama di bidang machine learning, dan terus memperdalam Python, SQL, serta pengembangan web.",
    en: "Final-year Informatics student focused on data analytics and data science. Developed NutriMate, a personalized food recommendation system, and gained internship experience in machine learning at the UBHINUS Data Science Laboratory. Continuously improving skills in Python, SQL, and web development.",
  },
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
    desc: {
      id: "Tugas Akhir: sistem rekomendasi makanan personal dengan Hybrid Recommender System (Health-Based + Content-Based Filtering).",
      en: "Final project: a personalized food recommendation system using a Hybrid Recommender System (Health-Based + Content-Based Filtering).",
    },
    stack: ["Laravel 12", "PHP 8.2", "MySQL", "Bootstrap"],
    link: "https://github.com/yesinkavlorena/nutrimate-app",
  },
  {
    title: "NutriMate Android",
    type: "Mobile",
    desc: {
      id: "Aplikasi Android pengenalan makanan lewat kamera, dengan estimasi gizi, Food Diary, dan pencarian tempat makan terdekat.",
      en: "An Android app that recognizes food through the camera, with nutrition estimates, a Food Diary, and nearby restaurant search.",
    },
    stack: ["Kotlin", "Jetpack Compose", "CameraX", "Gemini API"],
    link: "",
  },
  {
    title: "Aviation Anomaly Detection",
    type: "Data",
    desc: {
      id: "Proyek magang: deteksi anomali komunikasi penerbangan dengan machine learning. Peran saya: preprocessing data.",
      en: "Internship project: anomaly detection in aviation communications using machine learning. My role: data preprocessing.",
    },
    stack: ["Python", "TensorFlow", "Pandas", "Scikit-learn"],
    link: "https://github.com/neimasilk/Aviation-Anomaly-Detection",
  },
  {
    title: "Space Station Tracker",
    type: "Web",
    desc: {
      id: "Pelacak posisi Stasiun Luar Angkasa Internasional secara langsung di atas peta interaktif.",
      en: "Tracks the live position of the International Space Station on an interactive map.",
    },
    stack: ["React", "Vite", "REST API"],
    link: "",
  },
  {
    title: { id: "Prediksi Risiko Diabetes", en: "Diabetes Risk Prediction" },
    type: "Data",
    desc: {
      id: "Tugas Data Mining: klasifikasi risiko diabetes rendah atau akut pada wanita dewasa suku Pima Indian (768 data) dengan KNN, seleksi fitur Random Forest, dan Min-Max Scaling. Akurasi data uji 80%.",
      en: "Data Mining coursework: classifying low or acute diabetes risk in adult Pima Indian women (768 records) using KNN, Random Forest feature selection, and Min-Max Scaling. 80% test accuracy.",
    },
    stack: ["Python", "KNN", "Random Forest", "Cross-Validation"],
    link: "",
  },
];

// Kartu "Sedang saya kerjakan" di hero
export const nowWorking = [
  { mono: "Kt", title: "NutriMate Android", tech: "Kotlin · Jetpack Compose", status: { id: "Dalam pengembangan", en: "In development" } },
  { mono: "La", title: "NutriMate Web", tech: "Laravel · MySQL", status: { id: "Tugas akhir", en: "Final project" } },
  { mono: "Py", title: { id: "Prediksi Risiko Diabetes", en: "Diabetes Risk Prediction" }, tech: "Python · KNN", status: { id: "Disempurnakan", en: "Being refined" } },
];

// Urut dari atas ke bawah: paling lama sampai paling baru
export const timeline = [
  {
    when: "2022",
    title: { id: "Mulai kuliah Informatika", en: "Started Informatics studies" },
    where: "Universitas Bhinneka Nusantara",
    note: { id: "Memulai studi di Program Studi Informatika.", en: "Began studying in the Informatics program." },
  },
  {
    when: "2024",
    title: { id: "Penerima Pendanaan P2MW", en: "P2MW Funding Recipient" },
    where: { id: "Program Pembinaan Mahasiswa Wirausaha", en: "Student Entrepreneurship Development Program (P2MW)" },
    note: { id: "Menerima pendanaan program kewirausahaan mahasiswa.", en: "Received funding from the student entrepreneurship program." },
  },
  {
    when: { id: "Mar - Agu 2025", en: "Mar - Aug 2025" },
    title: "Machine Learning Intern",
    where: "Universitas Bhinneka Nusantara",
    note: {
      id: "Magang 6 bulan. Berperan pada preprocessing data dalam proyek deteksi anomali komunikasi penerbangan.",
      en: "6-month internship. Handled data preprocessing in an aviation communications anomaly detection project.",
    },
  },
  {
    when: { id: "Sekarang", en: "Now" },
    title: { id: "Mengembangkan NutriMate", en: "Developing NutriMate" },
    where: { id: "Tugas akhir", en: "Final project" },
    note: {
      id: "Membangun NutriMate dalam dua bentuk: aplikasi web untuk rekomendasi makanan dan aplikasi Android untuk pengenalan makanan lewat kamera.",
      en: "Building NutriMate in two forms: a web app for food recommendations and an Android app for camera-based food recognition.",
    },
  },
];

export const certs = [
  { title: { id: "Sertifikat Kompetensi Keahlian Basis Data", en: "Database Skills Competency Certificate" }, year: 2026, type: { id: "Sertifikasi", en: "Certification" } },
  { title: "AI Basics: Overview of AI", year: 2024, type: { id: "Sertifikasi", en: "Certification" } },
];

// Isi workshop data yang pernah kamu ikuti, contoh: { title: "Nama Workshop", year: 2025, type: "Workshop" }
export const workshops = [];

export const featured = [
  {
    id: "nutrimate-web",
    tab: "NutriMate Web",
    title: "NutriMate Web",
    sub: {
      id: "Personal Food Recommendation System | Tugas Akhir",
      en: "Personal Food Recommendation System | Final Project",
    },
    desc: {
      id: "Aplikasi web yang merekomendasikan makanan berdasarkan kebutuhan energi, makronutrien, dan preferensi pengguna.",
      en: "A web app that recommends food based on energy needs, macronutrients, and user preferences.",
    },
    steps: [
      [
        "Health-Based Filtering",
        {
          id: "Menyaring makanan menurut waktu makan, target kalori dengan toleransi ±20%, dan kecocokan protein, lemak, serta karbohidrat.",
          en: "Filters foods by meal time, calorie target with a ±20% tolerance, and protein, fat, and carbohydrate fit.",
        },
      ],
      [
        "Content-Based Filtering",
        {
          id: "Menghitung kemiripan dengan 7 makanan favorit pengguna memakai Cosine Similarity.",
          en: "Computes similarity to the user's 7 favorite foods using Cosine Similarity.",
        },
      ],
      [
        "Hybrid Score",
        {
          id: "Menggabungkan kemiripan dan skor makronutrien, lalu menampilkan 5 rekomendasi teratas.",
          en: "Combines similarity and macronutrient score, then shows the top 5 recommendations.",
        },
      ],
    ],
    chips: [
      "Laravel 12", "PHP 8.2", "MySQL", "Bootstrap",
      { id: "Dataset 236 makanan", en: "236-food dataset" },
      "BMI, BMR & TDEE",
      { id: "Riwayat rekomendasi", en: "Recommendation history" },
    ],
    link: "https://github.com/yesinkavlorena/nutrimate-app",
  },
  {
    id: "nutrimate-android",
    tab: "NutriMate Android",
    title: "NutriMate Android",
    sub: {
      id: "Pengenalan Makanan & Informasi Gizi Berbasis Kamera | Tugas Akhir",
      en: "Camera-Based Food Recognition & Nutrition Information | Final Project",
    },
    desc: {
      id: "Aplikasi Android untuk kesehatan dan nutrisi. Pengguna memotret makanan, lalu aplikasi mengenali jenisnya dan menampilkan estimasi kalori, protein, lemak, dan karbohidrat. Tersedia juga Food Diary, riwayat scan, profil kebutuhan kalori, dan pencarian tempat makan terdekat.",
      en: "An Android app for health and nutrition. Users photograph a meal, and the app identifies it and shows estimated calories, protein, fat, and carbohydrates. It also includes a Food Diary, scan history, a calorie-needs profile, and nearby restaurant search.",
    },
    steps: [
      [
        { id: "Scan makanan", en: "Scan the food" },
        {
          id: "Foto diambil dengan CameraX, dikecilkan, lalu dikirim ke Sistem kemudian dikenali menggunakan API dari Google Gemini.",
          en: "The photo is captured with CameraX, resized, sent to the system, and then recognized using the Google Gemini API.",
        },
      ],
      [
        { id: "Estimasi gizi", en: "Nutrition estimate" },
        {
          id: "Hasilnya berupa nama makanan, porsi, kalori, makronutrien, dan tingkat keyakinan.",
          en: "The result includes the food name, portion, calories, macronutrients, and a confidence level.",
        },
      ],
      [
        { id: "Catat & pantau", en: "Log & track" },
        {
          id: "Simpan ke Food Diary dan bandingkan dengan target kalori harian dari BMI, BMR (Harris-Benedict), dan TDEE.",
          en: "Save to the Food Diary and compare against the daily calorie target from BMI, BMR (Harris-Benedict), and TDEE.",
        },
      ],
    ],
    chips: ["Kotlin", "Jetpack Compose", "CameraX", "Gemini API", "GPS & OpenStreetMap", "Food Diary", "BMI, BMR & TDEE"],
    link: "",
  },
  {
    id: "aviation",
    tab: "Aviation Anomaly Detection",
    title: "Aviation Anomaly Detection",
    sub: {
      id: "Real-Time Anomaly Detection in Aviation Communications | Proyek magang",
      en: "Real-Time Anomaly Detection in Aviation Communications | Internship Project",
    },
    desc: {
      id: "Proyek machine learning untuk mendeteksi anomali pada komunikasi penerbangan. Dikerjakan dalam tim empat orang, dan saya bertanggung jawab pada preprocessing data.",
      en: "A machine learning project that detects anomalies in aviation communications. Built by a team of four, with me responsible for data preprocessing.",
    },
    steps: [
      [
        { id: "Preprocessing data (peran saya)", en: "Data preprocessing (my role)" },
        { id: "Menyiapkan dan merapikan data mentah agar siap dipakai model.", en: "Preparing and cleaning raw data so it is ready for the model." },
      ],
      [
        { id: "Pengembangan model", en: "Model development" },
        { id: "Model machine learning dikembangkan oleh rekan tim.", en: "The machine learning model was developed by teammates." },
      ],
      [
        { id: "Evaluasi model", en: "Model evaluation" },
        { id: "Performa model diuji oleh rekan tim.", en: "Model performance was tested by teammates." },
      ],
    ],
    chips: ["Python", "TensorFlow", "Pandas", "Scikit-learn"],
    link: "https://github.com/neimasilk/Aviation-Anomaly-Detection",
  },
];