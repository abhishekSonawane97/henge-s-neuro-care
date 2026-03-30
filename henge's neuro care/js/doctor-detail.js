/* =====================================================================
   DOCTOR-DETAIL.JS — Logic for Individual doctor page
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initDoctorDetail();
});

async function initDoctorDetail() {
    const params = new URLSearchParams(window.location.search);
    const doctorId = params.get('id');

    if (!doctorId) {
        window.location.href = 'doctors.html';
        return;
    }

    try {
        const [doctorsRes, testimonialsRes] = await Promise.all([
            fetch('data/doctors.json'),
            fetch('data/testimonials.json')
        ]);

        const doctorsData = await doctorsRes.json();
        const testimonialsData = await testimonialsRes.json();

        const doctor = doctorsData.doctors.find(d => d.id === doctorId);

        if (!doctor) {
            window.location.href = 'doctors.html';
            return;
        }

        renderDoctor(doctor);
        renderTestimonials(doctor, testimonialsData.testimonials);
    } catch (error) {
        console.error('Error initializing doctor detail:', error);
    }
}

function renderDoctor(doctor) {
    document.title = `${doctor.name} | Sai Thunga Hospitals`;
    document.getElementById('doctor-name').textContent = doctor.name;
    document.getElementById('doctor-speciality').textContent = doctor.speciality;
    document.getElementById('doctor-qualification').textContent = doctor.qualification;
    document.getElementById('doctor-exp').textContent = `${doctor.experience}+ yrs`;
    document.getElementById('doctor-rating').textContent = `${doctor.rating}%`;
    document.getElementById('doctor-about').textContent = doctor.about;
    document.getElementById('doctor-fees').textContent = formatCurrency(doctor.fees);

    const profileImageContainer = document.getElementById('profile-image-container');
    profileImageContainer.innerHTML = `<img src="${doctor.image}" alt="${doctor.name}">`;

    const bookBtn = document.getElementById('book-btn');
    bookBtn.href = "#booking-calendar";
    // Target blank removed as it scrolls internally now

    const availabilityGrid = document.getElementById('availability-grid');
    availabilityGrid.innerHTML = `
        <div class="timing-item">
            <span class="timing-day">Timings at Hospital</span>
            <span class="timing-hours">${doctor.timings}</span>
        </div>
    `;

    // Render Luxury Booking Calendar
    const luxuryContainer = document.getElementById('luxury-calendar-container');
    const bookingUrl = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3vSJbS2aM2fzqmEHskiMK5KEuot9ChsIl_pcS2CR_qBg4uazyLIFYsjmQ-YLlTY4b71U-fQuTk?gv=true";
    
    luxuryContainer.innerHTML = `
        <iframe 
            src="${bookingUrl}" 
            style="border: 0" 
            width="100%" 
            height="700" 
            frameborder="0" 
            title="Schedule appointment with ${doctor.name}">
        </iframe>
    `;

    initScrollReveal();
    initPremiumInteractions();
}

function renderTestimonials(doctor, allTestimonials) {
    const reviewsList = document.getElementById('reviews-list');
    
    // Filter testimonials that belong to this doctor
    const relevantTestimonials = allTestimonials.filter(t => t.doctorName === doctor.name);

    if (relevantTestimonials.length === 0) {
        reviewsList.innerHTML = '<p class="text-secondary">No reviews available yet for this doctor.</p>';
        return;
    }

    reviewsList.innerHTML = relevantTestimonials.map(t => `
        <div class="review-card">
            <div class="review-header">
                <span class="reviewer-name">${t.patientName}</span>
                <span class="review-date">${t.timeAgo}</span>
            </div>
            <div class="review-rating">${generateStars(t.rating * 20)}</div>
            <p class="review-text">${t.review}</p>
        </div>
    `).join('');
}

function initPremiumInteractions() {
    // Parallax Effect for Profile Image
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const profileImg = document.querySelector('.profile-image img');
        if (profileImg) {
            profileImg.style.transform = `translateY(${Math.min(scrolled * 0.1, 50)}px)`;
        }
    });

    // Staggered Entrance for Stats and Content Blocks
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, index * 100);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.stat-box, .content-block').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}
