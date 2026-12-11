const $ = (s) => document.querySelector(s),
      $$ = (s) => document.querySelectorAll(s);

// SERVICES
const services = [
  ['panels-top-left','Landing Page','Satu halaman untuk campaign, promosi produk, dan meningkatkan konversi.','big light'],
  ['shopping-bag','E-Commerce Website','Penjualan online dengan katalog produk dan sistem transaksi.','big'],
  ['user-round','Personal Website','Identitas profesional untuk personal branding Anda.',''],
  ['images','Portfolio Website','Tampilkan karya, pengalaman, dan kemampuan Anda.',''],
  ['building-2','Company Profile','Website resmi yang memperkuat kredibilitas bisnis.',''],
  ['store','Online Store','Toko online dengan pengelolaan produk dan pesanan.',''],
  ['pen-tool','Custom Website','Desain, fitur, dan sistem sesuai kebutuhan Anda.',''],
  ['app-window','Web Application','Aplikasi web dengan fungsi dan alur yang kompleks.',''],
  ['layout-dashboard','Dashboard & Admin Panel','Kelola data, pengguna, dan aktivitas bisnis.','big'],
  ['database','Information System','Sistem informasi untuk operasional dan manajemen.','big light']
];

$('#svc').innerHTML = services.map(([i,n,d,c],x) => `
  <article class="item reveal ${c}">
    <div class="top">
      <i data-lucide="${i}"></i>
      <span>${String(x+1).padStart(2,'0')}</span>
    </div>
    <h3>${n}</h3>
    <p>${d}</p>
    <a href="#contact" data-pick="${n}">
      Explore Service <i data-lucide="arrow-right"></i>
    </a>
  </article>
`).join('');


// WHY CHOOSE US
$('#why').innerHTML = [
  ['pen-tool','Professional UI/UX Design'],
  ['smartphone','Responsive Development'],
  ['gauge','Optimized Performance'],
  ['search','SEO-Friendly Structure'],
  ['shield-check','Secure Development'],
  ['puzzle','Custom Solutions'],
  ['cpu','Modern Technology'],
  ['wrench','Maintenance Support']
].map(([i,t]) => `
  <li class="reveal">
    <i data-lucide="${i}"></i>${t}
  </li>
`).join('');


// PORTFOLIO WITH IMAGE URL
const projects = [
  {
    category: 'Company Profile',
    name: 'Konstruksi Website',
    description: 'Profil perusahaan dengan hierarki proyek yang jelas.',
    image: 'https://cdn.phototourl.com/anon/2026-12-11-8580f1d8-9d13-4351-a9a3-6422a87ef1a2.jpg'
  },
  {
    category: 'E-Commerce',
    name: 'Caffe Website',
    description: 'Katalog ringkas dan alur belanja singkat.',
    image: 'https://cdn.phototourl.com/anon/2026-12-11-172eb2fb-5140-4406-9267-98a2816900e7.jpg'
  },
  {
    category: 'Dashboard',
    name: 'Stokly',
    description: 'Ringkasan stok dan pesanan dalam satu layar.',
    image: 'https://cdn.phototourl.com/anon/2026-12-11-c3e45c22-d411-401f-91aa-5161f13078c5.jpg'
  },
  {
    category: 'Portfolio',
    name: 'Studio Website',
    description: 'Galeri editorial untuk karya fotografi.',
    image: 'https://cdn.phototourl.com/anon/2026-12-11-b7f3bf08-0ded-4015-aae0-171cce026cab.jpg'
  }
];

// Gambar tampil utuh sesuai rasio aslinya, tanpa crop
$('#work').innerHTML = projects.map(item => `
  <figure class="reveal" style="align-self:start">
    <div class="shot" style="aspect-ratio:auto;height:auto;padding:0">
      <img
        src="${item.image}"
        alt="${item.name}"
        loading="lazy"
        decoding="async"
        style="display:block;width:100%;height:auto"
        onerror="this.style.opacity='0';"
      >
    </div>
    <figcaption>
      <small>Demo concept · ${item.category}</small>
      <h3>${item.name}</h3>
      <p>${item.description}</p>
    </figcaption>
  </figure>
`).join('');


// PROCESS
$('#steps').innerHTML = [
  'Discovery & Consultation',
  'Planning & Strategy',
  'UI/UX Design',
  'Development',
  'Testing & Optimization',
  'Launch & Delivery'
].map((t,i) => `
  <li class="reveal">
    <span>0${i+1}</span>${t}
  </li>
`).join('');


// CONTACT CONFIGURATION
$$('[data-wa]').forEach(a => {
  a.href = `https://wa.me/${CONFIG.WHATSAPP}`;
});

$$('[data-social]').forEach(a => {
  a.href = CONFIG.SOCIAL[a.dataset.social];
  a.target = '_blank';
  a.rel = 'noopener';
});

$('#mail').href = `mailto:${CONFIG.EMAIL}`;
$('#year').textContent = new Date().getFullYear();


// CATEGORY DROPDOWN
const catBtn = $('#catBtn'),
      catList = $('#catList');

let category = '';

const toggleCat = (open) => {
  catList.classList.toggle('open',open);
  catBtn.setAttribute('aria-expanded',open);
};

const pick = (v) => {
  category = v;
  catBtn.querySelector('span').textContent = v || 'Pilih layanan';
  catBtn.removeAttribute('aria-invalid');
};

[
  'Landing Page',
  'Personal Website',
  'Portfolio Website',
  'Company Profile',
  'E-Commerce',
  'Online Store',
  'Custom Website',
  'Web Application',
  'Dashboard / Admin Panel',
  'Information System',
  'Other'
].forEach(v => {
  const li = document.createElement('li'),
        b = document.createElement('button');

  b.type = 'button';
  b.textContent = v;

  b.onclick = () => {
    pick(v);
    toggleCat(false);
    catBtn.focus();
  };

  li.append(b);
  catList.append(li);
});

catBtn.onclick = () => {
  toggleCat(!catList.classList.contains('open'));
};

document.addEventListener('click',e => {
  if (!e.target.closest('.select')) toggleCat(false);

  const link = e.target.closest('[data-pick]');

  if (link) {
    pick({
      'E-Commerce Website':'E-Commerce',
      'Dashboard & Admin Panel':'Dashboard / Admin Panel'
    }[link.dataset.pick] || link.dataset.pick);
  }
});


// NAVIGATION
const menu = $('#menu'),
      burger = $('#burger');

const toggleMenu = (open) => {
  menu.classList.toggle('open',open);
  burger.setAttribute('aria-expanded',open);
};

burger.onclick = () => {
  toggleMenu(!menu.classList.contains('open'));
};

menu.onclick = () => toggleMenu(false);

document.addEventListener('keydown',e => {
  if (e.key === 'Escape') {
    toggleMenu(false);
    toggleCat(false);
  }
});


// SCROLL EFFECT
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const onScroll = () => {
  $('#nav').classList.toggle('on',scrollY > 10);

  if (!still && scrollY < innerHeight) {
    $('#stage').style.translate = `0 ${scrollY * 0.06}px`;
  }
};

addEventListener('scroll',onScroll,{passive:true});
onScroll();


// ACTIVE NAVIGATION
const spy = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) {
      menu.querySelectorAll('a').forEach(a => {
        a.classList.toggle(
          'active',
          a.hash === '#' + e.target.id
        );
      });
    }
  });
},{rootMargin:'-45% 0px -50%'});

$$('main section[id]').forEach(s => spy.observe(s));


// REVEAL ANIMATION
const reveal = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      reveal.unobserve(e.target);
    }
  });
},{threshold:0.1});

$$('.reveal').forEach(el => reveal.observe(el));


// LUCIDE ICONS
window.lucide?.createIcons();


// SUPABASE DATABASE
const form = $('#form'),
      send = $('#send'),
      status = $('#status');

const db = window.supabase &&
  CONFIG.SUPABASE_URL.startsWith('https://') &&
  !CONFIG.SUPABASE_URL.includes('YOUR_')
    ? window.supabase.createClient(
        CONFIG.SUPABASE_URL,
        CONFIG.SUPABASE_KEY
      )
    : null;

const say = (text,type='') => {
  status.textContent = text;
  status.className = type;
};


// FORM SUBMISSION
form.onsubmit = async (e) => {
  e.preventDefault();

  const f = form.elements;

  if (f.company.value) return;

  const data = {
    email: f.email.value.trim(),
    whatsapp: f.whatsapp.value.replace(/[\s()-]/g,''),
    category,
    description: f.description.value.trim()
  };

  const checks = [
    [
      f.email,
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email),
      'Format email belum benar.'
    ],
    [
      f.whatsapp,
      /^\+?\d{9,15}$/.test(data.whatsapp),
      'Nomor WhatsApp harus 9–15 digit.'
    ],
    [
      catBtn,
      !!category,
      'Pilih kategori layanan.'
    ],
    [
      f.description,
      data.description.length >= 20,
      'Deskripsi minimal 20 karakter.'
    ]
  ];

  checks.forEach(([el,ok]) => {
    el.setAttribute('aria-invalid',!ok);
  });

  const bad = checks.find(c => !c[1]);

  if (bad) {
    bad[0].focus();
    return say(bad[2],'err');
  }

  if (!db) {
    return say(
      'Formulir belum dikonfigurasi. Hubungi kami lewat WhatsApp.',
      'err'
    );
  }

  send.disabled = true;
  send.textContent = 'Sending…';
  say('');

  try {
    const {error} = await db
      .from('website_inquiries')
      .insert(data);

    if (error) throw error;

    form.reset();
    pick('');

    say(
      'Inquiry terkirim. Kami akan segera menghubungi Anda.',
      'ok'
    );

  } catch (err) {
    say(
      err.message?.includes('rate_limit')
        ? 'Terlalu banyak kiriman. Coba lagi dalam satu jam.'
        : 'Gagal mengirim. Periksa koneksi lalu coba lagi.',
      'err'
    );

  } finally {
    send.disabled = false;
    send.textContent = 'Send inquiry';
  }
};
