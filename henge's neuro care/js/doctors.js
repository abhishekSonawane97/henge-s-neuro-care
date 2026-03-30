/* =====================================================================
   DOCTORS.JS — Doctor Listing Page Logic
   ===================================================================== */

let allDoctors = [];

document.addEventListener('DOMContentLoaded', () => {
  loadDoctors();
});

async function loadDoctors() {
  try {
    const response = await fetch('data/doctors.json');
    const data = await response.json();
    allDoctors = data.doctors;

    populateFilter();
    renderDoctors(allDoctors);
    setupListeners();
  } catch (error) {
    console.error('Error loading doctors:', error);
  }
}

function populateFilter() {
  const select = document.getElementById('speciality-filter');
  if (!select) return;

  const specialities = [...new Set(allDoctors.map(d => d.speciality))].sort();
  
  specialities.forEach(spec => {
    const option = document.createElement('option');
    option.value = spec;
    option.textContent = spec;
    select.appendChild(option);
  });
}

function renderDoctors(doctors) {
  const grid = document.getElementById('doctors-list');
  const noResults = document.getElementById('no-results');
  const countEl = document.getElementById('result-count');
  
  if (!grid) return;

  if (doctors.length === 0) {
    grid.style.display = 'none';
    noResults.style.display = 'block';
    countEl.textContent = '0 doctors found';
    return;
  }

  grid.style.display = '';
  noResults.style.display = 'none';
  countEl.textContent = `${doctors.length} doctor${doctors.length > 1 ? 's' : ''} found`;

  grid.innerHTML = doctors.map(doc => `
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
          <span class="rating-text">${doc.rating}% (${doc.votes})</span>
        </div>
      </div>
      <div class="doctor-card-meta">
        <div class="meta-item">${ICONS.calendar} ${doc.timings}</div>
      </div>
      ${doc.patientStories ? `<div class="doctor-card-meta"><div class="meta-item"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg> ${doc.patientStories} Patient Stories</div></div>` : ''}
      <div class="doctor-card-actions">
        <a href="doctor-detail.html?id=${doc.id}" class="btn btn-secondary btn-sm">View Profile</a>
        <a href="${doc.google_booking_link}" target="_blank" class="btn btn-primary btn-sm">Book Now</a>
      </div>
    </div>
  `).join('');

  // Re-init scroll reveal for new elements
  initScrollReveal();
}

function setupListeners() {
  const searchInput = document.getElementById('doctor-search');
  const filterSelect = document.getElementById('speciality-filter');

  if (searchInput) {
    searchInput.addEventListener('input', filterDoctors);
  }

  if (filterSelect) {
    filterSelect.addEventListener('change', filterDoctors);
  }
}

function filterDoctors() {
  const searchTerm = document.getElementById('doctor-search')?.value.toLowerCase() || '';
  const speciality = document.getElementById('speciality-filter')?.value || '';

  const filtered = allDoctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm) ||
                          doc.speciality.toLowerCase().includes(searchTerm) ||
                          doc.qualification.toLowerCase().includes(searchTerm);
    const matchesSpeciality = !speciality || doc.speciality === speciality;
    return matchesSearch && matchesSpeciality;
  });

  renderDoctors(filtered);
}
