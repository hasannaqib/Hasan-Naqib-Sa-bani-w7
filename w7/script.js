// Fungsi tampilkan section
function tampilkanSection(id) {
  document.querySelectorAll('main section').forEach(sec => sec.style.display='none');
  const section = document.getElementById(id);
  if(section) section.style.display = 'flex';
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
  const activeLink = document.querySelector('.nav-link[data-show="'+id+'"]');
  if(activeLink) activeLink.classList.add('active');
}

// Event klik menu navbar
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = link.getAttribute('data-show');
    tampilkanSection(target);
  });
});

// Event klik tombol lihat proyek
document.querySelectorAll('.btn-get-in-touch').forEach(btn => {
  btn.addEventListener('click', e => {
    const target = btn.getAttribute('data-show');
    tampilkanSection(target);
  });
});

// Validasi form sederhana
const form = document.querySelector('.contact-form');
form.addEventListener('submit', e => {
  e.preventDefault();
  alert('Terima kasih, pesanmu telah dikirim!');
  form.reset();
});
