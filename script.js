// Initialize Lucide Icons
lucide.createIcons();

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// EmailJS configuration (Dual Template: Email Masuk vs Email Balasan Otomatis)
const EMAILJS_CONFIG = {
  publicKey: 'UUVQRTvrnKfKlTf_o',
  serviceId: 'service_5nimibm',
  // Template 1: Email MASUK (notifikasi pesan baru ke pemilik)
  ownerTemplateId: 'template_mu5whj5',
  // Template 2: Email BALASAN OTOMATIS (auto-reply ke email pengirim)
  // Buat template baru di EmailJS lalu ganti placeholder di bawah ini.
  autoReplyTemplateId: 'YOUR_AUTO_REPLY_TEMPLATE_ID',
  ownerName: 'JoeDev (Abdul Aziz)',
  ownerEmail: 'ajoebakar12@gmail.com'
};

const isOwnerTemplateConfigured =
  typeof window.emailjs !== 'undefined' &&
  EMAILJS_CONFIG.publicKey && !EMAILJS_CONFIG.publicKey.startsWith('YOUR_') &&
  EMAILJS_CONFIG.serviceId && !EMAILJS_CONFIG.serviceId.startsWith('YOUR_') &&
  EMAILJS_CONFIG.ownerTemplateId && !EMAILJS_CONFIG.ownerTemplateId.startsWith('YOUR_');

const isAutoReplyConfigured =
  EMAILJS_CONFIG.autoReplyTemplateId &&
  !EMAILJS_CONFIG.autoReplyTemplateId.startsWith('YOUR_');

if (isOwnerTemplateConfigured) {
  emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
}

// Contact form sends directly through EmailJS (dual-template).
const contactForm = document.getElementById('portfolioContactForm');
const formNotice = document.getElementById('formNotice');
const submitBtn = document.getElementById('submitBtn');
const submitBtnText = submitBtn.querySelector('span');
const submitSpinner = document.getElementById('submitSpinner');
const submitIcon = submitBtn.querySelector('[data-lucide="send"]');
const serviceSelect = document.getElementById('serviceType');
const otherServiceField = document.getElementById('otherServiceField');
const otherServiceInput = document.getElementById('otherService');

const sanitizeErrorMessage = (error) => {
  const rawMessage = error && typeof error === 'object'
    ? error.text || error.message
    : error;
  return [
    EMAILJS_CONFIG.publicKey,
    EMAILJS_CONFIG.serviceId,
    EMAILJS_CONFIG.ownerTemplateId,
    EMAILJS_CONFIG.autoReplyTemplateId
  ].reduce(
    (text, secret) => (secret ? text.split(secret).join('[redacted]') : text),
    String(rawMessage || 'Unknown EmailJS error')
  ).slice(0, 300);
};

const getSendFailureMessage = (error) => {
  const reason = sanitizeErrorMessage(error);

  if (/public key/i.test(reason)) {
    return 'Pesan tidak dapat dikirim: Public Key EmailJS ditolak. Periksa kembali Public Key di dashboard EmailJS.';
  }
  if (/network|failed to fetch|fetch failed|load failed|internet|offline|connection|koneksi|ECONN|ENOTFOUND|ETIMEDOUT/i.test(reason)) {
    return 'Pesan tidak dapat dikirim, periksa koneksi Anda.';
  }

  return `Pesan tidak dapat dikirim. Penyebab: ${reason}`;
};

// Payload 1: Email MASUK (dikirim ke pemilik: ajoebakar12@gmail.com)
const buildOwnerPayload = ({ name, email, service, otherService, selectedService, message, sentAt }) => ({
  email_type: 'EMAIL_MASUK_PEMILIK',
  subject: `[JoeDev Portfolio] Pesan Baru dari ${name} — ${selectedService}`,
  to_name: EMAILJS_CONFIG.ownerName,
  to_email: EMAILJS_CONFIG.ownerEmail,
  from_name: name,
  from_email: email,       // Pastikan tampil di isi email masuk
  sender_email: email,     // Alias variabel umum di EmailJS
  user_email: email,       // Alias variabel umum di EmailJS
  email: email,            // Alias variabel umum di EmailJS
  reply_to: email,         // Supaya tombol Reply langsung membalas ke pengirim
  service_type: selectedService, // Menampilkan layanan lengkap (termasuk jika pilih "Lainnya")
  service_category: service,
  service_name: selectedService,
  selected_service: selectedService,
  other_service: service === 'Lainnya' ? otherService : '-',
  message: message,
  sent_at: sentAt
});

// Payload 2: Email BALASAN OTOMATIS (dikirim ke pengirim)
const buildAutoReplyPayload = ({ name, email, service, otherService, selectedService, message, sentAt }) => ({
  email_type: 'EMAIL_BALASAN_PENGIRIM',
  subject: `Terima kasih telah menghubungi ${EMAILJS_CONFIG.ownerName} — ${selectedService}`,
  to_name: name,
  to_email: email,         // Wajib dipakai di field "To Email" template auto-reply
  from_name: EMAILJS_CONFIG.ownerName,
  from_email: EMAILJS_CONFIG.ownerEmail,
  reply_to: EMAILJS_CONFIG.ownerEmail,
  service_type: selectedService,
  service_category: service,
  service_name: selectedService,
  selected_service: selectedService,
  other_service: service === 'Lainnya' ? otherService : '-',
  message_summary: message,
  owner_name: EMAILJS_CONFIG.ownerName,
  owner_email: EMAILJS_CONFIG.ownerEmail,
  sent_at: sentAt
});

const setOtherServiceVisibility = () => {
  const showOtherService = serviceSelect.value === 'Lainnya';
  otherServiceField.classList.toggle('max-h-0', !showOtherService);
  otherServiceField.classList.toggle('opacity-0', !showOtherService);
  otherServiceField.classList.toggle('scale-[0.98]', !showOtherService);
  otherServiceField.classList.toggle('pointer-events-none', !showOtherService);
  otherServiceField.classList.toggle('max-h-24', showOtherService);
  otherServiceField.classList.toggle('opacity-100', showOtherService);
  otherServiceField.classList.toggle('scale-100', showOtherService);
  otherServiceField.classList.toggle('pointer-events-auto', showOtherService);
  otherServiceField.setAttribute('aria-hidden', String(!showOtherService));
  otherServiceInput.required = showOtherService;
  otherServiceInput.setAttribute('aria-required', String(showOtherService));

  if (!showOtherService) {
    otherServiceInput.value = '';
    otherServiceInput.setCustomValidity('');
  }
};

serviceSelect.addEventListener('change', setOtherServiceVisibility);
setOtherServiceVisibility();

[
  document.getElementById('userName'),
  document.getElementById('userEmail'),
  otherServiceInput,
  document.getElementById('userMessage')
].forEach((input) => {
  input.addEventListener('input', () => input.setCustomValidity(''));
});

const gmailInput = document.getElementById('userEmail');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('userName').value.trim();
  const email = document.getElementById('userEmail').value.trim();
  const service = serviceSelect.value;
  const otherService = otherServiceInput.value.trim();
  const message = document.getElementById('userMessage').value.trim();

  document.getElementById('userName').setCustomValidity(name ? '' : 'Nama Lengkap tidak boleh kosong.');
  const isGmailAddress = /^[a-zA-Z0-9._%+-]+@(gmail\.com|googlemail\.com)$/i.test(email);
  gmailInput.setCustomValidity(
    !email
      ? 'Alamat Gmail tidak boleh kosong.'
      : !isGmailAddress
        ? 'Gunakan alamat Gmail, misalnya nama@gmail.com.'
        : ''
  );
  if (service === 'Lainnya') {
    otherServiceInput.setCustomValidity(otherService ? '' : 'Layanan Lainnya wajib diisi.');
  }
  document.getElementById('userMessage').setCustomValidity(message ? '' : 'Ceritakan Proyek Anda tidak boleh kosong.');

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    formNotice.textContent = 'Mohon lengkapi semua informasi yang wajib diisi dengan benar.';
    formNotice.className = 'text-xs text-red-300 text-center';
    return;
  }

  if (!isOwnerTemplateConfigured) {
    formNotice.textContent = 'Form belum siap: konfigurasi EmailJS masih perlu dilengkapi.';
    formNotice.className = 'text-xs text-red-300 text-center';
    console.error('EmailJS is not configured:', 'SDK or configuration is missing.');
    return;
  }

  const selectedService = service === 'Lainnya' && otherService
    ? `Lainnya — ${otherService}`
    : service;

  const sentAt = new Date().toLocaleString('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  const payloadData = { name, email, service, otherService, selectedService, message, sentAt };

  submitBtn.disabled = true;
  contactForm.setAttribute('aria-busy', 'true');
  submitBtn.classList.add('opacity-70', 'cursor-not-allowed');
  submitBtnText.textContent = 'Mengirim...';
  submitSpinner.classList.remove('hidden');
  submitIcon.classList.add('hidden');
  formNotice.textContent = 'Mengirim pesan dan mengecek balasan otomatis...';
  formNotice.className = 'text-xs text-sand-400 text-center';

  let ownerStatus = 'failed';
  let ownerError = '';
  let replyError = '';

  try {
    // 1. Kirim Email MASUK ke pemilik (ajoebakar12@gmail.com)
    const ownerPromise = emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.ownerTemplateId,
      buildOwnerPayload(payloadData)
    );

    // 2. Kirim Email BALASAN OTOMATIS ke pengirim (template terpisah)
    const replyPromise = isAutoReplyConfigured
      ? emailjs.send(
          EMAILJS_CONFIG.serviceId,
          EMAILJS_CONFIG.autoReplyTemplateId,
          buildAutoReplyPayload(payloadData)
        )
      : Promise.resolve({ skipped: true });

    const [ownerResult, replyResult] = await Promise.allSettled([ownerPromise, replyPromise]);

    if (ownerResult.status === 'fulfilled') {
      if (ownerResult.value && ownerResult.value.status >= 400) {
        ownerError = `EmailJS HTTP ${ownerResult.value.status}: ${ownerResult.value.text || 'Request failed'}`;
      } else {
        ownerStatus = 'sent';
      }
    } else {
      ownerError = sanitizeErrorMessage(ownerResult.reason);
      console.error('Owner email send failed:', ownerError);
    }

    if (isAutoReplyConfigured) {
      if (replyResult.status === 'fulfilled') {
        if (replyResult.value && replyResult.value.status >= 400) {
          replyError = `EmailJS HTTP ${replyResult.value.status}: ${replyResult.value.text || 'Request failed'}`;
        }
      } else {
        replyError = sanitizeErrorMessage(replyResult.reason);
        console.error('Auto-reply email send failed:', replyError);
      }
    }

    if (ownerStatus === 'sent') {
      contactForm.reset();
      setOtherServiceVisibility();
      formNotice.textContent = 'Pesan berhasil dikirim.';
      formNotice.className = 'text-xs text-emerald-300 text-center';
    } else {
      formNotice.textContent = getSendFailureMessage(ownerError);
      formNotice.className = 'text-xs text-red-300 text-center';
    }
  } catch (error) {
    ownerError = sanitizeErrorMessage(error);
    console.error('EmailJS unexpected error:', ownerError);
    formNotice.textContent = getSendFailureMessage(ownerError);
    formNotice.className = 'text-xs text-red-300 text-center';
  } finally {
    submitBtn.disabled = false;
    contactForm.setAttribute('aria-busy', 'false');
    submitBtn.classList.remove('opacity-70', 'cursor-not-allowed');
    submitBtnText.textContent = 'Kirim Pesan';
    submitSpinner.classList.add('hidden');
    submitIcon.classList.remove('hidden');
  }
});

// Projects Modal Data & Open/Close
const projectsData = {
  maisonCoffee: {
    title: 'Maison Coffee',
    category: 'Web Design & Development',
    description: 'Website coffee shop dengan tampilan modern dan minimalis untuk memperkenalkan produk, informasi bisnis, serta pengalaman pelanggan.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=85',
    alt: 'Suasana kafe modern dan secangkir kopi',
    technologies: ['HTML', 'CSS', 'JavaScript']
  },
  creativeStudio: {
    title: 'Creative Studio',
    category: 'Landing Page Design',
    description: 'Konsep landing page untuk agensi kreatif dengan desain visual yang menarik, struktur informasi yang jelas, dan tampilan responsif.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85',
    alt: 'Ruang kerja kreatif modern',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Figma']
  },
  taskFlow: {
    title: 'TaskFlow Dashboard',
    category: 'UI/UX Design',
    description: 'Konsep desain dashboard untuk membantu pengguna mengelola aktivitas, memantau progres pekerjaan, dan mengatur tugas melalui antarmuka yang sederhana.',
    image: 'assets/project-dashboard.svg',
    alt: 'Pratinjau dashboard TaskFlow untuk pengelolaan tugas',
    technologies: ['Figma']
  }
};

const projectModal = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');

function openProjectModal(id) {
  const project = projectsData[id];
  if (!project) {
    console.error(`Project data not found: ${id}`);
    return;
  }

  modalContent.innerHTML = `
    <span class="inline-flex px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-xs uppercase tracking-widest text-accent font-semibold">Proyek Konsep</span>
    <h3 class="font-syne text-2xl sm:text-3xl font-bold text-sand-50 mt-4 mb-4">${project.title}</h3>
    <img src="${project.image}" alt="${project.alt}" class="w-full aspect-video object-cover rounded-2xl mb-5" />
    <p class="text-xs uppercase tracking-widest text-accent font-semibold mb-2">${project.category}</p>
    <p class="text-sand-300 text-sm leading-relaxed mb-6 font-light">${project.description}</p>

    <div class="mb-6">
      <p class="text-xs font-semibold text-sand-400 uppercase tracking-wider mb-2">Teknologi</p>
      <div class="flex flex-wrap gap-2">
        ${project.technologies.map(technology => `<span class="px-3 py-1 rounded-full bg-forest-800 text-accent text-xs font-medium border border-accent/20">${technology}</span>`).join('')}
      </div>
    </div>

    <p class="p-4 rounded-2xl bg-forest-800/60 border border-sand-200/10 text-xs text-sand-300">
      Proyek ini merupakan konsep untuk portofolio, bukan proyek klien atau komersial.
    </p>
    <div class="flex items-center gap-3 mt-6">
      <a href="#contact" onclick="closeProjectModal()" class="px-6 py-3 rounded-xl bg-accent text-forest-900 font-bold text-xs hover:bg-white transition-colors">
        Diskusikan Proyek Serupa
      </a>
    </div>
  `;

  projectModal.classList.remove('hidden');
  setTimeout(() => {
    projectModal.classList.add('opacity-100');
  }, 10);
  lucide.createIcons();
}

function closeProjectModal() {
  projectModal.classList.remove('opacity-100');
  setTimeout(() => {
    projectModal.classList.add('hidden');
  }, 300);
}

// Close modal if clicked backdrop
projectModal.addEventListener('click', (e) => {
  if (e.target === projectModal) {
    closeProjectModal();
  }
});

const certificates = [
  {
    id: 'edugenzi-web-development',
    name: 'Private Web Development Program',
    organization: 'Edugenzi Academy',
    year: '2026',
    image: 'assets/certificates/edugenzi-web-development.png',
    document: 'assets/certificates/edugenzi-web-development.pdf',
    placeholder: false
  }
];

const certificatesGrid = document.getElementById('certificatesGrid');
const certificateModal = document.getElementById('certificateModal');
const certificateModalTitle = document.getElementById('certificateModalTitle');
const certificateModalImage = document.getElementById('certificateModalImage');
const certificateOpenLink = document.getElementById('certificateOpenLink');

certificatesGrid.innerHTML = certificates.map(certificate => `
  <article class="certificate-card w-full max-w-sm bg-forest-900 rounded-3xl border border-sand-200/15 overflow-hidden hover:border-accent/50 transition-colors">
    <button type="button" data-certificate-id="${certificate.id}" class="block w-full aspect-[4/3] overflow-hidden bg-forest-800" aria-label="Lihat ${certificate.name}">
      <img src="${certificate.image}" alt="${certificate.placeholder ? 'Placeholder pratinjau sertifikat; ganti dengan dokumen asli' : 'Sertifikat ' + certificate.name}" loading="lazy" class="w-full h-full object-contain bg-[#F4EFEA]" />
    </button>
    <div class="p-6">
      <h3 class="font-syne text-lg font-bold text-sand-100">${certificate.name}</h3>
      <p class="text-sm text-sand-400 mt-2">${certificate.organization}</p>
      <p class="text-xs text-sand-500 mt-1">Tahun: ${certificate.year}</p>
      <button type="button" data-certificate-id="${certificate.id}" class="mt-5 px-4 py-2.5 rounded-full bg-accent/15 border border-accent/40 text-accent text-sm font-semibold hover:bg-accent hover:text-forest-900 transition-colors">
        Lihat Sertifikat
      </button>
    </div>
  </article>
`).join('');

function openCertificateModal(id) {
  const certificate = certificates.find(item => item.id === id);
  if (!certificate) {
    console.error(`Certificate data not found: ${id}`);
    return;
  }

  certificateModalTitle.textContent = certificate.name;
  certificateModalImage.src = certificate.image;
  certificateModalImage.alt = certificate.placeholder
    ? 'Placeholder pratinjau sertifikat; belum ada dokumen asli'
    : `Sertifikat ${certificate.name}, ${certificate.organization}, ${certificate.year}`;
  certificateOpenLink.href = certificate.document || certificate.image;
  certificateModal.classList.remove('hidden');
  setTimeout(() => certificateModal.classList.add('opacity-100'), 10);
  lucide.createIcons();
}

function closeCertificateModal() {
  certificateModal.classList.remove('opacity-100');
  setTimeout(() => certificateModal.classList.add('hidden'), 300);
}

certificatesGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-certificate-id]');
  if (button) openCertificateModal(button.dataset.certificateId);
});

document.getElementById('closeCertificateModal').addEventListener('click', closeCertificateModal);
certificateModal.addEventListener('click', event => {
  if (event.target === certificateModal) closeCertificateModal();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !certificateModal.classList.contains('hidden')) {
    closeCertificateModal();
  }
});

// Active Section Tracking for floating indicators
const sections = document.querySelectorAll('section');
const dots = document.querySelectorAll('.slide-dot');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - 250) {
      current = section.getAttribute('id');
    }
  });

  dots.forEach(dot => {
    dot.classList.remove('active');
    if (dot.getAttribute('data-target') === current) {
      dot.classList.add('active');
    }
  });
});

// Reveal sections and cards as they enter the viewport
const revealTargets = document.querySelectorAll(
  'section:not(#hero) > .max-w-7xl, .project-card, #certificatesGrid > article, #services .grid > div'
);

revealTargets.forEach((element, index) => {
  element.classList.add('scroll-reveal');
  element.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`);
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('is-visible'));
}
