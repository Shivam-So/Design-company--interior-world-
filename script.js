const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

const siteLoader = document.createElement('div');
siteLoader.className = 'site-loader';
siteLoader.innerHTML = '<div class="loader-mark"><span></span><img src="assets/logo.webp" alt="Design Company"></div>';
document.body.prepend(siteLoader);
window.addEventListener('load', () => {
  setTimeout(() => {
    siteLoader.classList.add('is-hidden');
    setTimeout(() => siteLoader.remove(), 650);
  }, 450);
});

if (!document.querySelector('link[href*="font-awesome"]')) {
  const iconStyles = document.createElement('link');
  iconStyles.rel = 'stylesheet';
  iconStyles.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css';
  document.head.appendChild(iconStyles);
}

if (document.querySelector('.design-detail, .detail-product') && !document.querySelector('.site-header')) {
  document.body.insertAdjacentHTML('afterbegin', `<header class="site-header"><a class="brand" href="index.html"><img src="assets/logo.webp" alt="Design Company logo"><span>Design Company</span></a><button class="menu-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button><nav class="site-nav"><a href="index.html">Home</a><a href="index.html#work" class="ideas-link">Design <span aria-hidden="true"></span></a><a href="about.html">About Us</a><a href="services.html">Services</a><a href="contact.html" class="contact-link">Contact Us</a></nav></header>`);
  document.body.insertAdjacentHTML('beforeend', `<footer class="site-footer"><div class="footer-main"><div class="footer-brand"><h2>Design <em>Company</em></h2><p>Thoughtful interior design for homes, offices and commercial spaces.</p></div><div><p class="footer-title">Services</p><a href="services.html">Residential Interiors</a><a href="services.html">Commercial Interiors</a><a href="services.html">Custom Design</a></div><div><p class="footer-title">Company</p><a href="about.html">About Us</a><a href="design-ideas.html">Our Projects</a><a href="contact.html">Contact Us</a></div><div><p class="footer-title">Let’s create</p><p>Have a space in mind? Let’s discuss your vision.</p><a class="footer-cta" href="contact.html">Request a consultation →</a></div></div><div class="footer-bottom"><span>© 2026 Design Company. All Rights Reserved.</span></div></footer>`);
}

if (!document.querySelector('.site-footer')) {
  document.body.insertAdjacentHTML('beforeend', `<footer class="site-footer"><div class="footer-main"><div class="footer-brand"><h2>Design <em>Company</em></h2><p>Thoughtful interior design for homes, offices and commercial spaces.</p><p class="footer-contact">Your City, India<br><br>+91 00000 00000<br><br>hello@designcompany.com</p></div><div><p class="footer-title">Services</p><a href="services.html">Residential Interiors</a><a href="services.html">Commercial Interiors</a><a href="services.html">Modular Kitchens</a><a href="services.html">Custom Design</a></div><div><p class="footer-title">Company</p><a href="about.html">About Us</a><a href="design-ideas.html">Our Projects</a><a href="contact.html">Contact Us</a></div><div><p class="footer-title">Let’s create</p><p>Have a space in mind? Let’s discuss your vision and make it real.</p><a class="footer-cta" href="contact.html">Request a consultation →</a></div></div><div class="footer-bottom"><span>© 2026 Design Company. All Rights Reserved.</span></div></footer>`);
}

if (document.querySelector('.detail-product') && !document.querySelector('.design-details')) {
  const imageAlt = document.querySelector('.detail-image-wrap img')?.alt || '';
  const isContemporary = imageAlt.includes('Contemporary');
  const isRattan = imageAlt.includes('Rattan');
  const isGreen = imageAlt.includes('Green');
  const detailsMarkup = `<section class="design-details"><h2>Design Details</h2><div><strong>Type</strong><span>${isContemporary || isRattan || isGreen ? 'Hinged' : 'Walk-In'}</span></div><div><strong>Color</strong><span>${isRattan ? 'Beige, White' : isGreen ? 'Green, White' : isContemporary ? 'Brown, White' : 'Brown'}</span></div><div><strong>Finish</strong><span>${isRattan ? 'Matte, Wooden' : isGreen ? 'Matte' : isContemporary ? 'Matte' : 'Wooden'}</span></div></section>`;
  const readLess = document.querySelector('.read-less');
  if (readLess) readLess.insertAdjacentHTML('afterend', detailsMarkup);
}

if (document.querySelector('.design-details') && !document.querySelector('.detail-benefits')) {
  document.querySelector('.design-details').insertAdjacentHTML('afterend', `<section class="detail-benefits"><div class="benefit-grid"><div><span>♙</span><strong>11 Year<br>Warranty</strong></div><div><span>▥</span><strong>2 lac+<br>Designs</strong></div><div><span>♧</span><strong>Easy<br>EMI</strong></div><div><span>G</span><strong>4.5 Google<br>Ratings</strong></div></div><a class="benefit-cta" href="contact.html">Book Free Consultation</a></section>`);
}

const readToggle = document.querySelector('.read-less');
const featureList = document.querySelector('.detail-info ul');
if (readToggle && featureList) {
  readToggle.href = '#';
  featureList.classList.add('collapsed');
  readToggle.textContent = 'Read More⌄';
  readToggle.addEventListener('click', (event) => {
    event.preventDefault();
    const isHidden = featureList.classList.toggle('collapsed');
    readToggle.textContent = isHidden ? 'Read More⌄' : 'Read Less⌃';
  });
}

const activeMenuButton = document.querySelector('.menu-toggle');
const activeNav = document.querySelector('.site-nav');
const wardrobeTabs = document.querySelector('.wardrobe-page:not(.tv-page) .category-scroll');
if (wardrobeTabs) wardrobeTabs.innerHTML = '<a class="active" href="wardrobe-designs.html">Wardrobe Design</a><a href="tv-unit-designs.html">TV Unit Design</a><a href="modular-kitchen-designs.html">Modular Kitchen Design</a><a href="living-room-designs.html">Living Room Design</a><a href="pooja-mandir-designs.html">Pooja Mandir Design</a><a href="kids-room-designs.html">Kids Room Design</a>';

const designLink = document.querySelector('.ideas-link');
if (designLink) {
  designLink.setAttribute('aria-haspopup', 'true');
  const menu = document.createElement('div');
  menu.className = 'design-dropdown';
  menu.innerHTML = [
    ['Wardrobe Designs','wardrobe-designs.html'], ['TV Unit Designs','tv-unit-designs.html'],
    ['Modular Kitchen Designs','modular-kitchen-designs.html'], ['Living Room Designs','living-room-designs.html'],
    ['Pooja Mandir Designs','pooja-mandir-designs.html'], ['Kids Room Designs','kids-room-designs.html']
  ].map(([label, href]) => `<a href="${href}">${label}</a>`).join('');
  designLink.appendChild(menu);
  designLink.addEventListener('click', (event) => {
    if (window.matchMedia('(max-width: 900px)').matches && event.target.closest('.design-dropdown')) return;
    if (window.matchMedia('(max-width: 900px)').matches && event.target.closest('.ideas-link') === designLink) {
      event.preventDefault();
      event.stopPropagation();
      designLink.classList.toggle('menu-open');
    }
  });
}

document.querySelectorAll('.site-nav').forEach((siteNav) => {
  if (siteNav.querySelector('.location-menu')) return;
  const locationMenu = document.createElement('div');
  locationMenu.className = 'location-menu';
  locationMenu.innerHTML = '<button type="button">Location <span aria-hidden="true"></span></button><div class="location-dropdown"><a href="contact.html">Bangalore</a><a href="contact.html">Mumbai</a><a href="contact.html">Pune</a><a href="contact.html">Surat</a><a href="contact.html">Bhopal</a></div>';
  siteNav.insertBefore(locationMenu, siteNav.querySelector('.contact-link'));
});

const galleryPages = {
  'modular-kitchen-designs.html': ['Modular Kitchen Design Ideas','The heart of the home deserves thoughtful layouts, smart storage and beautiful finishes.','modular-kitchen-designs.html'],
  'living-room-designs.html': ['Living Room Design Ideas','Warm, welcoming living spaces designed around comfort, conversation and everyday life.','living-room-designs.html'],
  'pooja-mandir-designs.html': ['Pooja Mandir Design Ideas','Calm, meaningful prayer spaces created with warmth, balance and timeless detail.','pooja-mandir-designs.html'],
  'kids-room-designs.html': ['Kids Room Design Ideas','Playful and practical rooms designed to grow with your child and their imagination.','kids-room-designs.html']
};
const pageKey = location.pathname.split(/[\\/]/).pop() || 'index.html';
document.querySelectorAll('.tv-card').forEach((card, index) => { card.href = `tv-unit-detail-${index + 1}.html`; });
const tvCards = document.querySelectorAll('.tv-card img');
if (tvCards[2]) tvCards[2].src = 'assets/tv-unit-3-detail.webp';
if (tvCards[3]) tvCards[3].src = 'assets/tv-unit-4-detail.webp';
if (tvCards[1]) tvCards[1].src = 'assets/tv-unit-3-detail.webp';
const detailTvImage = document.querySelector('.detail-image-wrap img[alt*="teak"], .detail-image-wrap img[alt*="Tan"]');
if (detailTvImage && detailTvImage.alt.toLowerCase().includes('teak')) detailTvImage.src = 'assets/tv-unit-4-detail.webp';
if (detailTvImage && detailTvImage.alt.includes('Tan')) detailTvImage.src = 'assets/tv-unit-3-detail.webp';
const removedPageLinks = ['bathroom-designs.html','master-bedroom-designs.html','dining-room-designs.html','false-ceiling-designs.html','kitchen-wall-tiles-designs.html','wall-paint-designs.html'];
document.querySelectorAll('a').forEach((link) => { if (removedPageLinks.some((file) => link.getAttribute('href')?.endsWith(file))) link.remove(); });
if (galleryPages[pageKey]) {
  const [title, intro, active] = galleryPages[pageKey];
  const links = [['Wardrobe Design','wardrobe-designs.html'],['TV Unit Design','tv-unit-designs.html'],['Modular Kitchen Design','modular-kitchen-designs.html'],['Living Room Design','living-room-designs.html'],['Pooja Mandir Design','pooja-mandir-designs.html'],['Kids Room Design','kids-room-designs.html']];
  const cards = Array.from({length: 8}, (_, i) => `<div class="wardrobe-card design-placeholder"><span>${String(i + 1).padStart(2,'0')}</span></div>`).join('');
  const main = document.querySelector('main');
  main.className = 'wardrobe-page design-gallery-page';
  main.innerHTML = `<div class="breadcrumbs"><a href="index.html">Home</a> | <a href="index.html#work">Interior Design Ideas</a> | <strong>${title}</strong></div><div class="category-scroll">${links.map(([label, href]) => `<a class="${href === active ? 'active' : ''}" href="${href}">${label}</a>`).join('')}</div><p class="eyebrow">Interior design ideas</p><h1>${title}</h1><p class="wardrobe-intro">${intro} <span>Read More</span></p><div class="wardrobe-tools"><input type="search" placeholder="Search by theme, finish, material..." aria-label="Search designs"><button aria-label="Filter designs">☷</button></div><div class="wardrobe-grid design-gallery-grid">${cards}</div>`;
  if (pageKey === 'modular-kitchen-designs.html') {
    const kitchenImages = ['assets/kitchen-design-1.webp','assets/kitchen-design-2.webp','assets/kitchen-design-3.webp','assets/kitchen-design-4.webp'];
    main.querySelectorAll('.design-placeholder').forEach((card, index) => {
      if (kitchenImages[index]) { card.style.background = `url('${kitchenImages[index]}') center/cover`; }
      else card.remove();
      if (index === 0 || index === 1 || index === 2 || index === 3) {
        card.style.cursor = 'pointer';
        card.setAttribute('role', 'link');
        const detailHref = index === 0 ? 'modular-kitchen-detail-1.html' : index === 1 ? 'modular-kitchen-detail-2.html' : index === 2 ? 'modular-kitchen-detail-3.html' : 'modular-kitchen-detail-4.html';
        card.addEventListener('click', () => { window.location.href = detailHref; });
        card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') window.location.href = detailHref; });
      }
    });
  }
  if (pageKey === 'living-room-designs.html') {
    const livingImages = ['assets/living-room-design-1.webp','assets/living-room-design-2.webp','assets/living-room-design-3.webp'];
    main.querySelectorAll('.design-placeholder').forEach((card, index) => {
      if (livingImages[index]) card.style.background = `url('${livingImages[index]}') center/cover`;
      else card.remove();
      if (index === 0 || index === 1 || index === 2) {
        card.style.cursor = 'pointer';
        card.setAttribute('role', 'link');
        const detailHref = index === 0 ? 'living-room-detail-1.html' : 'living-room-detail-2.html';
        card.addEventListener('click', () => { window.location.href = detailHref; });
      }
    });
  }
  if (pageKey === 'pooja-mandir-designs.html') {
    const poojaImages = ['assets/pooja-design-1.webp','assets/pooja-design-2.webp','assets/pooja-design-3.webp','assets/pooja-design-4.webp'];
    main.querySelectorAll('.design-placeholder').forEach((card, index) => {
      if (poojaImages[index]) card.style.background = `url('${poojaImages[index]}') center/cover`;
      else card.remove();
      if (index === 0 || index === 1 || index === 2 || index === 3) {
        card.style.cursor = 'pointer';
        card.setAttribute('role', 'link');
        const detailHref = index === 0 ? 'pooja-mandir-detail-1.html' : index === 1 ? 'pooja-mandir-detail-2.html' : index === 2 ? 'pooja-mandir-detail-3.html' : 'pooja-mandir-detail-4.html';
        card.addEventListener('click', () => { window.location.href = detailHref; });
      }
    });
  }
  if (pageKey === 'kids-room-designs.html') {
    const kidsImages = ['assets/kids-room-design-1.webp','assets/kids-room-design-2.webp','assets/kids-room-design-3.webp','assets/kids-room-design-4.webp'];
    main.querySelectorAll('.design-placeholder').forEach((card, index) => {
      if (kidsImages[index]) card.style.background = `url('${kidsImages[index]}') center/cover`;
      else card.remove();
      if (index === 0 || index === 1 || index === 2 || index === 3) {
        card.style.cursor = 'pointer';
        card.setAttribute('role', 'link');
        const detailHref = index === 0 || index === 2 ? 'kids-room-detail-3.html' : index === 1 ? 'kids-room-detail-2.html' : 'kids-room-detail-4.html';
        card.addEventListener('click', () => { window.location.href = detailHref; });
      }
    });
  }
}

document.querySelectorAll('a[href="about.html"]').forEach((link) => {
  link.href = 'portfolio.html';
  if (link.closest('.site-nav')) link.textContent = 'Portfolio';
});

if (location.pathname.endsWith('/portfolio.html')) {
  document.title = 'Portfolio | Design Company';
  const pageHeading = document.querySelector('.inner-page h1');
  const pageEyebrow = document.querySelector('.inner-page .eyebrow');
  if (pageHeading) pageHeading.innerHTML = 'Our <em>Portfolio</em>';
  if (pageEyebrow) pageEyebrow.textContent = 'Selected work';
}

document.body.classList.add('js-ready');
const revealItems = document.querySelectorAll('main > section, .site-footer');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach((item) => revealObserver.observe(item));

// Reveal each page section's contents in a smooth, staggered sequence.
document.querySelectorAll('main > section').forEach((section) => {
  Array.from(section.children).forEach((child, index) => {
    child.classList.add('page-stagger-item');
    child.style.setProperty('--stagger-delay', `${Math.min(index, 7) * 90}ms`);
  });
});

// Pages whose content is not wrapped in sections get the same page-load reveal.
const hasSectionReveal = document.querySelector('main > section');
if (!hasSectionReveal) {
  Array.from(document.querySelector('main')?.children || []).forEach((child, index) => {
    child.classList.add('page-block-reveal');
    child.style.setProperty('--page-delay', `${Math.min(index, 8) * 85}ms`);
  });
  requestAnimationFrame(() => document.body.classList.add('page-content-ready'));
}

const wardrobeSearch = document.querySelector('#wardrobeSearch');
wardrobeSearch?.addEventListener('input', (event) => {
  const value = event.target.value.toLowerCase();
  document.querySelectorAll('.wardrobe-card').forEach((card) => {
    card.style.display = card.querySelector('img').alt.toLowerCase().includes(value) ? '' : 'none';
  });
});

const portfolioImages = ['portfolio-bedroom-2.webp','portfolio-bedroom-1.webp','portfolio-kitchen-2.webp','portfolio-living-3.webp','portfolio-kitchen-1.webp','portfolio-kids.webp','portfolio-living-2.webp','portfolio-living.webp','portfolio-new-1.webp','portfolio-new-2.webp','portfolio-new-3.webp','portfolio-new-4.webp','portfolio-new-5.webp','portfolio-new-6.webp','portfolio-new-7.webp','portfolio-new-8.webp','portfolio-new-9.webp','portfolio-new-10.webp','portfolio-new-11.webp','portfolio-new-12.webp'];
const portfolioTitles = ['Beige Floral Bedroom','Floral Blush Bedroom with Vanity','Beige Minimalist Kitchen','Warm Contemporary Living Room','Modern Modular Kitchen','Blue Football-Themed Kids Bedroom','Focused Study Room','Soft Contemporary Dining Space','Parents Bedroom Design','Guest Bedroom Design','U Shape Modular Kitchen','Beige Modern Kitchen with Marble Backsplash','Casagrand Platinum Villa Project Interiors','Luxury 3BHK End to End Design','Sage Green & Wood Modern Bedroom Suite','Beige Modern Kitchen With Black Refrigerator','Modern Green & Earthy Open Living Dining Room','Modern Two-Tone Kitchen: Wood & Sage Green','Modern Beige & Wood Bedroom Suite','Pooja Mandir Design'];
const portfolioLocations = ['Bangalore','Mumbai','Pune','Bangalore','Surat','Bangalore','Bhopal','Mumbai','Bangalore','Bangalore','Bangalore','Mumbai','Bangalore','Surat','Bangalore','Mumbai','Bangalore','Bhopal','Bangalore','Mumbai'];
const portfolioCustomers = ['Aarav Mehta','Riya Sharma','Kunal Verma','Neha Kapoor','Arjun Rao','Ananya Singh','Vikram Joshi','Meera Nair','Rahul Shah','Priya Malhotra','Aditya Jain','Sneha Patil','Rohan Das','Ishita Roy','Kabir Sethi','Nisha Gupta','Dev Menon','Aditi Khanna','Varun Batra','Pooja Iyer'];
const portfolioAvatars = ['assets/review-dharmendra.png','assets/review-ritika.png','assets/review-raja.png'];
const portfolioGrid = document.querySelector('.portfolio-grid');
if (portfolioGrid) {
  while (portfolioGrid.children.length < portfolioImages.length) {
    const card = document.createElement('article');
    card.className = 'portfolio-card';
    const index = portfolioGrid.children.length;
    card.innerHTML = `<div><img alt="${portfolioTitles[index] || 'Bangalore interior design'}"><span class="creator">Design Company</span><button>♧</button></div><h2>${portfolioTitles[index] || 'Bangalore Interior Project'} <em>| ${portfolioLocations[index] || 'Bangalore'}</em></h2>`;
    portfolioGrid.appendChild(card);
  }
  if (portfolioGrid.children.length % 3 !== 0) {
    const filler = portfolioGrid.firstElementChild.cloneNode(true);
    filler.querySelector('h2').innerHTML = 'Featured Interior Project <em>| Bangalore</em>';
    portfolioGrid.appendChild(filler);
  }
}
document.querySelectorAll('.portfolio-card img').forEach((image, index) => {
  if (portfolioImages[index]) image.src = `assets/${portfolioImages[index]}`;
});
document.querySelectorAll('.portfolio-card h2 em').forEach((location) => {
  const cardIndex = Array.from(document.querySelectorAll('.portfolio-card h2 em')).indexOf(location);
  location.textContent = portfolioLocations[cardIndex] || 'Bangalore';
});

if (portfolioGrid) {
  const portfolioPage = new URLSearchParams(location.search).get('page') === '2' ? 2 : 1;
  portfolioGrid.querySelectorAll('.portfolio-card').forEach((card, index) => {
    card.hidden = portfolioPage === 1 ? index >= 12 : index < 12;
  });
  const pagination = document.createElement('nav');
  pagination.className = 'portfolio-pagination';
  pagination.innerHTML = `<a class="${portfolioPage === 1 ? 'disabled' : ''}" href="portfolio.html?page=1">← Previous</a><span>Page ${portfolioPage} of 2</span><a class="${portfolioPage === 2 ? 'disabled' : ''}" href="portfolio.html?page=2">Next →</a>`;
  portfolioGrid.after(pagination);
}

const portfolioGridForModal = document.querySelector('.portfolio-grid');
if (portfolioGridForModal) {
  portfolioGridForModal.addEventListener('click', (event) => {
    const card = event.target.closest('.portfolio-card');
    if (!card || event.target.closest('button')) return;
    const image = card.querySelector('img');
    const title = card.querySelector('h2')?.textContent.split('|')[0].trim() || 'Bangalore Interior Project';
    const modal = document.createElement('div');
    modal.className = 'portfolio-modal';
    const cardIndex = Array.from(document.querySelectorAll('.portfolio-card')).indexOf(card);
    const customerName = portfolioCustomers[cardIndex] || 'Interior Design Client';
    const customerAvatar = portfolioAvatars[cardIndex % portfolioAvatars.length];
    modal.innerHTML = `<div class="modal-panel"><button class="modal-close" aria-label="Close">×</button><div class="modal-image"><img src="${image.src}" alt="${image.alt}"></div><div class="modal-info"><h2>${title}</h2><div class="modal-tags"><span>${portfolioLocations[cardIndex] || 'Bangalore'}</span><span>Interior Project</span></div><div class="modal-designer customer-profile"><img class="designer-avatar" src="${customerAvatar}" alt="${customerName}"><div><strong>${customerName}</strong><small>Home Interior Client</small></div></div><p class="modal-label">Description</p><p>A thoughtfully designed interior with balanced materials, warm lighting and practical details created for comfortable everyday living.</p><a class="modal-cta" href="contact.html">◉ &nbsp; Book Free 1 To 1 Consultation</a></div></div>`;
    document.body.appendChild(modal);
    requestAnimationFrame(() => modal.classList.add('open'));
    const close = () => { modal.classList.remove('open'); setTimeout(() => modal.remove(), 220); };
    modal.querySelector('.modal-close').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  });
}

activeMenuButton?.addEventListener('click', () => {
  const isOpen = activeNav.classList.toggle('open');
  activeMenuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    if (link.classList.contains('ideas-link') && window.matchMedia('(max-width: 900px)').matches) return;
    activeNav.classList.remove('open');
    activeMenuButton?.setAttribute('aria-expanded', 'false');
  });
});

// Services are grouped into the three customer-facing categories.
const serviceTabs = document.querySelectorAll('.service-tabs span');
let serviceCards = document.querySelectorAll('.service-cards article');
if (serviceTabs.length && serviceCards.length) {
  const serviceGrid = document.querySelector('.service-cards');
  const interiorServices = [
    ['Living & Dining Spaces', 'Full-Home Interior Design', 'Bespoke space planning, custom furniture, lighting and décor for comfortable living.'],
    ['Modular Kitchens', 'Modular Kitchen Design', 'Ergonomic kitchens with custom cabinetry, smart storage and premium finishes.'],
    ['Bedrooms & Wardrobes', 'Bespoke Bedrooms & Wardrobes', 'Tailored master suites, walk-in closets and built-in wardrobes for everyday comfort.'],
    ['Walls & Finishes', 'Wall Punning & Texture Finishes', 'Decorative plaster, wall panelling and premium painting for flawless surfaces.'],
    ['Ceiling & Lighting', 'Gypsum False Ceilings & POP', 'Architectural ceilings, decorative cornices and integrated lighting for depth.'],
    ['Custom Carpentry', 'Duco Finishing & Wood Polish', 'Premium wood polish and custom built-ins that bring warmth and character home.']
  ];
  const interiorImages = ['assets/interior-living.webp', 'assets/interior-kitchen.webp', 'assets/interior-bedroom.webp', 'assets/interior-wall-finish.webp', 'assets/interior-ceiling.webp', 'assets/interior-wood-polish.webp'];
  for (let i = 0; i < 6; i += 1) {
    const blankCard = document.createElement('article');
    blankCard.className = 'interior-placeholder';
    blankCard.dataset.serviceGroup = 'interior';
    blankCard.innerHTML = `<div class="service-visual interior-visual-${i + 1}" style="background-image:linear-gradient(135deg,rgba(25,28,31,.04),rgba(25,28,31,.04)),url('${interiorImages[i]}');"></div><small>${interiorServices[i][0]}</small><h2>${interiorServices[i][1]}</h2><p>${interiorServices[i][2]}</p><a href="contact.html">Explore Service →</a>`;
    serviceGrid.appendChild(blankCard);
  }
  serviceCards = serviceGrid.querySelectorAll('article');
  const groups = ['painting', 'painting', 'painting', 'painting', 'painting', 'cleaning', 'interior', 'interior', 'interior', 'interior', 'interior', 'interior'];
  serviceTabs.forEach((tab, index) => {
      const filter = ['interior', 'painting', 'cleaning'][index];
    tab.textContent = ['Home Interior', 'Painting', 'Deep Cleaning'][index];
    tab.dataset.filter = filter;
    tab.addEventListener('click', () => {
      serviceTabs.forEach((item) => item.classList.remove('active'));
      tab.classList.add('active');
      serviceCards.forEach((card, cardIndex) => {
        card.hidden = filter !== 'all' && groups[cardIndex] !== filter;
      });
    });
  });
  serviceTabs[0].click();
}

const servicesPage = document.querySelector('.services-page');
if (servicesPage && !servicesPage.querySelector('.consultation-section')) {
  servicesPage.insertAdjacentHTML('beforeend', `<section class="consultation-section"><div class="consultation-copy"><p class="eyebrow">Let’s build your dream space</p><h2>Ready to transform your<br>house into a home?</h2><p>Whether you’re looking for a full home renovation, modular kitchen, or bespoke finishing, our expert team is here to bring your vision to life.</p><div class="consultation-stats"><span><b>12+ Years</b><small>Crafting Bespoke Homes</small></span><span><b>500+ Projects</b><small>Completed Across India</small></span><span><b>100% Transparency</b><small>No Hidden Costs</small></span></div></div><form class="consultation-form"><h3>Book a Free Consultation</h3><p>Get an estimate and designer walkthrough</p><input aria-label="Name" placeholder="Enter your name"><input aria-label="Phone" placeholder="+91 Phone number"><select aria-label="Service"><option>Select Service</option><option>Full Home Interior</option><option>Painting</option><option>Deep Cleaning</option></select><input aria-label="City" placeholder="e.g. Bangalore"><button type="button">GET FREE ESTIMATE &amp; DESIGN CONSULTATION</button><small>✓ Free Site Visit &nbsp; · &nbsp; ✓ 3D Design Walkthrough &nbsp; · &nbsp; ✓ Detailed Quote</small></form></section><section class="approach-section"><p class="eyebrow">Our approach</p><h2>Thoughtful design, made<br><em>for living.</em></h2></section>`);
}

// The approach banner belongs on the home page only.
document.querySelector('.services-page .approach-section')?.remove();
document.querySelector('.services-page .consultation-section')?.remove();
const isHomePage = location.pathname.endsWith('index.html') || location.pathname.endsWith('/');
if (!isHomePage) document.querySelectorAll('.consultation-section').forEach((section) => section.remove());
const homeApproach = document.querySelector('body:not(:has(.services-page)) .approach-section');
if (isHomePage && homeApproach) {
  homeApproach.outerHTML = `<section class="consultation-section"><div class="consultation-copy"><p class="eyebrow">Let’s build your dream space</p><h2>Ready to transform your<br>house into a home?</h2><p>Whether you’re looking for a full home renovation, modular kitchen, or bespoke finishing, our expert team is here to bring your vision to life.</p><div class="consultation-stats"><span><b>12+ Years</b><small>Crafting Bespoke Homes</small></span><span><b>500+ Projects</b><small>Completed Across India</small></span><span><b>100% Transparency</b><small>No Hidden Costs</small></span></div></div><form class="consultation-form"><h3>Book a Free Consultation</h3><p>Get an estimate and designer walkthrough</p><input aria-label="Name" placeholder="Enter your name"><input aria-label="Phone" placeholder="+91 Phone number"><select aria-label="Service"><option>Select Service</option><option>Full Home Interior</option><option>Painting</option><option>Deep Cleaning</option></select><input aria-label="City" placeholder="e.g. Bangalore"><button type="button">GET FREE ESTIMATE &amp; DESIGN CONSULTATION</button><small>✓ Free Site Visit &nbsp; · &nbsp; ✓ 3D Design Walkthrough &nbsp; · &nbsp; ✓ Detailed Quote</small></form></section>`;
}
const homeFooter = document.querySelector('body:not(:has(.services-page)) .site-footer');
if (isHomePage && homeFooter && !document.querySelector('body:not(:has(.services-page)) .consultation-section')) {
  const section = document.createElement('section');
  section.className = 'consultation-section';
  section.innerHTML = '<div class="consultation-copy"><p class="eyebrow">Let’s build your dream space</p><h2>Ready to transform your<br>house into a home?</h2><p>Whether you’re looking for a full home renovation, modular kitchen, or bespoke finishing, our expert team is here to bring your vision to life.</p><div class="consultation-stats"><span><b>12+ Years</b><small>Crafting Bespoke Homes</small></span><span><b>500+ Projects</b><small>Completed Across India</small></span><span><b>100% Transparency</b><small>No Hidden Costs</small></span></div></div><form class="consultation-form"><h3>Book a Free Consultation</h3><p>Get an estimate and designer walkthrough</p><input placeholder="Enter your name"><input placeholder="+91 Phone number"><select><option>Select Service</option><option>Full Home Interior</option><option>Painting</option><option>Deep Cleaning</option></select><input placeholder="e.g. Bangalore"><button type="button">GET FREE ESTIMATE &amp; DESIGN CONSULTATION</button><small>✓ Free Site Visit &nbsp; · &nbsp; ✓ 3D Design Walkthrough &nbsp; · &nbsp; ✓ Detailed Quote</small></form>';
  homeFooter.before(section);
}

if (isHomePage) {
  document.querySelectorAll('.consultation-form').forEach((form) => {
    form.innerHTML = '<h3>Design Consultation Request</h3><p>Tell us about your space and we will get in touch within 24 hours.</p><input aria-label="Full Name" placeholder="Full name"><input aria-label="Phone Number" placeholder="+91 Phone number"><input aria-label="Email Address" type="email" placeholder="Email address"><input aria-label="Project Location" placeholder="Project location, e.g. Bangalore"><select aria-label="Service Needed"><option>Service needed</option><option>Full Home Interior Design</option><option>Modular Kitchen</option><option>Living Room Design</option><option>Kids Room Design</option><option>Pooja Mandir Design</option><option>Painting &amp; Polish</option><option>Deep Cleaning</option></select><select aria-label="Property Type"><option>Property type</option><option>Apartment</option><option>Villa</option><option>Independent House</option><option>Commercial</option></select><textarea aria-label="Project Details" rows="3" placeholder="Tell us about your project..."></textarea><button type="button">SUBMIT DESIGN ENQUIRY →</button><small>✓ Your data is confidential &nbsp; · &nbsp; ✓ Response within 24 business hours</small>';
  });
}

document.querySelectorAll('.footer-contact').forEach((contact) => {
  contact.innerHTML = '<span class="footer-phones"><a href="tel:+919886733904">+91 98867 33904</a><a href="tel:+917798161740">+91 77981 61740</a></span><a href="mailto:infodesigncompany@gmail.com">infodesigncompany@gmail.com</a>';
});
document.querySelectorAll('.footer-brand').forEach((brand) => {
  brand.querySelector(':scope > p:not(.footer-contact)')?.remove();
  if (!brand.querySelector('.footer-logo')) brand.insertAdjacentHTML('afterbegin', '<img class="footer-logo" src="assets/logo.webp" alt="Design Company logo">');
  if (!brand.querySelector('.footer-contact')) brand.insertAdjacentHTML('beforeend', '<p class="footer-contact"><span class="footer-phones"><a href="tel:+919886733904">+91 98867 33904</a><a href="tel:+917798161740">+91 77981 61740</a></span><a href="mailto:infodesigncompany@gmail.com">infodesigncompany@gmail.com</a></p>');
});
document.querySelectorAll('.creator').forEach((creator) => {
  creator.innerHTML = '<img src="assets/logo.webp" alt="Design Company logo"> <span>Design Company</span>';
});
const contactPage = document.querySelector('.contact-page > div');
if (contactPage && !contactPage.querySelector('.contact-details')) {
  contactPage.insertAdjacentHTML('beforeend', '<p class="contact-details">Bangalore, India<br><a href="tel:+919886733904">+91 98867 33904</a><br><a href="tel:+917798161740">+91 77981 61740</a><br><a href="mailto:infodesigncompany@gmail.com">infodesigncompany@gmail.com</a></p>');
}
const contactMain = document.querySelector('main.contact-page');
if (contactMain && !contactMain.classList.contains('contact-redesigned')) {
  contactMain.classList.add('contact-redesigned');
  contactMain.innerHTML = `<div class="contact-heading"><p class="eyebrow">Get in touch</p><h1>Let’s Create Together</h1><p>Have a project in mind? Fill out the form below or reach out directly to start your home transformation journey.</p></div><div class="contact-layout"><div class="contact-intro"><h2>Start your <em>project.</em></h2><p>Tell us about your space, timeline, and vision. Our design consultants will get in touch within 24 hours.</p><div class="contact-list"><p><b>⌖ &nbsp; Office Address</b><small>BANGALORE STUDIO<br>4th Floor, Prestige Tower, Whitefield, Bangalore, India</small></p><p><b>⌕ &nbsp; Call Us</b><small><a href="tel:+919886733904">+91 98867 33904</a><br><a href="tel:+917798161740">+91 77981 61740</a></small></p><p><b>✉ &nbsp; Email Us</b><small><a href="mailto:infodesigncompany@gmail.com">infodesigncompany@gmail.com</a></small></p><p><b>◷ &nbsp; Studio Hours</b><small>Monday – Saturday: 10:00 AM – 7:30 PM</small></p></div></div><form class="design-request-form"><h2>Design Consultation Request</h2><div class="form-row"><label>Full Name<input placeholder="Your name"></label><label>Phone Number<input placeholder="+91 Phone number"></label></div><div class="form-row"><label>Email Address<input type="email" placeholder="you@example.com"></label><label>Project Location<input placeholder="e.g. Bangalore, Whitefield"></label></div><label>Service Needed<select><option>Full Home Interior Design</option><option>Modular Kitchen</option><option>False Ceiling</option><option>Painting &amp; Polish</option><option>Deep Cleaning</option></select></label><div class="form-row"><label>Property Type<input placeholder="Apartment / Villa / Commercial"></label><label>Estimated Budget<select><option>Select budget range</option><option>₹5–10 Lakhs</option><option>₹10–20 Lakhs</option><option>₹20 Lakhs+</option></select></label></div><label>Tell Us About Your Project<textarea rows="4" placeholder="A few words about your space, dimensions, timeline, or requirements..."></textarea></label><button type="submit">SUBMIT DESIGN ENQUIRY →</button><small class="form-note">✓ Your data is confidential &nbsp; · &nbsp; ✓ Response within 24 business hours</small></form></div>`;
}
const contactAddress = document.querySelector('.contact-list p:first-child small');
if (contactAddress) contactAddress.innerHTML = '<strong>Branch — Bangalore</strong><br>Ramiah Circle, Cheemasandra, Virognagar,<br>Bangalore – 560049<br><br><strong>Headquarters — Mumbai</strong><br>Sai Pooja, Tata Housing, near D-Mart,<br>Boisar East, Mumbai – 401501';
const officeHeading = document.querySelector('.contact-list p:first-child b');
if (officeHeading) officeHeading.innerHTML = '<i class="fa-solid fa-location-dot" aria-hidden="true"></i> Office Address';
document.querySelectorAll('.design-request-form label').forEach((label) => {
  if (label.textContent.includes('Estimated Budget')) label.remove();
});

// FormSubmit email integration for all enquiry forms.
document.querySelectorAll('.design-request-form, .consultation-form').forEach((form) => {
  form.action = 'https://formsubmit.co/infodesigncompany01@gmail.com';
  form.method = 'POST';
  form.querySelectorAll('button').forEach((button) => { button.type = 'submit'; });
  const subject = document.createElement('input');
  subject.type = 'hidden';
  subject.name = '_subject';
  subject.value = 'New Design Consultation Enquiry';
  form.appendChild(subject);
  const captcha = document.createElement('input');
  captcha.type = 'hidden';
  captcha.name = '_captcha';
  captcha.value = 'false';
  form.appendChild(captcha);
  const template = document.createElement('input');
  template.type = 'hidden';
  template.name = '_template';
  template.value = 'table';
  form.appendChild(template);
});

const successPopup = document.createElement('div');
successPopup.className = 'form-success-popup';
successPopup.innerHTML = '<div class="success-card"><button type="button" aria-label="Close">×</button><div class="success-check">✓</div><h3>Form Submitted Successfully</h3><p>Thank you for reaching out to Design Company. Our team will contact you within 24 hours.</p><small>For urgent assistance, you can call us directly.</small><a href="tel:+919886733904">Call Us&nbsp; · &nbsp;+91 98867 33904</a></div>';
document.body.appendChild(successPopup);
successPopup.querySelector('button').addEventListener('click', () => successPopup.classList.remove('open'));

document.querySelectorAll('.design-request-form, .consultation-form').forEach((form) => {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) { submitButton.disabled = true; submitButton.dataset.originalText = submitButton.textContent; submitButton.textContent = 'Submitting...'; }
    try {
      const response = await fetch(form.action, { method:'POST', body:new FormData(form), headers:{ Accept:'application/json' } });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      successPopup.classList.add('open');
    } catch (error) {
      window.alert('Form submit nahi ho paya. Please thodi der baad try karein.');
    } finally {
      if (submitButton) { submitButton.disabled = false; submitButton.textContent = submitButton.dataset.originalText || 'Submit'; }
    }
  });
});
