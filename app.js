// ===== STATE =====
let currentUser = null;
let selectedProgram = 'Pendidikan';
let selectedAmount = 0;
let selectedPayMethod = 'Transfer BRI';
let donationHistory = [];
let volunteerHistory = [];
let chatHistory = [];
let chatOpen = false;

// ===== DATABASE (in-memory) =====
const users = [
  { email: 'admin@gelorakasih.org', password: 'admin123', name: 'Administrator', role: 'admin' },
  { email: 'staf@gelorakasih.org', password: 'staf123', name: 'Staf Panti', role: 'staff' },
];

const childrenData = generateChildren();

function generateChildren() {
  const names = ['Anak Asuh','Adik','Saudara'];
  const colors = ['#f59e0b','#10b981','#3b82f6','#8b5cf6','#f43f5e','#06b6d4','#84cc16','#f97316'];
  const children = [];
  const genders = ['L','L','L','L','L','P','P','P'];
  const levels = ['SD','SD','SMP','SMP','SMP','SMA','SMA','SMA'];
  
  const karo = ['Tarigan','Ginting','Sembiring','Karo-Karo','Sinulingga','Purba','Barus','Perangin-angin','Milala','Sitepu'];
  const firstMale = ['Daniel','Samuel','Jonathan','Michael','David','Joshua','Benjamin','Nathan','Elias','Stefanus','Andreas','Markus','Lukas','Yohanes','Simon'];
  const firstFemale = ['Maria','Ruth','Debora','Ester','Sarah','Naomi','Hana','Lea','Rachel','Miriam','Lydia','Martha','Priscilla','Tabita','Yunita'];
  
  for (let i = 1; i <= 70; i++) {
    const g = i <= 45 ? 'L' : 'P';
    const lvl = i <= 15 ? 'SD' : i <= 43 ? 'SMP' : 'SMA';
    const fn = g === 'L' ? firstMale[i % firstMale.length] : firstFemale[i % firstFemale.length];
    const ln = karo[i % karo.length];
    const clr = colors[i % colors.length];
    children.push({
      id: `GK-${String(i).padStart(3,'0')}`,
      name: fn + ' ' + ln.charAt(0) + '.',
      fullName: fn + ' ' + ln,
      gender: g,
      level: lvl,
      age: lvl === 'SD' ? 7 + (i % 7) : lvl === 'SMP' ? 13 + (i % 4) : 16 + (i % 3),
      color: clr,
      year: 2020 + (i % 5),
      hobby: ['Membaca','Sepak bola','Menggambar','Memasak','Berkebun','Musik','Olahraga','Kerajinan'][i % 8],
      status: 'Aktif',
      notes: 'Perkembangan baik, rajin belajar dan aktif dalam kegiatan panti.',
    });
  }
  return children;
}

const newsData = [
  { date: '18 Des 2024', icon: '🎄', title: 'Natal Bersama Jemaat GBKP', excerpt: 'Perayaan Natal yang meriah bersama seluruh jemaat GBKP Sibolangit. Anak-anak menampilkan drama dan paduan suara.' },
  { date: '10 Nov 2024', icon: '🌾', title: 'Panen Raya Ladang Kol', excerpt: 'Hasil panen kol musim ini sangat memuaskan. Anak-anak belajar proses pertanian dari awal hingga penjualan.' },
  { date: '25 Okt 2024', icon: '🏆', title: 'Prestasi Akademis Anak Asuh', excerpt: '5 anak asuh kami meraih peringkat terbaik di sekolah masing-masing pada semester ini. Selamat!' },
  { date: '15 Sep 2024', icon: '👥', title: 'Kunjungan Tim Relawan Medan', excerpt: 'Tim relawan dari Kota Medan berkunjung dan mengadakan workshop kerajinan tangan serta sesi motivasi belajar.' },
  { date: '3 Agu 2024', icon: '🐄', title: 'Penambahan Sapi Ternak', excerpt: 'Dengan dukungan donatur, kami berhasil menambah 2 ekor sapi untuk program peternakan kemandirian anak.' },
  { date: '20 Jul 2024', icon: '📚', title: 'Penerimaan Anak Asuh Baru', excerpt: '4 anak asuh baru resmi bergabung dengan keluarga besar Panti Asuhan Gelora Kasih. Selamat datang.' },
];

const financeData = [
  { bulan: 'Januari 2024', pemasukan: 21200000, pengeluaran: 19800000 },
  { bulan: 'Februari 2024', pemasukan: 18900000, pengeluaran: 20100000 },
  { bulan: 'Maret 2024', pemasukan: 25300000, pengeluaran: 21500000 },
  { bulan: 'April 2024', pemasukan: 22100000, pengeluaran: 20900000 },
  { bulan: 'Mei 2024', pemasukan: 19800000, pengeluaran: 21200000 },
  { bulan: 'Juni 2024', pemasukan: 28500000, pengeluaran: 22800000 },
  { bulan: 'Juli 2024', pemasukan: 20400000, pengeluaran: 21100000 },
  { bulan: 'Agustus 2024', pemasukan: 22700000, pengeluaran: 20600000 },
  { bulan: 'September 2024', pemasukan: 24100000, pengeluaran: 22300000 },
  { bulan: 'Oktober 2024', pemasukan: 26800000, pengeluaran: 23400000 },
  { bulan: 'November 2024', pemasukan: 31200000, pengeluaran: 24700000 },
  { bulan: 'Desember 2024', pemasukan: 23500000, pengeluaran: 22800000 },
];

const chatResponses = {
  'donasi': 'Anda bisa berdonasi melalui tombol "Donasi Sekarang" di halaman utama, atau transfer langsung ke:\n\n🏦 BRI: 0123-456-789-012\n🏦 BCA: 456-789-0123\n\na/n Yayasan Panti Asuhan Gelora Kasih\n\nKonfirmasi transfer ke WhatsApp: 0812-6078-7671 💛',
  'relawan': 'Kami sangat menyambut relawan! Ada beberapa bidang yang dibutuhkan:\n\n👩‍🏫 Pengajar/Tutor\n👨‍⚕️ Tenaga Medis\n🎨 Pelatih Kesenian\n💻 Literasi Digital\n\nSilakan isi formulir di halaman Relawan atau hubungi kami di 0812-6078-7671 🤝',
  'program': 'Kami memiliki program:\n\n📚 Pendidikan formal SD-SMA\n🌾 Kemandirian (pertanian & ternak)\n⛪ Pembinaan rohani\n🏥 Kesehatan & nutrisi\n\nKunjungi halaman Program untuk info lengkap!',
  'lokasi': '📍 Kami berlokasi di:\n\nJl. Letjen Jamin Ginting Km. 45\nKompleks Taman Jubileum 100 Tahun GBKP\nDesa Sikeben/Sukamakmur\nKec. Sibolangit, Kab. Deli Serdang\nSumatera Utara 20357\n\n📱 WhatsApp: 0812-6078-7671',
  'anak': 'Kami merawat 70 anak asuh:\n\n👦 45 laki-laki\n👧 25 perempuan\n\nLatar belakang: yatim piatu, terlantar, dan dari keluarga kurang mampu. Semua mendapat pendidikan, gizi, dan pembinaan karakter.',
  'sponsor': 'Program Sponsor Anak kami memungkinkan Anda mendukung 1 anak secara penuh dengan donasi Rp 2.000.000/bulan.\n\nAnda akan mendapat:\n✅ Laporan perkembangan berkala\n✅ Foto kegiatan anak\n✅ Surat terima kasih dari anak\n\nMinat? Hubungi kami di 0812-6078-7671 💛',
};

// ===== INIT =====
window.addEventListener('DOMContentLoaded', () => {
  renderNews();
  renderChildren();
  renderFinanceTable();
  initCharts();
  animateStats();
  
  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    nav.style.boxShadow = window.scrollY > 20 ? '0 2px 20px rgba(0,0,0,0.12)' : '';
  });

  // Initial chat badge
  setTimeout(() => {
    document.getElementById('chatBadge').classList.remove('hidden');
  }, 5000);
});

// ===== PAGE NAVIGATION =====
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const page = document.getElementById('page-' + id);
  if (page) page.classList.add('active');
  // Update nav
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(l => { if (l.getAttribute('onclick')?.includes(id)) l.classList.add('active'); });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  
  // Special pages
  if (id === 'finance') setTimeout(() => initCharts(), 100);
  if (id === 'dashboard') renderDashboard();
  
  // Close mobile nav
  document.getElementById('navLinks').classList.remove('mobile-open');
}

// ===== MOBILE NAV =====
function toggleMobile() {
  document.getElementById('navLinks').classList.toggle('mobile-open');
}

// ===== AUTH =====
function openAuth() {
  document.getElementById('authOverlay').classList.remove('hidden');
}
function closeAuth() {
  document.getElementById('authOverlay').classList.add('hidden');
}
function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById(tab + 'Form').classList.add('active');
  event.target.classList.add('active');
}

function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value.trim();
  const msg = document.getElementById('loginMsg');
  
  if (!email || !pass) {
    showMsg(msg, 'error', 'Mohon isi email dan password.');
    return;
  }
  
  const user = users.find(u => u.email === email && u.password === pass);
  if (user) {
    currentUser = user;
    updateNavUser();
    closeAuth();
    showMsg(msg, 'success', 'Login berhasil!');
    showToast(`Selamat datang, ${user.name}! 👋`);
  } else {
    // Allow any donor login for demo
    if (email.includes('@') && pass.length >= 6) {
      currentUser = { email, name: email.split('@')[0], role: 'donor' };
      updateNavUser();
      closeAuth();
      showToast(`Selamat datang! 👋`);
    } else {
      showMsg(msg, 'error', 'Email atau password salah. Demo: admin@gelorakasih.org / admin123');
    }
  }
}

function doSignup() {
  const first = document.getElementById('signupFirst').value.trim();
  const last = document.getElementById('signupLast').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const phone = document.getElementById('signupPhone').value.trim();
  const pass = document.getElementById('signupPass').value;
  const role = document.getElementById('signupRole').value;
  const msg = document.getElementById('signupMsg');
  
  if (!first || !email || !pass) {
    showMsg(msg, 'error', 'Mohon lengkapi semua field yang wajib diisi.');
    return;
  }
  if (pass.length < 8) {
    showMsg(msg, 'error', 'Password minimal 8 karakter.');
    return;
  }
  
  const newUser = { email, password: pass, name: first + ' ' + last, role, phone };
  users.push(newUser);
  currentUser = newUser;
  updateNavUser();
  closeAuth();
  showToast(`Akun berhasil dibuat! Selamat datang, ${first}! 🎉`);
}

function doLogout() {
  currentUser = null;
  document.getElementById('userInfo').classList.add('hidden');
  document.getElementById('guestActions').classList.remove('hidden');
  showPage('home');
  showToast('Anda telah keluar. Sampai jumpa! 👋');
}

function updateNavUser() {
  document.getElementById('guestActions').classList.add('hidden');
  document.getElementById('userInfo').classList.remove('hidden');
  document.getElementById('userGreet').textContent = currentUser.name.split(' ')[0];
}

// ===== DONATE =====
function openDonate() {
  document.getElementById('donateOverlay').classList.remove('hidden');
  // Reset to step 1
  ['donateStep1','donateStep2','donateStep3','donateSuccess'].forEach(id => {
    document.getElementById(id).classList.remove('active');
  });
  document.getElementById('donateStep1').classList.add('active');
  ['dStep1','dStep2','dStep3'].forEach(id => document.getElementById(id).classList.remove('active'));
  document.getElementById('dStep1').classList.add('active');
}
function closeDonate() {
  document.getElementById('donateOverlay').classList.add('hidden');
}
function selectProgram(el, prog) {
  document.querySelectorAll('.program-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  selectedProgram = prog;
}
function donateNext(step) {
  if (step === 2 && selectedAmount === 0 && !document.getElementById('customAmt').value) {
    showToast('Pilih atau masukkan jumlah donasi terlebih dahulu.');
    return;
  }
  const finalAmt = selectedAmount || parseInt(document.getElementById('customAmt').value || 0);
  if (step === 2 && finalAmt < 10000) {
    showToast('Jumlah donasi minimal Rp 10.000');
    return;
  }
  if (step === 2) {
    selectedAmount = finalAmt;
    const type = document.querySelector('input[name="dType"]:checked').value;
    document.getElementById('sumProgram').textContent = selectedProgram;
    document.getElementById('sumAmount').textContent = 'Rp ' + finalAmt.toLocaleString('id-ID');
    document.getElementById('sumType').textContent = type === 'bulanan' ? 'Bulanan (auto-debit)' : 'Sekali';
  }
  document.getElementById('donateStep' + step).classList.remove('active');
  document.getElementById('donateStep' + (step+1)).classList.add('active');
  document.getElementById('dStep' + step).classList.remove('active');
  document.getElementById('dStep' + (step+1)).classList.add('active');
}
function donateBack(step) {
  document.getElementById('donateStep' + step).classList.remove('active');
  document.getElementById('donateStep' + (step-1)).classList.add('active');
  document.getElementById('dStep' + step).classList.remove('active');
  document.getElementById('dStep' + (step-1)).classList.add('active');
}
function setAmt(el, amt) {
  document.querySelectorAll('.amt-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
  const customWrap = document.getElementById('customAmtWrap');
  if (amt === 0) {
    customWrap.style.display = 'block';
    selectedAmount = 0;
  } else {
    customWrap.style.display = 'none';
    selectedAmount = amt;
    updateImpact(amt);
  }
}
function updateImpact(amt) {
  const impacts = {
    50000: '✏️ Memberikan perlengkapan alat tulis lengkap untuk 1 anak selama 1 bulan penuh.',
    100000: '🥗 Menyediakan makan bergizi 3x sehari untuk 1 anak selama 1 minggu.',
    250000: '👕 Membelikan seragam sekolah lengkap untuk 1 anak.',
    500000: '📖 Menanggung SPP sekolah 1 anak selama 1 bulan penuh.',
    1000000: '🌟 Memenuhi kebutuhan total 1 anak selama 2 minggu.',
  };
  document.getElementById('impactText').textContent = impacts[amt] || `Donasi Rp ${amt.toLocaleString('id-ID')} Anda akan sangat membantu anak-anak kami.`;
}
function selectPay(el, method) {
  document.querySelectorAll('.pay-method').forEach(m => m.classList.remove('selected'));
  el.classList.add('selected');
  selectedPayMethod = method;
  const detail = document.getElementById('payDetail');
  const bankInfos = {
    'Transfer BRI': '<p><b>BRI:</b> 0123-456-789-012</p><p><b>a/n:</b> Yayasan Panti Asuhan Gelora Kasih</p><p class="pay-note">Cantumkan nama lengkap pada berita transfer, lalu konfirmasi ke 0812-6078-7671</p>',
    'Transfer BCA': '<p><b>BCA:</b> 456-789-0123</p><p><b>a/n:</b> Yayasan Panti Asuhan Gelora Kasih</p><p class="pay-note">Cantumkan nama lengkap pada berita transfer, lalu konfirmasi ke 0812-6078-7671</p>',
    'QRIS': '<div style="text-align:center;padding:12px"><div style="background:#f5f5f5;border-radius:12px;padding:20px;display:inline-block;font-size:13px"><div style="font-size:80px;margin-bottom:8px">📱</div><b>Scan QRIS Panti Asuhan Gelora Kasih</b><br><span style="color:#666;font-size:12px">Semua e-wallet & mobile banking didukung</span></div></div>',
    'GoPay': '<p><b>GoPay:</b> 0812-6078-7671</p><p class="pay-note">Transfer ke nomor GoPay di atas lalu konfirmasi via WhatsApp</p>',
    'OVO': '<p><b>OVO:</b> 0812-6078-7671</p><p class="pay-note">Transfer ke nomor OVO di atas lalu konfirmasi via WhatsApp</p>',
    'Dana': '<p><b>Dana:</b> 0812-6078-7671</p><p class="pay-note">Transfer ke nomor Dana di atas lalu konfirmasi via WhatsApp</p>',
  };
  detail.innerHTML = `<div class="bank-info">${bankInfos[method] || ''}</div>`;
}
function submitDonate() {
  const name = document.getElementById('donorName').value.trim();
  const email = document.getElementById('donorEmail').value.trim();
  const anon = document.getElementById('donorAnon').checked;
  if (!anon && !name) { showToast('Masukkan nama Anda atau centang donasi anonim.'); return; }
  
  const donation = {
    name: anon ? 'Anonim' : name,
    email,
    program: selectedProgram,
    amount: selectedAmount,
    method: selectedPayMethod,
    date: new Date().toLocaleDateString('id-ID'),
    id: 'DON-' + Date.now().toString().slice(-6),
  };
  donationHistory.unshift(donation);
  
  document.getElementById('donateStep3').classList.remove('active');
  document.getElementById('donateSuccess').classList.add('active');
}

// ===== CHILDREN =====
function renderChildren() {
  const grid = document.getElementById('childrenGrid');
  if (!grid) return;
  const search = (document.getElementById('childSearch')?.value || '').toLowerCase();
  const gender = document.getElementById('childGender')?.value || '';
  const edu = document.getElementById('childEdu')?.value || '';
  
  const filtered = childrenData.filter(c => {
    const matchS = !search || c.name.toLowerCase().includes(search) || c.id.toLowerCase().includes(search);
    const matchG = !gender || c.gender === gender;
    const matchE = !edu || c.level === edu;
    return matchS && matchG && matchE;
  });
  
  grid.innerHTML = filtered.map(c => `
    <div class="child-card" onclick="showChildDetail('${c.id}')">
      <div class="child-avatar" style="background:${c.color}">${c.name.charAt(0)}${c.name.split(' ')[1]?.charAt(0) || ''}</div>
      <div class="child-id">${c.id}</div>
      <div class="child-name">${c.name}</div>
      <span class="child-badge badge-${c.level.toLowerCase()}">${c.level} · ${c.gender === 'L' ? '♂' : '♀'}</span>
    </div>
  `).join('');
}
function filterChildren() { renderChildren(); }

function showChildDetail(id) {
  const child = childrenData.find(c => c.id === id);
  if (!child) return;
  const overlay = document.getElementById('childDetailModal');
  const content = document.getElementById('childDetailContent');
  const locked = document.getElementById('childDetailLocked');
  
  // Public info always shown
  content.innerHTML = `
    <div class="child-detail">
      <div class="cd-header">
        <div class="cd-avatar-big" style="background:${child.color}">${child.name.charAt(0)}${child.name.split(' ')[1]?.charAt(0)||''}</div>
        <div class="cd-info">
          <h3>${child.name}</h3>
          <div class="cd-badges">
            <span class="child-badge badge-${child.level.toLowerCase()}">${child.level}</span>
            <span class="child-badge" style="background:#f3f4f6;color:#374151">${child.gender === 'L' ? '♂ Laki-laki' : '♀ Perempuan'}</span>
          </div>
        </div>
      </div>
      <div class="cd-rows">
        <div class="cd-row"><span>ID Anak</span><span>${child.id}</span></div>
        <div class="cd-row"><span>Usia</span><span>${child.age} tahun</span></div>
        <div class="cd-row"><span>Tingkat Pendidikan</span><span>${child.level}</span></div>
        <div class="cd-row"><span>Hobi</span><span>${child.hobby}</span></div>
        <div class="cd-row"><span>Status</span><span style="color:#059669;font-weight:700">✓ ${child.status}</span></div>
      </div>
    </div>
  `;
  
  // Lock detail for non-staff
  const isStaff = currentUser && (currentUser.role === 'admin' || currentUser.role === 'staff');
  if (isStaff) {
    locked.classList.add('hidden');
    content.innerHTML += `
      <div class="cd-rows" style="margin-top:12px">
        <div class="cd-row"><span>Nama Lengkap</span><span>${child.fullName}</span></div>
        <div class="cd-row"><span>Tahun Masuk</span><span>${child.year}</span></div>
        <div class="cd-row"><span>Catatan</span><span style="font-size:12px">${child.notes}</span></div>
      </div>
    `;
  } else {
    locked.classList.remove('hidden');
  }
  
  overlay.classList.remove('hidden');
}
function closeChildDetail() {
  document.getElementById('childDetailModal').classList.add('hidden');
}

// ===== NEWS =====
function renderNews() {
  const grid = document.getElementById('newsGrid');
  if (!grid) return;
  grid.innerHTML = newsData.map(n => `
    <div class="news-card">
      <div class="news-img">${n.icon}</div>
      <div class="news-body">
        <div class="news-date">${n.date}</div>
        <div class="news-title">${n.title}</div>
        <div class="news-excerpt">${n.excerpt}</div>
      </div>
    </div>
  `).join('');
}

// ===== FINANCE =====
function renderFinanceTable() {
  const tbody = document.getElementById('financeTableBody');
  if (!tbody) return;
  let running = 0;
  tbody.innerHTML = financeData.map(row => {
    running += row.pemasukan - row.pengeluaran;
    const saldo = running;
    const saldoColor = saldo >= 0 ? '#059669' : '#dc2626';
    return `<tr>
      <td>${row.bulan}</td>
      <td style="color:#059669;font-weight:600">Rp ${row.pemasukan.toLocaleString('id-ID')}</td>
      <td style="color:#d97706;font-weight:600">Rp ${row.pengeluaran.toLocaleString('id-ID')}</td>
      <td style="color:${saldoColor};font-weight:700">Rp ${saldo.toLocaleString('id-ID')}</td>
      <td><button class="btn-detail" onclick="showFinanceDetail('${row.bulan}')">Lihat →</button></td>
    </tr>`;
  }).join('');
}

function showFinanceDetail(bulan) {
  showToast(`Detail laporan ${bulan} sedang disiapkan. Hubungi kami untuk laporan lengkap.`);
}

function initCharts() {
  const icCtx = document.getElementById('incomeChart');
  const exCtx = document.getElementById('expenseChart');
  if (!icCtx || !exCtx) return;
  
  if (window._incomeChart) window._incomeChart.destroy();
  if (window._expenseChart) window._expenseChart.destroy();
  
  window._incomeChart = new Chart(icCtx, {
    type: 'doughnut',
    data: {
      labels: ['Donasi GBKP', 'Donasi Masyarakat', 'Hasil Pertanian', 'Usaha Lain'],
      datasets: [{ data: [45, 35, 12, 8], backgroundColor: ['#f59e0b','#10b981','#3b82f6','#8b5cf6'], borderWidth: 0, hoverOffset: 6 }]
    },
    options: { responsive: true, plugins: { legend: { position: 'bottom', labels: { font: { family: 'Plus Jakarta Sans', size: 12 }, padding: 16 } } }, cutout: '60%' }
  });
  
  window._expenseChart = new Chart(exCtx, {
    type: 'bar',
    data: {
      labels: ['Pendidikan', 'Konsumsi', 'Kesehatan', 'Operasional', 'Infrastruktur', 'Program'],
      datasets: [{ label: 'Pengeluaran (Rp juta)', data: [85, 72, 38, 32, 22, 12], backgroundColor: '#f59e0b', borderRadius: 6 }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, ticks: { callback: v => 'Rp ' + v + 'jt', font: { size: 11 } } }, x: { ticks: { font: { size: 11 } } } }
    }
  });
}

// ===== VOLUNTEER =====
function submitVolunteer() {
  const name = document.getElementById('vfName').value.trim();
  const email = document.getElementById('vfEmail').value.trim();
  const phone = document.getElementById('vfPhone').value.trim();
  const skill = document.getElementById('vfSkill').value;
  const msg = document.getElementById('vfMsg');
  
  if (!name || !email || !phone || !skill) {
    showMsg(msg, 'error', 'Mohon lengkapi semua field yang wajib diisi.');
    return;
  }
  
  volunteerHistory.unshift({ name, email, phone, skill, date: new Date().toLocaleDateString('id-ID') });
  
  document.getElementById('vfName').value = '';
  document.getElementById('vfEmail').value = '';
  document.getElementById('vfPhone').value = '';
  document.getElementById('vfMotivation').value = '';
  
  showMsg(msg, 'success', '✓ Pendaftaran berhasil! Tim kami akan menghubungi Anda dalam 1-3 hari kerja. Terima kasih atas kepedulian Anda! 🙏');
}

// ===== CONTACT =====
function submitContact() {
  const name = document.getElementById('cfName').value.trim();
  const email = document.getElementById('cfEmail').value.trim();
  const msg2 = document.getElementById('cfMessage').value.trim();
  const msg = document.getElementById('cfMsg');
  if (!name || !email || !msg2) {
    showMsg(msg, 'error', 'Mohon lengkapi nama, email, dan pesan.');
    return;
  }
  document.getElementById('cfName').value = '';
  document.getElementById('cfEmail').value = '';
  document.getElementById('cfMessage').value = '';
  showMsg(msg, 'success', '✓ Pesan berhasil dikirim! Kami akan membalas dalam 1-2 hari kerja. 🙏');
}

// ===== DASHBOARD =====
function renderDashboard() {
  const isAuth = currentUser && (currentUser.role === 'admin' || currentUser.role === 'staff');
  document.getElementById('dashboardGuest').classList.toggle('hidden', !!currentUser);
  document.getElementById('dashboardContent').classList.toggle('hidden', !currentUser);
  
  if (currentUser) {
    document.getElementById('dashUser').textContent = currentUser.name;
    
    // Render donation list
    const dl = document.getElementById('dashDonationList');
    if (donationHistory.length === 0) {
      dl.innerHTML = '<p style="font-size:13px;color:#a3a3a3;padding:8px 0">Belum ada donasi tercatat.</p>';
    } else {
      dl.innerHTML = donationHistory.slice(0, 5).map(d => `
        <div class="donation-item">
          <div>
            <div style="font-weight:600">${d.name}</div>
            <div style="font-size:12px;color:#737373">${d.program} · ${d.date}</div>
          </div>
          <div class="di-amount">Rp ${d.amount.toLocaleString('id-ID')}</div>
        </div>
      `).join('');
    }
    
    // Volunteer list
    const vl = document.getElementById('dashVolunteerList');
    if (volunteerHistory.length === 0) {
      vl.innerHTML = '<p style="font-size:13px;color:#a3a3a3;padding:8px 0">Belum ada relawan mendaftar.</p>';
    } else {
      vl.innerHTML = volunteerHistory.slice(0, 5).map(v => `
        <div class="vol-item">
          <div>
            <div style="font-weight:600">${v.name}</div>
            <div style="font-size:12px;color:#737373">${v.skill} · ${v.date}</div>
          </div>
          <span style="font-size:11px;background:#d1fae5;color:#065f46;padding:2px 8px;border-radius:99px;font-weight:700">Baru</span>
        </div>
      `).join('');
    }
  }
}

function showAdminChat() {
  showToast('Fitur manajemen pesan masuk tersedia pada versi produksi dengan backend server.');
}

function exportReport() {
  const rows = [['Bulan','Pemasukan','Pengeluaran','Saldo']];
  let running = 0;
  financeData.forEach(r => {
    running += r.pemasukan - r.pengeluaran;
    rows.push([r.bulan, r.pemasukan, r.pengeluaran, running]);
  });
  const csv = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'Laporan_Keuangan_GK_2024.csv'; a.click();
  showToast('Laporan keuangan berhasil diunduh! 📄');
}

// ===== CHAT =====
function toggleChat() {
  chatOpen = !chatOpen;
  const widget = document.getElementById('chatWidget');
  widget.classList.toggle('hidden', !chatOpen);
  document.getElementById('chatIcon').textContent = chatOpen ? '✕' : '💬';
  document.getElementById('chatBadge').classList.add('hidden');
  if (chatOpen) document.getElementById('chatInput').focus();
}

function quickMsg(text) {
  document.getElementById('chatInput').value = text;
  sendChat();
}

function sendChat() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  
  addChatMsg(text, 'user');
  input.value = '';
  
  // Typing indicator
  setTimeout(() => {
    const reply = getAutoReply(text.toLowerCase());
    addChatMsg(reply, 'bot');
  }, 800 + Math.random() * 600);
}

function addChatMsg(text, type) {
  const msgs = document.getElementById('chatMessages');
  const time = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  div.innerHTML = `<div class="chat-bubble">${text.replace(/\n/g,'<br>')}</div><div class="chat-time">${time}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function getAutoReply(text) {
  if (text.includes('donasi') || text.includes('transfer') || text.includes('bayar')) return chatResponses['donasi'];
  if (text.includes('relawan') || text.includes('volunteer') || text.includes('sukarela')) return chatResponses['relawan'];
  if (text.includes('program') || text.includes('kegiatan') || text.includes('aktivitas')) return chatResponses['program'];
  if (text.includes('lokasi') || text.includes('alamat') || text.includes('mana') || text.includes('dimana')) return chatResponses['lokasi'];
  if (text.includes('anak') || text.includes('berapa') || text.includes('jumlah')) return chatResponses['anak'];
  if (text.includes('sponsor') || text.includes('sponsorship')) return chatResponses['sponsor'];
  if (text.includes('halo') || text.includes('hai') || text.includes('hello') || text.includes('hi')) return 'Halo! 😊 Selamat datang di Panti Asuhan Gelora Kasih. Kami siap membantu Anda. Ada yang ingin ditanyakan?';
  if (text.includes('terima kasih') || text.includes('makasih')) return 'Sama-sama! Terima kasih atas kepedulian Anda terhadap anak-anak kami. Setiap kebaikan Anda sangat berarti 💛';
  if (text.includes('kontak') || text.includes('telepon') || text.includes('whatsapp')) return '📱 Hubungi kami di:\n\nWhatsApp: 0812-6078-7671\nEmail: info@gelorakasih.org\n\nJam operasional: Senin–Sabtu, 08:00–16:00 WIB';
  return 'Terima kasih atas pertanyaan Anda! 🙏 Untuk informasi lebih lanjut, silakan:\n\n• Jelajahi halaman website kami\n• Hubungi kami di 0812-6078-7671\n• Kirim email ke info@gelorakasih.org\n\nKami siap membantu!';
}

// ===== STATS ANIMATION =====
function animateStats() {
  const stats = document.querySelectorAll('.stat-num[data-target]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = parseInt(e.target.dataset.target);
        animateNumber(e.target, 0, target, 1800);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  stats.forEach(s => observer.observe(s));
}

function animateNumber(el, start, end, duration) {
  const startTime = performance.now();
  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(start + (end - start) * eased) + (el.dataset.target >= 100 ? '+' : '');
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ===== UTILS =====
function showMsg(el, type, text) {
  el.className = 'msg-box ' + type;
  el.textContent = text;
  el.classList.remove('hidden');
  if (type === 'success') setTimeout(() => el.classList.add('hidden'), 5000);
}

let toastTimeout;
function showToast(msg) {
  let toast = document.getElementById('toastNotif');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotif';
    toast.style.cssText = `position:fixed;bottom:92px;left:50%;transform:translateX(-50%) translateY(20px);background:#262626;color:#fff;padding:12px 22px;border-radius:99px;font-size:14px;font-weight:600;z-index:300;opacity:0;transition:all 0.3s cubic-bezier(0.34,1.56,0.64,1);white-space:nowrap;max-width:90vw;text-align:center;`;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, 3500);
}

// Close overlays on backdrop click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('overlay')) {
    e.target.classList.add('hidden');
  }
});

// Keyboard shortcut
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.overlay').forEach(o => o.classList.add('hidden'));
  }
});
