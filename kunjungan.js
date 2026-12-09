/* Pilihan fasilitas dan penanganan formulir pada halaman Kunjungan Kampus. */
const VISIT_FACILITIES = [
  { slug: 'perpustakaan', name: 'Perpustakaan dan ruang baca' },
  { slug: 'laboratorium', name: 'Laboratorium terpadu' },
  { slug: 'student-commons', name: 'Student commons' },
  { slug: 'pusat-olahraga', name: 'Pusat olahraga' },
  { slug: 'taman-kampus', name: 'Taman kampus' },
  { slug: 'klinik', name: 'Klinik dan layanan mahasiswa' },
  { slug: 'masjid', name: 'Masjid dan ruang ibadah' },
  { slug: 'auditorium', name: 'Auditorium kampus' },
  { slug: 'kantin', name: 'Kantin kampus' },
  { slug: 'asrama', name: 'Asrama mahasiswa' },
  { slug: 'innovation-hub', name: 'Innovation hub' },
  { slug: 'studio-musik', name: 'Studio seni dan musik' }
];

const facilitiesWrap = document.getElementById('visit-facilities');
if (facilitiesWrap) {
  VISIT_FACILITIES.forEach((facility) => {
    const label = document.createElement('label');
    label.className = 'visit-check';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.name = 'fasilitas';
    checkbox.value = facility.name;

    const text = document.createElement('span');
    text.textContent = facility.name;

    label.append(checkbox, text);
    facilitiesWrap.appendChild(label);
  });
}

const dateInput = document.getElementById('visit-date');
if (dateInput) {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  dateInput.min = `${today.getFullYear()}-${month}-${day}`;
}

const visitForm = document.getElementById('visit-form');
const visitSuccess = document.getElementById('visit-success');

if (visitForm && visitSuccess) {
  visitForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('visit-name').value.trim();
    const origin = document.getElementById('visit-origin').value.trim();
    const type = document.getElementById('visit-type').value;
    const count = document.getElementById('visit-count').value.trim();
    const dateValue = document.getElementById('visit-date').value;
    const chosen = [...visitForm.querySelectorAll('input[name="fasilitas"]:checked')]
      .map((item) => item.value);

    let dateText = dateValue;
    if (dateValue) {
      const date = new Date(`${dateValue}T00:00:00`);
      if (!Number.isNaN(date.getTime())) {
        dateText = new Intl.DateTimeFormat('id-ID', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        }).format(date);
      }
    }

    document.getElementById('visit-success-title').textContent = `Terima kasih, ${name}!`;
    document.getElementById('visit-success-text').textContent =
      `Pengajuan kunjungan ${type} dari ${origin} untuk ${count} peserta pada ${dateText} telah tercatat.`;

    const list = document.getElementById('visit-success-list');
    list.textContent = '';
    const facilityItem = document.createElement('li');
    facilityItem.textContent = chosen.length
      ? `Fasilitas yang ingin dilihat: ${chosen.join(', ')}.`
      : 'Fasilitas yang ingin dilihat: belum dipilih — pemandu akan menyiapkan rute umum.';
    list.appendChild(facilityItem);

    visitForm.hidden = true;
    visitSuccess.hidden = false;
    visitSuccess.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('visit-again').addEventListener('click', () => {
    visitForm.reset();
    visitSuccess.hidden = true;
    visitForm.hidden = false;
    document.getElementById('visit-name').focus();
  });
}
