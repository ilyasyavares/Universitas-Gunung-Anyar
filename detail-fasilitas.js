/* Data dan perender halaman detail fasilitas. Parameter URL: ?f=<slug>. */
const FACILITY_ORDER = [
  'perpustakaan',
  'laboratorium',
  'student-commons',
  'pusat-olahraga',
  'taman-kampus',
  'klinik',
  'masjid',
  'auditorium',
  'kantin',
  'asrama',
  'innovation-hub',
  'studio-musik'
];

const FACILITIES = {
  'perpustakaan': {
    no: '01',
    name: 'Perpustakaan dan ruang baca',
    label: 'AKADEMIK',
    tagline: 'Ruang tenang<br>untuk ide besar.',
    image: 'images/fasilitas-perpustakaan.jpg',
    alt: 'Ruang baca perpustakaan dua lantai dengan meja belajar dan komputer',
    credit: 'https://www.pexels.com/photo/the-interior-of-a-library-6549346/',
    desc: [
      'Perpustakaan UGA adalah rumah bagi koleksi cetak dan digital yang mendukung perkuliahan di semua fakultas. Mahasiswa dapat membaca di area baca yang tenang, mengakses katalog dan jurnal daring, atau belajar bersama di ruang diskusi yang tersedia.',
      'Suasana dua lantai dengan meja belajar perorangan dan komputer akses katalog membuat perpustakaan nyaman dipakai untuk belajar sendiri maupun mengerjakan tugas kelompok. Koleksi digital dapat diakses kapan saja, sedangkan koleksi cetak dipinjam dengan menunjukkan KTM.'
    ],
    features: [
      'Koleksi buku dan jurnal cetak serta akses koleksi digital 24/7.',
      'Ruang diskusi kelompok yang dapat dipesan untuk belajar bersama.',
      'Area baca tenang dengan meja perorangan dan komputer katalog.',
      'Sudut baca santai untuk membaca ringan di sela jadwal kuliah.'
    ],
    tags: ['Koleksi digital', 'Ruang diskusi', 'Akses digital'],
    note: 'Tunjukkan KTM saat masuk dan meminjam buku. Ruang diskusi sebaiknya dipesan lebih dulu melalui portal layanan kampus atau pengelola perpustakaan.'
  },
  'laboratorium': {
    no: '02',
    name: 'Laboratorium terpadu',
    label: 'AKADEMIK',
    tagline: 'Coba. Rangkai.<br>Temukan.',
    image: 'images/fasilitas-laboratorium.jpg',
    alt: 'Ruangan laboratorium dengan meja dan peralatan penelitian',
    credit: 'https://www.pexels.com/photo/laboratory-interior-3735741/',
    desc: [
      'Laboratorium terpadu menjadi tempat mahasiswa belajar langsung melalui praktik. Fasilitas ini menaungi laboratorium sains, komputasi, bahasa, dan studio kreatif dalam satu kawasan agar kegiatan praktikum berbagai program studi lebih mudah dijadwalkan dan dirawat.',
      'Di laboratorium sains mahasiswa melakukan percobaan dengan peralatan penelitian dan pendampingan laboran. Sementara itu, laboratorium komputasi dan bahasa mendukung perkuliahan berbasis teknologi, dan studio kreatif menjadi ruang berkarya lintas disiplin.'
    ],
    features: [
      'Laboratorium sains untuk praktikum dan percobaan terarah.',
      'Laboratorium komputasi untuk pemrograman dan analisis data.',
      'Laboratorium bahasa dan studio kreatif untuk proyek mahasiswa.',
      'Pendampingan laboran selama sesi praktikum.'
    ],
    tags: ['Laboratorium sains', 'Komputasi', 'Studio kreatif'],
    note: 'Ikuti prosedur keselamatan dan tata tertib laboratorium, termasuk penggunaan jas lab bila diperlukan. Jadwal pemakaian mengikuti jadwal praktikum program studi.'
  },
  'student-commons': {
    no: '03',
    name: 'Student commons',
    label: 'KOMUNITAS',
    tagline: 'Bertemu ide,<br>bertemu teman.',
    image: 'images/fasilitas-student-commons.jpg',
    alt: 'Mahasiswa belajar dan berkumpul di lounge student commons kampus',
    credit: 'https://www.pexels.com/photo/university-students-studying-in-campus-lounge-34594743/',
    desc: [
      'Student commons adalah area berkumpul di jantung kampus untuk mahasiswa dari berbagai fakultas. Ruang ini dipakai untuk kerja kelompok, rapat organisasi, acara komunitas, dan sekadar berdiskusi santai di sela-sela jadwal kuliah.',
      'Dengan meja belajar bersama dan area lounge yang terbuka, student commons menjadi ruang transisi antara ruang kelas dan kehidupan organisasi. Banyak kegiatan mahasiswa bermula dari obrolan sederhana di tempat ini.'
    ],
    features: [
      'Meja kerja kelompok dan area diskusi terbuka.',
      'Ruang untuk kegiatan organisasi dan acara komunitas mahasiswa.',
      'Titik kumpul dan belajar santai di sela jadwal kuliah.',
      'Ruang fleksibel untuk presentasi kecil dan pertemuan informal.'
    ],
    tags: ['Organisasi', 'Kerja kelompok', 'Acara kampus'],
    note: 'Jaga ketertiban dan kebersihan area bersama. Untuk acara besar atau penggunaan area khusus, koordinasikan lebih dulu dengan pengelola fasilitas.'
  },
  'pusat-olahraga': {
    no: '04',
    name: 'Pusat olahraga',
    label: 'KESEHATAN',
    tagline: 'Seimbang<br>setiap hari.',
    image: 'images/fasilitas-olahraga.jpg',
    alt: 'Bola futsal di lapangan indoor pusat olahraga',
    credit: 'https://www.pexels.com/photo/soccer-balls-on-futsal-court-3846652/',
    desc: [
      'Pusat olahraga UGA mendukung mahasiswa menjaga kebugaran di tengah kesibukan kuliah. Tersedia lapangan futsal dalam ruangan, area kebugaran, dan kelas olahraga yang dapat diikuti di luar jam perkuliahan.',
      'Fasilitas indoor membuat kegiatan olahraga tetap berjalan saat cuaca tidak mendukung. Mahasiswa dapat berlatih bersama unit kegiatan olahraga, mengikuti kelas kebugaran, atau sekadar berolahraga ringan untuk mengisi ulang energi.'
    ],
    features: [
      'Lapangan futsal dalam ruangan yang serbaguna.',
      'Area kebugaran dengan peralatan latihan dasar.',
      'Kelas olahraga dan peminjaman alat dengan menunjukkan KTM.',
      'Ruang latihan untuk unit kegiatan mahasiswa bidang olahraga.'
    ],
    tags: ['GOR futsal', 'Area kebugaran', 'Kelas olahraga'],
    note: 'Gunakan pakaian dan sepatu olahraga yang sesuai. Lapangan dan ruang kelas olahraga sebaiknya dipesan lebih dulu melalui portal layanan kampus atau pengelola pusat olahraga.'
  },
  'taman-kampus': {
    no: '05',
    name: 'Taman kampus',
    label: 'KESEJAHTERAAN',
    tagline: 'Jeda sejenak,<br>isi ulang energi.',
    image: 'images/fasilitas-taman.jpg',
    alt: 'Gedung kampus di tepi danau dengan pepohonan palem',
    credit: 'https://www.pexels.com/photo/university-campus-by-lake-in-coral-gables-31085774/',
    desc: [
      'Taman kampus adalah ruang terbuka hijau UGA dengan pemandangan danau, jalur pejalan kaki yang teduh, dan amphitheater untuk berkumpul. Area ini menjadi tempat mahasiswa melepas penat, berjalan santai, atau belajar di luar ruangan.',
      'Pepohonan dan tepi danau membuat udara di sekitar kampus terasa lebih sejuk. Amphitheater di taman juga dipakai untuk pertunjukan luar ruangan dan kegiatan komunitas yang lebih santai.'
    ],
    features: [
      'Jalur pejalan kaki teduh mengelilingi area kampus.',
      'Danau kampus dan ruang terbuka hijau untuk bersantai.',
      'Amphitheater untuk pertunjukan dan kegiatan luar ruangan.',
      'Area piknik dan belajar luar ruangan bagi mahasiswa.'
    ],
    tags: ['Danau kampus', 'Jalur pejalan kaki', 'Amphitheater'],
    note: 'Jaga kebersihan jalur dan tepi danau, serta hindari merusak tanaman. Kegiatan luar ruangan sebaiknya menyesuaikan dengan kondisi cuaca.'
  },
  'klinik': {
    no: '06',
    name: 'Klinik dan layanan mahasiswa',
    label: 'DUKUNGAN',
    tagline: 'Kampus yang<br>peduli.',
    image: 'images/fasilitas-klinik.jpg',
    alt: 'Ruang pemeriksaan klinik kampus dengan peralatan medis',
    credit: 'https://www.pexels.com/photo/examination-room-in-hospital-8460234/',
    desc: [
      'Klinik dan layanan mahasiswa adalah ruang dukungan kesehatan dan pendampingan di kampus. Mahasiswa dapat memeriksakan keluhan ringan di ruang UKS, berkonsultasi, mengikuti bimbingan karier, atau memperoleh layanan inklusi sesuai kebutuhan.',
      'Kehadiran klinik di kampus membuat mahasiswa tidak perlu jauh-jauh mencari pertolongan pertama saat kurang sehat di tengah hari kuliah. Tim layanan mahasiswa juga membantu kebutuhan khusus selama kegiatan kampus berlangsung.'
    ],
    features: [
      'Ruang UKS untuk pemeriksaan kesehatan dasar.',
      'Konseling dan pendampingan bagi mahasiswa.',
      'Bimbingan karier dan layanan inklusi mahasiswa.',
      'Pertolongan pertama saat mahasiswa kurang sehat di kampus.'
    ],
    tags: ['Ruang UKS', 'Konseling', 'Bimbingan karier'],
    note: 'Klinik kampus melayani kebutuhan kesehatan dasar. Untuk kondisi darurat, segera hubungi petugas keamanan atau layanan mahasiswa terdekat.'
  },
  'masjid': {
    no: '07',
    name: 'Masjid dan ruang ibadah',
    label: 'IBADAH',
    tagline: 'Ruang untuk<br>hening dan dekat.',
    image: 'images/fasilitas-masjid.jpg',
    alt: 'Interior masjid kampus dengan cahaya alami',
    credit: 'https://www.pexels.com/photo/interior-of-mosque-13345417/',
    desc: [
      'Masjid kampus menjadi ruang ibadah yang tenang untuk salat, kajian, dan refleksi di tengah kegiatan kampus. Cahaya alami dan suasana heningnya membantu mahasiswa mengambil jeda sejenak di antara jadwal kuliah yang padat.',
      'Selain salat berjamaah, masjid juga menjadi tempat kegiatan keagamaan mahasiswa seperti kajian rutin dan peringatan hari besar. Area sekitarnya dapat dimanfaatkan untuk beristirahat sejenak dengan tetap menjaga ketenangan.'
    ],
    features: [
      'Ruang salat berjamaah dan ruang wudu.',
      'Kajian dan kegiatan keagamaan mahasiswa.',
      'Area tenang untuk beristirahat dan merenung sejenak.',
      'Tempat berkumpul komunitas keagamaan kampus.'
    ],
    tags: ['Salat berjamaah', 'Ruang wudu', 'Kajian'],
    note: 'Jaga ketenangan dan kebersihan masjid, serta ikuti ketentuan berpakaian dan melepas alas kaki yang berlaku di area ibadah.'
  },
  'auditorium': {
    no: '08',
    name: 'Auditorium kampus',
    label: 'ACARA',
    tagline: 'Berkumpul, belajar,<br>merayakan.',
    image: 'images/fasilitas-auditorium.jpg',
    alt: 'Deretan kursi auditorium menghadap panggung',
    credit: 'https://www.pexels.com/photo/seats-in-an-auditorium-18650746/',
    desc: [
      'Auditorium kampus adalah aula besar UGA untuk kuliah umum, seminar, pertunjukan, dan acara bersama keluarga besar universitas. Deretan kursi yang menghadap panggung membuat setiap acara terasa lebih khidmat dan terpusat.',
      'Ruang ini menjadi lokasi momen-momen penting kampus, mulai dari seminar nasional dan pertunjukan seni mahasiswa hingga wisuda. Kapasitas besar dan tata suara yang memadai membuat auditorium fleksibel untuk berbagai skala acara.'
    ],
    features: [
      'Kuliah umum dan seminar berskala besar.',
      'Pertunjukan seni dan kegiatan mahasiswa.',
      'Wisuda serta acara resmi kampus.',
      'Panggung dengan tata suara dan pencahayaan acara.'
    ],
    tags: ['Seminar', 'Pertunjukan', 'Wisuda'],
    note: 'Pemakaian auditorium untuk kegiatan kampus dilakukan melalui pemesanan kepada pengelola. Jaga kebersihan kursi dan peralatan panggung selama acara berlangsung.'
  },
  'kantin': {
    no: '09',
    name: 'Kantin kampus',
    label: 'KESEJAHTERAAN',
    tagline: 'Isi energi,<br>lanjutkan hari.',
    image: 'images/fasilitas-kantin.jpg',
    alt: 'Area kantin kampus dengan meja dan tempat makan',
    credit: 'https://www.pexels.com/photo/interior-of-university-canteen-15586789/',
    desc: [
      'Kantin kampus berada di jantung area kampus sebagai tempat mahasiswa mengisi energi di sela kuliah. Beragam stan makanan terjangkau tersedia dengan area makan bersama yang luas untuk makan siang ataupun sekadar minum bersama teman.',
      'Selain untuk makan, kantin sering menjadi ruang diskusi santai setelah kelas. Pilihan menu yang beragam dan harga yang bersahabat membuat kantin menjadi salah satu fasilitas yang paling sering dikunjungi setiap hari.'
    ],
    features: [
      'Stan makanan sehat dan halal dengan harga mahasiswa.',
      'Area makan bersama untuk mahasiswa dan pengunjung kampus.',
      'Pilihan menu beragam untuk sarapan, makan siang, dan camilan.',
      'Tempat berkumpul santai di luar jam kuliah.'
    ],
    tags: ['Makanan sehat', 'Area makan', 'Halal'],
    note: 'Buang sampah pada tempatnya dan rapikan meja setelah makan. Pada jam makan siang area kantin biasanya paling ramai, jadi datanglah lebih awal bila jadwal Anda terbatas.'
  },
  'asrama': {
    no: '10',
    name: 'Asrama mahasiswa',
    label: 'HUNIAN',
    tagline: 'Rumah kedua<br>di kampus.',
    image: 'images/fasilitas-asrama.jpg',
    alt: 'Kamar asrama dengan tempat tidur bertingkat',
    credit: 'https://www.pexels.com/photo/white-and-brown-wooden-bunk-bed-5137986/',
    desc: [
      'Asrama mahasiswa menyediakan hunian yang aman dan nyaman bagi mahasiswa yang berasal dari luar kota. Kamar-kamar bersama dilengkapi tempat tidur bertingkat dan tersebar dekat dengan ruang belajar bersama serta area kampus lainnya.',
      'Tinggal di asrama membuat mahasiswa lebih mudah mengikuti kegiatan kampus sejak pagi dan malam hari. Lingkungan asrama juga menjadi ruang hidup bersama yang melatih kemandirian dan kebersamaan antar penghuni.'
    ],
    features: [
      'Kamar bersama dengan tempat tidur bertingkat.',
      'Ruang belajar bersama di lingkungan asrama.',
      'Keamanan kampus selama 24 jam.',
      'Akses mudah ke ruang belajar dan fasilitas kampus.'
    ],
    tags: ['Kamar bersama', 'Ruang belajar', 'Keamanan 24 jam'],
    note: 'Penghuni asrama terikat pada tata tertib asrama yang berlaku. Informasi pendaftaran dan ketersediaan kamar dapat ditanyakan melalui layanan mahasiswa.'
  },
  'innovation-hub': {
    no: '11',
    name: 'Innovation hub',
    label: 'INOVASI',
    tagline: 'Ubah ide<br>menjadi karya.',
    image: 'images/fasilitas-inovasi.jpg',
    alt: 'Ruang kolaborasi dengan meja kerja dan laptop',
    credit: 'https://www.pexels.com/photo/modern-coworking-space-with-diverse-team-working-39190565/',
    desc: [
      'Innovation hub adalah ruang kolaborasi UGA untuk mengerjakan proyek, mengembangkan startup mahasiswa, dan bekerja lintas disiplin. Mahasiswa, dosen, dan mitra dapat bertemu dan menguji gagasan menjadi karya nyata di tempat ini.',
      'Meja kerja bersama, ruang prototyping, dan pendampingan mentor membuat ide yang semula hanya obrolan dapat tumbuh menjadi purwarupa dan presentasi karya. Banyak kolaborasi kampus bermula dari meja-meja di innovation hub.'
    ],
    features: [
      'Meja kerja bersama untuk tim dan komunitas.',
      'Pendampingan proyek dan startup mahasiswa.',
      'Ruang prototyping dan presentasi karya.',
      'Kolaborasi lintas disiplin antara mahasiswa, dosen, dan mitra.'
    ],
    tags: ['Coworking', 'Mentoring', 'Prototyping'],
    note: 'Innovation hub terbuka bagi mahasiswa semua fakultas. Sampaikan ide atau rencana proyek Anda kepada pengelola atau mentor agar mendapat pendampingan yang tepat.'
  },
  'studio-musik': {
    no: '12',
    name: 'Studio seni dan musik',
    label: 'SENI',
    tagline: 'Temukan<br>suaramu.',
    image: 'images/fasilitas-musik.jpg',
    alt: 'Studio musik dengan mikrofon dan peralatan rekaman',
    credit: 'https://www.pexels.com/photo/recording-studio-interior-7098166/',
    desc: [
      'Studio seni dan musik adalah ruang latihan dan berkarya bagi komunitas seni kampus. Mahasiswa dapat berlatih musik, mencoba rekaman sederhana, dan menampilkan karya dalam pameran atau pertunjukan kecil di lingkungan kampus.',
      'Peralatan rekaman dan instrumen yang tersedia membuat mahasiswa tidak perlu selalu menyewa studio di luar kampus. Studio ini menjadi rumah bagi unit kegiatan dan komunitas musik UGA untuk berproses bersama.'
    ],
    features: [
      'Ruang latihan musik bagi komunitas seni mahasiswa.',
      'Peralatan rekaman untuk latihan dan produksi karya.',
      'Area berkarya dan latihan pertunjukan seni.',
      'Ruang pameran karya bagi komunitas kreatif kampus.'
    ],
    tags: ['Latihan musik', 'Rekaman', 'Pameran karya'],
    note: 'Sesi latihan dan rekaman sebaiknya dipesan lebih dulu melalui portal layanan kampus atau pengelola studio. Jaga peralatan dan atur volume sesuai ketentuan penggunaan studio.'
  }
};

const slug = new URLSearchParams(window.location.search).get('f');
const facility = FACILITIES[slug];

const contentSection = document.getElementById('detail-content');
const notFoundSection = document.getElementById('detail-notfound');

if (!facility || !contentSection || !notFoundSection) {
  document.title = 'Fasilitas tidak ditemukan — UGA';
  if (contentSection) contentSection.hidden = true;
  if (notFoundSection) notFoundSection.hidden = false;
} else {
  const index = FACILITY_ORDER.indexOf(slug);
  const prev = FACILITIES[FACILITY_ORDER[(index - 1 + FACILITY_ORDER.length) % FACILITY_ORDER.length]];
  const prevSlug = FACILITY_ORDER[(index - 1 + FACILITY_ORDER.length) % FACILITY_ORDER.length];
  const next = FACILITIES[FACILITY_ORDER[(index + 1) % FACILITY_ORDER.length]];
  const nextSlug = FACILITY_ORDER[(index + 1) % FACILITY_ORDER.length];

  document.title = `${facility.name} — Fasilitas UGA`;
  document.getElementById('detail-crumb').textContent = facility.name;

  const image = document.getElementById('detail-image');
  image.src = facility.image;
  image.alt = facility.alt;

  document.getElementById('detail-no').textContent = facility.no;
  document.getElementById('detail-label-media').textContent = facility.label;
  document.getElementById('detail-tagline').innerHTML = facility.tagline;
  document.getElementById('detail-credit').href = facility.credit;

  document.getElementById('detail-label').textContent = facility.label;
  document.getElementById('detail-name').textContent = facility.name;

  const descWrap = document.getElementById('detail-desc');
  facility.desc.forEach((paragraph) => {
    const p = document.createElement('p');
    p.textContent = paragraph;
    descWrap.appendChild(p);
  });

  const tagsWrap = document.getElementById('detail-tags');
  facility.tags.forEach((tag) => {
    const li = document.createElement('li');
    li.textContent = tag;
    tagsWrap.appendChild(li);
  });

  const featuresWrap = document.getElementById('detail-features');
  facility.features.forEach((feature) => {
    const li = document.createElement('li');
    li.textContent = feature;
    featuresWrap.appendChild(li);
  });

  document.getElementById('detail-note').textContent = facility.note;

  const prevLink = document.getElementById('detail-prev');
  prevLink.href = `detail-fasilitas.html?f=${prevSlug}`;
  document.getElementById('detail-prev-name').textContent = `${prev.no} — ${prev.name}`;

  const nextLink = document.getElementById('detail-next');
  nextLink.href = `detail-fasilitas.html?f=${nextSlug}`;
  document.getElementById('detail-next-name').textContent = `${next.no} — ${next.name}`;

  const othersWrap = document.getElementById('detail-others');
  FACILITY_ORDER.filter((item) => item !== slug).forEach((item) => {
    const other = FACILITIES[item];
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `detail-fasilitas.html?f=${item}`;
    a.textContent = `${other.no} · ${other.name}`;
    li.appendChild(a);
    othersWrap.appendChild(li);
  });

  contentSection.hidden = false;
}
