/* Pilihan program studi per jenjang dan penanganan formulir PMB. */
const PMB_MAJOR_GROUPS = [
  {
    group: 'Fakultas Kedokteran',
    level: 'S1',
    majors: ['Pendidikan Dokter', 'Pendidikan Dokter Gigi', 'Ilmu Keperawatan', 'Farmasi', 'Kebidanan']
  },
  {
    group: 'Fakultas Teknik',
    level: 'S1',
    majors: ['Teknik Informatika / Ilmu Komputer', 'Teknik Sipil', 'Teknik Elektro', 'Teknik Mesin', 'Arsitektur']
  },
  {
    group: 'Fakultas Ekonomi dan Bisnis',
    level: 'S1',
    majors: ['Manajemen', 'Akuntansi', 'Ilmu Ekonomi / Ekonomi Pembangunan', 'Ekonomi Islam / Ekonomi Syariah', 'Bisnis Digital']
  },
  {
    group: 'Fakultas Hukum',
    level: 'S1',
    majors: ['Ilmu Hukum', 'Hukum Bisnis / Hukum Ekonomi', 'Hukum Pidana', 'Hukum Perdata', 'Hukum Internasional']
  },
  {
    group: 'Fakultas Bahasa dan Seni',
    level: 'S1',
    majors: ['Sastra Inggris', 'Sastra Indonesia', 'Pendidikan Bahasa Inggris', 'Desain Komunikasi Visual / DKV', 'Seni Musik / Seni Tari']
  },
  {
    group: 'Fakultas Ilmu Sosial dan Ilmu Politik',
    level: 'S1',
    majors: ['Ilmu Komunikasi', 'Hubungan Internasional', 'Ilmu Politik', 'Administrasi Publik / Administrasi Negara', 'Sosiologi']
  },
  {
    group: 'Program Pascasarjana',
    level: 'S2',
    majors: [
      'Magister Kesehatan Masyarakat',
      'Magister Teknik Informatika',
      'Magister Manajemen',
      'Magister Ilmu Hukum',
      'Magister Ilmu Komunikasi / Kajian Budaya dan Media'
    ]
  }
];

const levelSelect = document.getElementById('pmb-level');
const majorSelect = document.getElementById('pmb-major');

function fillMajors(level) {
  majorSelect.textContent = '';

  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.disabled = true;
  placeholder.selected = true;
  placeholder.textContent = level ? 'Pilih program studi' : 'Pilih jenjang terlebih dahulu';
  majorSelect.appendChild(placeholder);

  PMB_MAJOR_GROUPS.filter((entry) => entry.level === level).forEach((entry) => {
    const group = document.createElement('optgroup');
    group.label = entry.group;
    entry.majors.forEach((major) => {
      const option = document.createElement('option');
      option.textContent = major;
      group.appendChild(option);
    });
    majorSelect.appendChild(group);
  });

  majorSelect.disabled = !level;
}

if (levelSelect && majorSelect) {
  levelSelect.addEventListener('change', () => fillMajors(levelSelect.value));
}

/* Kartu jalur: klik "Pilih jalur ini" mengisi pilihan jalur pada formulir. */
const pathSelect = document.getElementById('pmb-path');
document.querySelectorAll('[data-jalur]').forEach((link) => {
  link.addEventListener('click', () => {
    if (pathSelect) pathSelect.value = link.dataset.jalur;
  });
});

const pmbForm = document.getElementById('pmb-form');
const pmbSuccess = document.getElementById('pmb-success');

if (pmbForm && pmbSuccess) {
  pmbForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('pmb-name').value.trim();
    const path = document.getElementById('pmb-path').value;
    const level = document.getElementById('pmb-level').value;
    const major = document.getElementById('pmb-major').value;
    const year = document.getElementById('pmb-year').value;

    document.getElementById('pmb-success-title').textContent = `Terima kasih, ${name}!`;
    document.getElementById('pmb-success-text').textContent =
      `Pendaftaran Anda untuk program studi ${major} (${level}) tahun akademik ${year} melalui jalur ${path} telah tercatat.`;

    const list = document.getElementById('pmb-success-list');
    list.textContent = '';
    [
      `Nama pendaftar: ${name}.`,
      `Jalur pendaftaran: ${path}.`,
      `Program studi tujuan: ${major} (${level}).`
    ].forEach((text) => {
      const item = document.createElement('li');
      item.textContent = text;
      list.appendChild(item);
    });

    pmbForm.hidden = true;
    pmbSuccess.hidden = false;
    pmbSuccess.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('pmb-again').addEventListener('click', () => {
    pmbForm.reset();
    fillMajors('');
    pmbSuccess.hidden = true;
    pmbForm.hidden = false;
    document.getElementById('pmb-name').focus();
  });
}
