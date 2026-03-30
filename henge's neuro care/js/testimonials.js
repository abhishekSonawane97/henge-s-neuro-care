/* =====================================================================
   TESTIMONIALS.JS — Patient Stories Logic
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    loadAllTestimonials();
});

async function loadAllTestimonials() {
    try {
        const response = await fetch('data/testimonials.json');
        const data = await response.json();
        const list = document.getElementById('testimonials-list');

        if (!list) return;

        list.innerHTML = data.testimonials.map(t => `
            <div class="testimonial-card reveal">
                <div class="quote-mark">"</div>
                <div class="review-rating">${generateStars(t.rating * 20)}</div>
                <p class="review-text">${t.review}</p>
                <div class="highlights">
                    ${t.highlights ? t.highlights.map(h => `<span class="testimonial-highlight">${h}</span>`).join('') : ''}
                </div>
                <div class="reviewer" style="margin-top: var(--space-xl);">
                    <div class="reviewer-avatar">${t.patientName.charAt(0)}</div>
                    <div class="reviewer-info">
                        <h4>${t.patientName} ${t.verified ? '<span class="badge badge-green">✓ Verified</span>' : ''}</h4>
                        <p>Visited ${t.doctorName} (${t.doctorSpeciality}) — ${t.timeAgo}</p>
                    </div>
                </div>
            </div>
        `).join('');

        initScrollReveal();
    } catch (error) {
        console.error('Error loading testimonials:', error);
    }
}
