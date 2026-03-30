/* =====================================================================
   SPECIALITY-DETAIL.JS — Specific Speciality Logic
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initSpecialityDetail();
});

async function initSpecialityDetail() {
    const params = new URLSearchParams(window.location.search);
    const specId = params.get('id');

    if (!specId) {
        window.location.href = 'specialities.html';
        return;
    }

    try {
        const [specRes, doctorsRes] = await Promise.all([
            fetch('data/specialities.json'),
            fetch('data/doctors.json')
        ]);

        const specData = await specRes.json();
        const doctorsData = await doctorsRes.json();

        const speciality = specData.specialities.find(s => s.id === specId);

        if (!speciality) {
            window.location.href = 'specialities.html';
            return;
        }

        renderSpeciality(speciality);
        renderSpecialityDoctors(speciality, doctorsData.doctors);
    } catch (error) {
        console.error('Error initializing speciality detail:', error);
    }
}

function renderSpeciality(spec) {
    document.title = `${spec.name} | Sai Thunga Hospitals`;
    document.getElementById('spec-name').textContent = spec.name;
    document.getElementById('spec-desc').textContent = spec.description;
    document.getElementById('spec-icon').innerHTML = `<span>${spec.icon}</span>`;

    const conditionsList = document.getElementById('spec-conditions');
    conditionsList.innerHTML = spec.conditions.map(c => `
      <div class="condition-item">${c}</div>
    `).join('');

    initScrollReveal();
}

function renderSpecialityDoctors(spec, allDoctors) {
    const doctorsList = document.getElementById('spec-doctors-list');
    
    // Filter doctors that belong to this speciality
    const relevantDoctors = allDoctors.filter(d => 
        d.speciality.toLowerCase().includes(spec.name.toLowerCase()) || 
        (d.specialities && d.specialities.some(s => s.toLowerCase().includes(spec.name.toLowerCase())))
    );

    if (relevantDoctors.length === 0) {
        doctorsList.innerHTML = '<p class="text-secondary">Explore all our expert specialists in the general directory.</p>';
        return;
    }

    doctorsList.innerHTML = relevantDoctors.map(doc => `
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
            🕐 <span class="value">${doc.experience} yrs</span> exp
          </div>
        </div>
        <div class="doctor-card-actions">
          <a href="doctor-detail.html?id=${doc.id}" class="btn btn-secondary btn-sm">View Profile</a>
          <a href="${doc.google_booking_link}" target="_blank" class="btn btn-primary btn-sm">Book Now</a>
        </div>
      </div>
    `).join('');

    initScrollReveal();
}
