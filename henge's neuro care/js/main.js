/* =====================================================================
   MAIN.JS — Shared Utilities
   ===================================================================== */

// --- Navbar Scroll Effect ---
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.navbar-toggle');
  let drawer = document.querySelector('.navbar-drawer');
  let overlay = document.getElementById('drawer-overlay');
  const closeBtn = document.querySelector('.drawer-close');

  // Relocation: Move drawer to body to escape any transform containers
  if (drawer && drawer.parentElement !== document.body) {
    document.body.appendChild(drawer);
    if (overlay) document.body.appendChild(overlay);
  }

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  const toggleDrawer = (forceClose = false) => {
    if (!drawer) drawer = document.querySelector('.navbar-drawer');
    if (!overlay) overlay = document.getElementById('drawer-overlay');
    
    if (forceClose) {
      toggle?.classList.remove('active');
      drawer?.classList.remove('open');
      overlay?.classList.remove('active');
      document.body.style.overflow = '';
    } else {
      toggle?.classList.toggle('active');
      drawer?.classList.toggle('open');
      overlay?.classList.toggle('active');
      document.body.style.overflow = drawer?.classList.contains('open') ? 'hidden' : '';
    }
  };

  if (toggle) {
    toggle.addEventListener('click', () => toggleDrawer());
  }

  if (overlay) {
    overlay.addEventListener('click', () => toggleDrawer(true));
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => toggleDrawer(true));
  }

  if (drawer) {
    // Close drawer on link click
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => toggleDrawer(true));
    });
  }

  // Highlight active page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-menu a, .navbar-drawer a:not(.btn)').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// --- Scroll Reveal ---
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

// --- Smooth Scroll for Anchor Links ---
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });
}

// --- Utility: Generate Star Rating HTML ---
function generateStars(rating) {
  const percentage = rating;
  const fullStars = Math.floor(percentage / 20);
  const hasHalf = (percentage % 20) >= 10;
  let stars = '';
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars += '★';
    } else if (i === fullStars && hasHalf) {
      stars += '★';
    } else {
      stars += '☆';
    }
  }
  return stars;
}

// --- Utility: Format currency ---
function formatCurrency(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

// --- Premium Icons (SVG) ---
const ICONS = {
  hospital: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-home"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`,
  phone: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-phone"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.81 12.81 0 0 0 .62 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.62A2 2 0 0 1 22 16.92z"></path></svg>`,
  location: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-map-pin"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
  calendar: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-calendar"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,
  clock: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-clock"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
  user: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-user"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
  plus: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,
  heart: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
  activity: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>`,
  facebook: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>`,
  instagram: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
  youtube: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>`
};

// --- Speciality Icon Mapping ---
function getSpecialityIcon(specId) {
    const icons = {
        'cardiology': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
        'orthopedics': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.77 3.77z"></path></svg>`,
        'gynecology-obstetrics': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="5" r="3"></circle><path d="M12 22V8M5 12h14"></path></svg>`,
        'urology': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="M12 6v6l4 2"></path></svg>`,
        'neurosurgery': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a7 7 0 0 1 7 7c0 2.382-1.276 3.938-2.63 4.555a13.565 13.565 0 0 0-2.37 1.445c-.544.4-.87 1.027-.87 1.7V17h-2.26a1.35 1.35 0 0 0-1.35 1.35V21"></path><path d="M16 8h.01"></path><path d="M8 8h.01"></path><path d="M12 12h.01"></path></svg>`,
        'internal-medicine': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.5 16.5c-1.5 0-3-1-3-2.5s1.5-2.5 3-2.5 3 1 3 2.5-1.5 2.5-3 2.5z"></path><path d="M19.5 16.5c-1.5 0-3-1-3-2.5s1.5-2.5 3-2.5 3 1 3 2.5-1.5 2.5-3 2.5z"></path><path d="M12 3v18"></path><path d="M12 12h7.5"></path><path d="M12 12H4.5"></path></svg>`
    };
    return icons[specId] || ICONS.hospital;
}

// --- Navbar HTML Generator ---
function getNavbarHTML(activePage) {
  return `
    <nav class="navbar" id="navbar">
      <div class="container">
        <a href="index.html" class="navbar-logo">
          <div class="logo-icon">${ICONS.hospital}</div>
          <span>Sai <span class="highlight">Thunga</span></span>
        </a>
        
        <div class="navbar-menu">
          <a href="index.html" ${activePage === 'home' ? 'class="active"' : ''}>Home</a>
          <a href="doctors.html" ${activePage === 'doctors' ? 'class="active"' : ''}>Doctors</a>
          <a href="specialities.html" ${activePage === 'specialities' ? 'class="active"' : ''}>Specialities</a>
          <a href="about.html" ${activePage === 'about' ? 'class="active"' : ''}>About</a>
          <a href="contact.html" ${activePage === 'contact' ? 'class="active"' : ''}>Contact</a>
        </div>

        <div class="navbar-cta">
          <a href="tel:+919876543210" class="navbar-phone">${ICONS.phone} Call Us</a>
          <a href="https://calendar.app.google/rbKjCAunmJMzYnWp9" target="_blank" class="btn btn-primary btn-sm" id="nav-book-btn">Book Appointment</a>
        </div>

        <div class="navbar-toggle" id="navbar-toggle">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>

    <!-- Refactored: Drawer moved outside the main navbar to prevent containing block issues -->
    <div class="navbar-drawer" id="navbar-drawer">
      <div class="drawer-header">
         <div class="navbar-logo">
            <div class="logo-icon">${ICONS.hospital}</div>
            <span>Sai <span class="highlight">Thunga</span></span>
         </div>
         <button class="drawer-close" aria-label="Close menu">&times;</button>
      </div>
      <div class="drawer-links">
        <a href="index.html" ${activePage === 'home' ? 'class="active"' : ''}>Home</a>
        <a href="doctors.html" ${activePage === 'doctors' ? 'class="active"' : ''}>Our Doctors</a>
        <a href="specialities.html" ${activePage === 'specialities' ? 'class="active"' : ''}>Specialities</a>
        <a href="about.html" ${activePage === 'about' ? 'class="active"' : ''}>About Hospital</a>
        <a href="testimonials.html" ${activePage === 'testimonials' ? 'class="active"' : ''}>Patient Stories</a>
        <a href="contact.html" ${activePage === 'contact' ? 'class="active"' : ''}>Contact Us</a>
      </div>
      <div class="drawer-cta">
        <a href="tel:+919876543210" class="btn btn-secondary w-full">${ICONS.phone} Call Now</a>
        <a href="https://calendar.app.google/rbKjCAunmJMzYnWp9" target="_blank" class="btn btn-primary w-full">Book Appointment</a>
      </div>
    </div>
    <div class="drawer-overlay" id="drawer-overlay"></div>
  `;
}

// --- Footer HTML Generator ---
function getFooterHTML() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-logo">
              <div class="logo-icon">${ICONS.hospital}</div>
              <span>Sai Thunga Hospitals</span>
            </div>
            <p>A premier multi-speciality hospital in HSR Layout, Bangalore. Delivering comprehensive and compassionate care with cutting-edge technology.</p>
            <div class="footer-social">
              <a href="#" aria-label="Facebook">${ICONS.facebook}</a>
              <a href="#" aria-label="Instagram">${ICONS.instagram}</a>
              <a href="#" aria-label="YouTube">${ICONS.youtube}</a>
            </div>
          </div>

          <div class="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="doctors.html">Our Doctors</a></li>
              <li><a href="specialities.html">Specialities</a></li>
              <li><a href="about.html">About Us</a></li>
              <li><a href="testimonials.html">Patient Stories</a></li>
              <li><a href="contact.html">Contact Us</a></li>
            </ul>
          </div>

          <div class="footer-column">
            <h4>Specialities</h4>
            <ul>
              <li><a href="speciality-detail.html?id=cardiology">Cardiology</a></li>
              <li><a href="speciality-detail.html?id=orthopedics">Orthopedics</a></li>
              <li><a href="speciality-detail.html?id=neurosurgery">Neurosurgery</a></li>
              <li><a href="speciality-detail.html?id=gynecology-obstetrics">Gynecology</a></li>
              <li><a href="speciality-detail.html?id=ent">ENT</a></li>
              <li><a href="speciality-detail.html?id=urology">Urology</a></li>
            </ul>
          </div>

          <div class="footer-column footer-contact">
            <h4>Contact</h4>
            <div class="footer-contact-item">
              <div class="icon">${ICONS.location}</div>
              <div class="info">
                <span>187/269, Outer Ring Rd, Agara Village, 1st Sector, HSR Layout, Bengaluru 560102</span>
              </div>
            </div>
            <div class="footer-contact-item">
              <div class="icon">${ICONS.phone}</div>
              <div class="info">
                <a href="tel:+919876543210">+91 98765 43210</a>
              </div>
            </div>
            <div class="footer-contact-item">
              <div class="icon">${ICONS.clock}</div>
              <div class="info">
                <span>Open 24 x 7</span>
              </div>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; 2025 Sai Thunga Hospitals. All rights reserved.</p>
          <div class="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>

    <!-- Mobile CTA Bar -->
    <div class="mobile-cta-bar">
      <div class="cta-buttons">
        <a href="tel:+919876543210" class="btn btn-secondary">${ICONS.phone} Call</a>
        <a href="https://calendar.app.google/rbKjCAunmJMzYnWp9" target="_blank" class="btn btn-primary">${ICONS.calendar} Book</a>
      </div>
    </div>
  `;
}

// --- Initialize Common Elements ---
function initCommon(activePage) {
  // Inject navbar
  const navContainer = document.getElementById('navbar-container');
  if (navContainer) {
    navContainer.innerHTML = getNavbarHTML(activePage);
  }

  // Inject footer
  const footerContainer = document.getElementById('footer-container');
  if (footerContainer) {
    footerContainer.innerHTML = getFooterHTML();
  }

  // Init behaviors
  initNavbar();
  initScrollReveal();
  initSmoothScroll();
}

// --- DOMContentLoaded: Auto-detect page ---
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.getAttribute('data-page') || 'home';
  initCommon(page);
});
