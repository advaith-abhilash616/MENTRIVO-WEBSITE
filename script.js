/* ===== MENTRIVO - script.js ===== */

// ===== CONSTANTS =====
const UPI_ID = 'advaithabhilash616@okicici';
const WHATSAPP_NUMBER = '919747621184'; // REPLACE with your actual number
const CONTACT_EMAIL = 'mentrivo@gmail.com';       // REPLACE with actual email

const MENTORS = [
  {
    id: 1,
    name: 'Rajan KS',
    initials: 'RK',
    photo: 'photos/rajan-ks.jpg',
    field: 'banking',
    fieldLabel: 'Banking',
    title: 'Bank Manager – State Bank of India (Retd.)',
    experience: 36,
    specialty: 'Branch administration, retail banking services, loan portfolio supervision, customer relationship growth, and regulatory banking operations.',
    tags: ['SBI Banking', 'Branch Leadership', 'Retail Loans'],
    price: 299,
    rating: '4.9',
    sessions: 82,
    avatarGrad: 'linear-gradient(135deg,#10B981,#067a56)',
},
{
    id: 2,
    name: 'Krishnan K',
    initials: 'KK',
    photo: 'photos/krishnan-k.jpg',
    field: 'banking',
    fieldLabel: 'Banking',
    title: 'Bank Manager – Canara Bank (Retd.)',
    experience: 32,
    specialty: 'Deposit growth strategy, branch operations, SME customer handling, staff supervision, and service quality management.',
    tags: ['Canara Bank', 'SME Banking', 'Branch Ops'],
    price: 299,
    rating: '4.8',
    sessions: 64,
    avatarGrad: 'linear-gradient(135deg,#2E7D5E,#1a5c40)',
},
{
    id: 3,
    name: 'Rugmini Devi',
    initials: 'RD',
    photo: 'photos/rugmini-devi.jpg',
    field: 'banking',
    fieldLabel: 'Banking',
    title: 'Officer – Punjab National Bank (Retd.)',
    experience: 28,
    specialty: 'Customer service operations, account management, documentation processing, banking compliance, and relationship support services.',
    tags: ['PNB Officer', 'Account Services', 'Customer Care'],
    price: 299,
    rating: '4.7',
    sessions: 51,
    avatarGrad: 'linear-gradient(135deg,#8B5CF6,#5b3bb5)',
},
{
    id: 4,
    name: 'Krishnan M',
    initials: 'KM',
    photo: 'photos/krishnan-m.jpg',
    field: 'banking',
    fieldLabel: 'Banking',
    title: 'Regional Manager – Canara Bank (Retd.)',
    experience: 36,
    specialty: 'Multi-branch leadership, regional business growth, operational governance, performance mentoring, and strategic banking management.',
    tags: ['Regional Head', 'Growth Strategy', 'Leadership'],
    price: 299,
    rating: '4.8',
    sessions: 43,
    avatarGrad: 'linear-gradient(135deg,#E05858,#b03030)',
},
{
    id: 5,
    name: 'Anandan KS',
    initials: 'AK',
    photo: 'photos/anandan-ks.jpg',
    field: 'banking',
    fieldLabel: 'Banking',
    title: 'Bank Manager – Union Bank (Retd.)',
    experience: 35,
    specialty: 'Branch profitability management, customer acquisition, lending services, team development, and efficient day-to-day banking operations.',
    tags: ['Union Bank', 'Profitability', 'Team Management'],
    price: 299,
    rating: '4.6',
    sessions: 38,
    avatarGrad: 'linear-gradient(135deg,#0891B2,#065a78)',
  },
  {
    id: 6,
    name: 'Leelavathy K',
    initials: 'LK',
    photo: 'photos/leelavathy-k.jpg',
    field: 'engineering',
    fieldLabel: 'Engineering',
    title: 'Station Engineer – All India Radio & Doordarshan (Retd.)',
    experience: 36,
    specialty: 'Broadcast transmission systems, studio engineering operations, signal quality management, technical maintenance, and live audio-visual infrastructure support for national media networks.',
    tags: ['Broadcast Tech', 'Signal Ops', 'AIR & DD'],
    price: 299,
    rating: '4.9',
    sessions: 77,
    avatarGrad: 'linear-gradient(135deg,#F59E0B,#b07000)',
  },
  {
    id: 7,
    name: 'Denny John',
    initials: 'DJ',
    photo: 'photos/denny-john.jpg',
    field: 'engineering',
    fieldLabel: 'Engineering',
    title: 'Chief Engineer – Hospitality Sector (Retd.)',
    experience: 32,
    specialty: 'Hotel engineering systems, facility maintenance, HVAC operations, energy management, renovation project supervision, and technical team leadership.',
    tags: ['Hotel Engineering', 'Facility Ops', 'HVAC Systems'],
    price: 299,
    rating: '4.7',
    sessions: 59,
    avatarGrad: 'linear-gradient(135deg,#10B981,#067a56)',
  },
  {
    id: 8,
    name: 'Pradeep',
    initials: 'PR',
    photo: 'photos/pradeep.jpg',
    field: 'engineering',
    fieldLabel: 'Engineering',
    title: 'Chief Engineer – Hospitality Sector (Retd.)',
    experience: 28,
    specialty: 'Hotel technical operations, preventive maintenance, HVAC systems management, utility optimisation, infrastructure upgrades, and engineering team supervision.',
    tags: ['Chief Engineer', 'Hotel Systems', 'Maintenance'], 
    price: 299,
    rating: '4.8',
    sessions: 48,
    avatarGrad: 'linear-gradient(135deg,#6366F1,#3d40c7)',
  },
  {
    id: 9,
    name: 'Deepin K Soman',
    initials: 'DS',
    photo: 'photos/deepin-k-soman.jpg',
    field: 'engineering',
    fieldLabel: 'Engineering',
    title: 'Chief Engineer – Hospitality Sector (Retd,)',
    experience: 20,
    specialty: 'Building services management, hotel plant operations, fire and safety systems, asset upkeep planning, and technical support for seamless guest operations.',
    tags: ['Building Systems', 'Safety Ops', 'Asset Care'],
    price: 299,
    rating: '5.0',
    sessions: 35,
    avatarGrad: 'linear-gradient(135deg,#EC4899,#a01060)',
  },
  {
    id: 10,
    name: 'Abhilash Kuttan',
    initials: 'AK',
    photo: 'photos/abhilash-kuttan.jpg',
    field: 'hotel',
    fieldLabel: 'Hotel Management',
    title: 'Executive Chef – 5-Star Hotels (Retd.)',
    experience: 28,
    specialty: 'Over two decades of experience across luxury resorts and premium hotels, specialising in continental cuisine, restaurant menu engineering, team leadership, kitchen operations, and mentoring next-generation chefs.',
    tags: ['Continental Cuisine', 'Luxury Hotels', 'Chef Mentorship'],
    price: 299,
    rating: '4.9',
    sessions: 55,
    avatarGrad: 'linear-gradient(135deg,#C9A84C,#8a6020)',
  },
  {
    id: 11,
    name: 'Biju Sathyapalan',
    initials: 'BS',
    photo: 'photos/biju-sathyapalan.jpg',
    field: 'hotel',
    fieldLabel: 'Hotel Management',
    title: 'Chef de Cuisine (Retd.)',
    experience: 25,
    specialty: 'Menu planning, kitchen operations, food quality control, team supervision, and creative culinary execution.',
tags: ['Kitchen Ops', 'Menu Planning', 'Food Quality'],
    price: 299,
    rating: '4.8',
    sessions: 62,
    avatarGrad: 'linear-gradient(135deg,#8B5CF6,#5b3bb5)',
  },
  {
    id: 12,
    name: 'Dinesh Lal',
    initials: 'DL',
    photo: 'photos/dinesh-lal.jpg',
    field: 'hotel',
    fieldLabel: 'Hotel Management',
    title: 'Senior Executive Sous Chef (Retd.)',
    experience: 27,
    specialty: 'Advanced kitchen operations, large-scale food & beverage management, banquet execution, quality control, staff training, and leading culinary teams in premium hospitality environments.',
    tags: ['Executive Sous Chef', 'Kitchen Leadership', 'Staff Training'],
    price: 299,
    rating: '4.7',
    sessions: 47,
    avatarGrad: 'linear-gradient(135deg,#0891B2,#065a78)',
  },
  {
    id: 13,
    name: 'Santhosh Lobo',
    initials: 'SL',
    photo: 'photos/santhosh-lobo.jpg',
    field: 'hotel',
    fieldLabel: 'Hotel Management',
    title: 'F&B Manager',
    experience: 28,
    specialty: 'Expert in food & beverage operations, guest service excellence, banquet coordination, outlet management, staff supervision, and revenue-focused hospitality service delivery.',
    tags: ['F&B Ops', 'Guest Service', 'Banquet Mgmt'],
    price: 299,
    rating: '4.8',
    sessions: 62,
    avatarGrad: 'linear-gradient(135deg,#8B5CF6,#5b3bb5)',
  },
  {
    id: 14,
    name: 'Radheesh Nair',
    initials: 'RN',
    photo: 'photos/radheesh-nair.jpg',
    field: 'hotel',
    fieldLabel: 'Hotel Management',
    title: 'Executive Chef (Retd.)',
    experience: 30,
    specialty: 'Expert in luxury kitchen operations, multi-cuisine production, banquet management, food quality assurance, team leadership, and delivering high-standard guest dining experiences.',
tags: ['Executive Chef', 'Banquet Ops', 'Luxury Hospitality'],
    price: 299,
    rating: '4.6',
    sessions: 39,
    avatarGrad: 'linear-gradient(135deg,#E05858,#b03030)',
  },
  {
    id: 15,
    name: 'Regimon Puthezathu',
    initials: 'RP',
    photo: 'photos/regimon-puthezathu.jpg',
    field: 'hotel',
    fieldLabel: 'Hotel Management',
    title: 'Master Chef (Retd.)',
    experience: 22,
    specialty: 'Specialist in signature dish creation, advanced culinary techniques, kitchen leadership, recipe innovation, live cooking mentorship, and delivering premium fine-dining experiences.',
tags: ['Master Chef', 'Recipe Innovation', 'Fine Dining'],
    price: 299,
    rating: '4.8',
    sessions: 53,
    avatarGrad: 'linear-gradient(135deg,#10B981,#067a56)',
  },
  {
    id: 16,
    name: 'Mathai Thomas',
    initials: 'MT',
    photo: 'photos/mathai-thomas.jpg',
    field: 'hotel',
    fieldLabel: 'Hotel Management',
    title: 'Executive Chef (Retd.)',
    experience: 36,
    specialty: 'Specialised in heritage recipe development, high-volume buffet production, kitchen cost optimisation, hygiene compliance, and mentoring culinary teams to maintain consistent premium standards.',
    tags: ['Buffet Strategy', 'Cost Control', 'Culinary Mentorship'],
    price: 299,
    rating: '4.7',
    sessions: 47,
    avatarGrad: 'linear-gradient(135deg,#0891B2,#065a78)',
},
  {
    id: 17,
    name: 'Rhynold.',
    initials: 'RN',
    field: 'business',
    fieldLabel: 'Business Management',
    title: 'General Manager (Retd.)',
    experience: 32,
    specialty: 'Operations strategy, supply chain, and business process optimization for MSMEs.',
    tags: ['Operations', 'Supply Chain', 'Strategy'],
    price: 299,
    rating: '4.9',
    sessions: 71,
    photo: 'photos/rhynold.jpg',
    avatarGrad: 'linear-gradient(135deg,#C9A84C,#8a6020)',
  },
  {
    id: 18,
    name: 'C Ramanunni Nair',
    initials: 'CR',
    photo: 'photos/c-ramanunni-nair.jpg',
    field: 'business',
    fieldLabel: 'Business Management',
    title: 'General Manager',
    experience: 25,
    specialty: 'Business operations leadership, team coordination, service quality improvement, departmental planning, and revenue-focused management execution.',
    tags: ['General Manager', 'Operations', 'Leadership'],
    price: 299,
    rating: '4.8',
    sessions: 65,
    avatarGrad: 'linear-gradient(135deg,#EC4899,#a01060)',
},
{
    id: 19,
    name: 'Swaroop',
    initials: 'SW',
    photo: 'photos/swaroop.jpg',
    field: 'business',
    fieldLabel: 'Business Management',
    title: 'HR Manager',
    experience: 25,
    specialty: 'Talent acquisition, employee engagement, workforce planning, conflict resolution, and people-first organisational development.',
    tags: ['HR Manager', 'Talent Growth', 'People Ops'],
    price: 299,
    rating: '4.9',
    sessions: 58,
    avatarGrad: 'linear-gradient(135deg,#6366F1,#3d40c7)',
},
{
    id: 20,
    name: 'Shibu Thomas Kuruvilla',
    initials: 'ST',
    photo: 'photos/shibu-thomas-kuruvilla.jpg',
    field: 'business',
    fieldLabel: 'Business Management',
    title: 'General Manager',
    experience: 24,
    specialty: 'Strategic planning, daily operations control, customer satisfaction management, process optimisation, and team performance leadership.',
    tags: ['Strategy', 'Operations Head', 'Performance'],
    price: 299,
    rating: '4.7',
    sessions: 44,
    avatarGrad: 'linear-gradient(135deg,#F59E0B,#b07000)',
},
{
    id: 21,
    name: 'Ayyappan Kutty',
    initials: 'AK',
    photo: 'photos/ayyappan-kutty.jpg',
    field: 'business',
    fieldLabel: 'Business Management',
    title: 'General Manager',
    experience: 23,
    specialty: 'Business unit supervision, budgeting support, staff leadership, workflow efficiency, and operational excellence across departments.',
    tags: ['GM', 'Business Ops', 'Efficiency'],
    price: 299,
    rating: '4.8',
    sessions: 50,
    avatarGrad: 'linear-gradient(135deg,#14B8A6,#0c6e68)',
},
{
    id: 22,
    name: 'Ratheesh Kumar K',
    initials: 'RK',
    photo: 'photos/ratheesh-kumar-k.jpg',
    field: 'business',
    fieldLabel: 'Business Management',
    title: 'HR Manager',
    experience: 26,
    specialty: 'Recruitment systems, employee relations, training programs, performance reviews, and strengthening workplace culture through effective HR practices.',
    tags: ['HR Strategy', 'Recruitment', 'Work Culture'],
    price: 299,
    rating: '4.8',
    sessions: 53,
    avatarGrad: 'linear-gradient(135deg,#8B5CF6,#5b3bb5)',
},
];

// ===== NAVBAR SCROLL =====
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  // Hamburger
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // Active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === currentPage) a.classList.add('active');
  });

  // Float contact widget
  initFloatWidget();

  // Page-specific inits
  if (document.querySelector('.mentors-full-grid')) initMentorsPage();
  if (document.querySelector('.mentors-preview-grid')) renderFeaturedMentors();
  if (document.querySelector('#contactForm')) initContactForm();
  if (document.querySelector('#bookingModal')) initBookingModal();
});

// ===== FLOATING WIDGET =====
function initFloatWidget() {
  const btn = document.querySelector('.float-toggle');
  const opts = document.querySelector('.float-options');
  if (!btn || !opts) return;
  btn.addEventListener('click', () => opts.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (!e.target.closest('.float-contact')) opts.classList.remove('open');
  });
}

// ===== RENDER MENTOR CARD HTML =====
function mentorAvatarHTML(mentor) {
  return `
    <div class="mentor-avatar" style="background:${mentor.avatarGrad}">
      <img
        src="${mentor.photo}"
        alt="${mentor.name}"
        class="mentor-avatar-img"
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
      />
      <span class="mentor-avatar-fallback" style="display:none">${mentor.initials}</span>
    </div>`;
}

function renderMentorCard(mentor, showBookBtn = true) {
  return `
    <div class="mentor-card" data-field="${mentor.field}">
      <div class="mentor-card-header">
        ${mentorAvatarHTML(mentor)}
        <div class="mentor-info">
          <div class="mentor-name">${mentor.name}</div>
          <div class="mentor-role">${mentor.fieldLabel}</div>
        </div>
        <div class="mentor-badge">${mentor.experience} yrs industry exp</div>
      </div>
      <div class="mentor-card-body">
        <div class="mentor-exp">
          <span class="mentor-exp-icon">🏛</span>
          <span class="mentor-exp-text">${mentor.title}</span>
        </div>
        <p class="mentor-specialty">${mentor.specialty}</p>
        <div class="mentor-tags">${mentor.tags.map(t=>`<span class="mentor-tag">${t}</span>`).join('')}</div>
      </div>
      <div class="mentor-card-footer">
        <div>
          <span class="mentor-price">₹${mentor.price}<span class="mentor-price-sub"> / session</span></span>
        </div>
        ${showBookBtn ? `<button class="btn btn-primary btn-sm" onclick="openBooking(${mentor.id})">Book Now</button>` : ''}
      </div>
    </div>`;
}

// ===== FEATURED MENTORS (HOME) =====
function renderFeaturedMentors() {
  const grid = document.querySelector('.mentors-preview-grid');
  if (!grid) return;
  // Show 3 featured mentors (one from each field)
  const featured = [MENTORS[0], MENTORS[9], MENTORS[17]];
  grid.innerHTML = featured.map(m => renderMentorCard(m)).join('');
}

// ===== MENTORS PAGE =====
function initMentorsPage() {
  const grid = document.querySelector('.mentors-full-grid');
  if (!grid) return;

  function renderAll(filter = 'all') {
    const filtered = filter === 'all' ? MENTORS : MENTORS.filter(m => m.field === filter);
    grid.innerHTML = filtered.map(m => renderMentorCard(m)).join('');
  }
  renderAll();

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderAll(btn.dataset.filter);
    });
  });
}

// ===== BOOKING MODAL =====
let currentMentorId = null;
let bookingData = {};

function openBooking(mentorId) {
  currentMentorId = mentorId;
  bookingData = {};
  const mentor = MENTORS.find(m => m.id === mentorId);
  if (!mentor) return;

  const modal = document.querySelector('#bookingModal');
  if (!modal) return;

  // Set mentor info in modal header
  modal.querySelector('.modal-mentor-name').textContent = mentor.name;
  modal.querySelector('.modal-mentor-role').textContent = mentor.title;
  modal.querySelector('.payment-amount').textContent = `₹${mentor.price}`;

  // Reset steps
  goToStep(1);

  modal.closest('.modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeBooking() {
  document.querySelector('.modal-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

function goToStep(step) {
  document.querySelectorAll('.form-section').forEach((s, i) => {
    s.classList.toggle('active', i + 1 === step);
  });
  document.querySelectorAll('.modal-step').forEach((s, i) => {
    s.classList.remove('active', 'done');
    if (i + 1 === step) s.classList.add('active');
    if (i + 1 < step) s.classList.add('done');
  });
}

function initBookingModal() {
  // Close on overlay click
  document.querySelector('.modal-overlay')?.addEventListener('click', function(e) {
    if (e.target === this) closeBooking();
  });

  // Date selection
  document.querySelectorAll('.date-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.date-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      bookingData.date = btn.dataset.date;
    });
  });

  // Slot selection
  document.querySelectorAll('.slot-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      bookingData.slot = btn.dataset.slot;
    });
  });

  // Step 1 → 2
  document.querySelector('#step1Next')?.addEventListener('click', () => {
    const form = document.querySelector('#bookingForm1');
    if (!validateStep1(form)) return;
    bookingData.name = form.querySelector('[name="fullName"]').value;
    bookingData.email = form.querySelector('[name="email"]').value;
    bookingData.phone = form.querySelector('[name="phone"]').value;
    bookingData.profession = form.querySelector('[name="profession"]').value;
    bookingData.experience = form.querySelector('[name="yearsExp"]').value;
    bookingData.goal = form.querySelector('[name="goal"]').value;
    bookingData.challenge = form.querySelector('[name="challenge"]').value;
    goToStep(2);
  });

  // Step 2 → 3
  document.querySelector('#step2Next')?.addEventListener('click', () => {
    if (!bookingData.date) { alert('Please select a date.'); return; }
    if (!bookingData.slot) { alert('Please select a session slot.'); return; }
    goToStep(3);
    // Show booking summary in payment step
    renderPaymentSummary();
  });

  document.querySelector('#step2Back')?.addEventListener('click', () => goToStep(1));

  // Step 3 back
  document.querySelector('#step3Back')?.addEventListener('click', () => goToStep(2));

  // Confirm payment
  document.querySelector('#confirmPayment')?.addEventListener('click', () => {
    submitBooking();
  });
}

function validateStep1(form) {
  const required = ['fullName', 'email', 'phone', 'profession', 'yearsExp'];
  for (const name of required) {
    const el = form.querySelector(`[name="${name}"]`);
    if (!el || !el.value.trim()) {
      el?.focus();
      el?.style && (el.style.borderColor = 'var(--error)');
      setTimeout(() => el && (el.style.borderColor = ''), 2000);
      return false;
    }
  }
  return true;
}

function renderPaymentSummary() {
  const mentor = MENTORS.find(m => m.id === currentMentorId);
  if (!mentor) return;
  const summary = document.querySelector('#paymentSummary');
  if (!summary) return;
  summary.innerHTML = `
    <div style="font-size:0.85rem;color:var(--text-light);line-height:1.9">
      <strong style="color:var(--navy);">Booking Summary</strong><br>
      👤 <strong>${bookingData.name}</strong><br>
      🎓 Mentor: <strong>${mentor.name}</strong><br>
      📅 Date: <strong>${bookingData.date}</strong><br>
      🕐 Session: <strong>${bookingData.slot}</strong><br>
      📞 ${bookingData.phone} &nbsp;|&nbsp; ✉ ${bookingData.email}
    </div>`;
}

function submitBooking() {
  const mentor = MENTORS.find(m => m.id === currentMentorId);
  if (!mentor) return;

  // Show success screen
  goToStep(4);

  const successDetails = document.querySelector('#successDetails');
  if (successDetails) {
    successDetails.innerHTML = `
      Hi <strong>${bookingData.name}</strong>, your mentorship session with <strong>${mentor.name}</strong> 
      on <strong>${bookingData.date}</strong> (${bookingData.slot}) has been booked!<br><br>
      A confirmation will be sent to <strong>${bookingData.email}</strong> and <strong>${bookingData.phone}</strong> once your payment is verified.`;
  }

  // Open WhatsApp notification to mentor admin
  const msg = encodeURIComponent(
    `🎉 *New Mentrivo Booking!*\n\n` +
    `👤 *Client:* ${bookingData.name}\n` +
    `📧 *Email:* ${bookingData.email}\n` +
    `📱 *Phone:* ${bookingData.phone}\n` +
    `💼 *Profession:* ${bookingData.profession} (${bookingData.experience} yrs)\n` +
    `🎓 *Mentor:* ${mentor.name} (${mentor.fieldLabel})\n` +
    `📅 *Date:* ${bookingData.date}\n` +
    `⏰ *Slot:* ${bookingData.slot}\n` +
    `💰 *Amount:* ₹${mentor.price}\n` +
    `🎯 *Goal:* ${bookingData.goal || 'Not specified'}\n\n` +
    `Please verify payment and send session link.`
  );
  setTimeout(() => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
  }, 800);
}

// ===== CONTACT FORM =====
function initContactForm() {
  const form = document.querySelector('#contactForm');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = form.querySelector('[name="name"]').value;
    const email = form.querySelector('[name="email"]').value;
    const subject = form.querySelector('[name="subject"]').value;
    const message = form.querySelector('[name="message"]').value;

    const waMsg = encodeURIComponent(
      `📬 *Mentrivo Contact Enquiry*\n\n` +
      `👤 Name: ${name}\n📧 Email: ${email}\n📝 Subject: ${subject}\n\n💬 Message: ${message}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`, '_blank');

    const btn = form.querySelector('[type="submit"]');
    btn.textContent = '✅ Message Sent!';
    btn.disabled = true;
    setTimeout(() => { btn.textContent = 'Send Message'; btn.disabled = false; form.reset(); }, 3000);
  });
}

// ===== GENERATE NEXT 7 DATES FOR BOOKING =====
function generateNextDates() {
  const container = document.querySelector('.date-grid');
  if (!container) return;
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const today = new Date();
  container.innerHTML = '';
  for (let i = 1; i <= 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const label = `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
    const val = label;
    const btn = document.createElement('button');
    btn.className = 'date-btn';
    btn.dataset.date = val;
    btn.innerHTML = `<strong>${days[d.getDay()]}</strong><br>${d.getDate()} ${months[d.getMonth()]}`;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.date-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      bookingData.date = val;
    });
    container.appendChild(btn);
  }
}

document.addEventListener('DOMContentLoaded', generateNextDates);