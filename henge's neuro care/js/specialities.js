/* =====================================================================
   SPECIALITIES.JS — Specialities Listing Logic
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    loadSpecialities();
});

async function loadSpecialities() {
    try {
        const response = await fetch('data/specialities.json');
        const data = await response.json();
        const list = document.getElementById('specialities-list');
        
        if (!list) return;

        list.innerHTML = data.specialities.map(spec => `
            <div class="card speciality-card reveal">
                <div class="speciality-icon">
                    ${getSpecialityIcon(spec.id)}
                </div>
                <h3>${spec.name}</h3>
                <p>${spec.description}</p>
                <div class="doctor-count">
                    ${ICONS.user} ${spec.doctorCount} Doctors
                </div>
                <a href="speciality-detail.html?id=${spec.id}" class="btn btn-ghost">View Details →</a>
            </div>
        `).join('');

        initScrollReveal();
    } catch (error) {
        console.error('Error loading specialities:', error);
    }
}
