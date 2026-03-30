/* =====================================================================
   HOME.JS — Homepage Dynamic Content
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  loadSpecialities();
  loadFeaturedDoctors();
  loadTestimonials();
});

// --- Load Specialities Preview (top 8) ---
async function loadSpecialities() {
  try {
    const response = await fetch('data/specialities.json');
    const data = await response.json();
    const grid = document.getElementById('specialities-grid');
    if (!grid) return;

    const specialities = data.specialities.slice(0, 8);
    
    grid.innerHTML = specialities.map(spec => `
      <a href="speciality-detail.html?id=${spec.id}" class="card speciality-card reveal">
        <div class="speciality-icon">
          ${getSpecialityIcon(spec.id)}
        </div>
        <h3>${spec.name}</h3>
        <p>${spec.description.substring(0, 80)}...</p>
        <div class="doctor-count">
          ${ICONS.user} ${spec.doctorCount} Doctors
        </div>
      </a>
    `).join('');

    // Re-init reveal for dynamically added elements
    initScrollReveal();
  } catch (error) {
    console.error('Error loading specialities:', error);
  }
}

// --- Load Featured Doctors (top 4) ---
async function loadFeaturedDoctors() {
  try {
    const response = await fetch('data/doctors.json');
    const data = await response.json();
    const grid = document.getElementById('doctors-grid');
    if (!grid) return;

    // Pick top-rated doctors
    const featured = data.doctors
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4);

    grid.innerHTML = featured.map(doc => `
      <div class="card doctor-card reveal">
        <div class="doctor-card-header">
          <div class="doctor-card-photo">
            <img src="${doc.image}" alt="${doc.name}" loading="lazy">
          </div>
          <div class="doctor-card-info">
            <h3>${doc.name}</h3>
            <span class="speciality">${doc.speciality}</span>
            <span class="qualification">${doc.qualification}</span>
          </div>
        </div>
        <div class="doctor-card-meta">
          <div class="meta-item">
            ${ICONS.clock} <span class="value">${doc.experience} yrs</span> exp
          </div>
          <div class="meta-item">
            ${ICONS.phone.replace('width="20"', 'width="16"')} <span class="value">${formatCurrency(doc.fees)}</span>
          </div>
          <div class="meta-item">
            <span class="rating-stars">${generateStars(doc.rating)}</span>
            <span class="rating-text">${doc.rating}%</span>
          </div>
        </div>
        <div class="doctor-card-meta">
          <div class="meta-item">
            ${ICONS.calendar} ${doc.timings}
          </div>
        </div>
        <div class="doctor-card-actions">
          <a href="doctor-detail.html?id=${doc.id}" class="btn btn-secondary btn-sm">View Profile</a>
          <a href="${doc.google_booking_link}" target="_blank" class="btn btn-primary btn-sm">Book Now</a>
        </div>
      </div>
    `).join('');

    initScrollReveal();
  } catch (error) {
    console.error('Error loading doctors:', error);
  }
}

// --- Load Testimonials (top 3) ---
async function loadTestimonials() {
  try {
    const response = await fetch('data/testimonials.json');
    const data = await response.json();
    const grid = document.getElementById('testimonials-grid');
    if (!grid) return;

    const testimonials = data.testimonials.slice(0, 3);

    grid.innerHTML = testimonials.map(t => `
      <div class="testimonial-card reveal">
        <div class="quote-mark">"</div>
        <p class="review-text">${t.review}</p>
        <div class="reviewer">
          <div class="reviewer-avatar">${t.patientName.charAt(0)}</div>
          <div class="reviewer-info">
            <h4>${t.patientName} ${t.verified ? '<span class="badge badge-green">✓ Verified</span>' : ''}</h4>
            <p>Visited ${t.doctorName} (${t.doctorSpeciality})</p>
          </div>
        </div>
      </div>
    `).join('');

    initScrollReveal();
  } catch (error) {
    console.error('Error loading testimonials:', error);
  }
}
