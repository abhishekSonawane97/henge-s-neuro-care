````
=====================================================================
SAI THUNGA HOSPITAL WEBSITE
DETAILED REQUIREMENT + FLOW DOCUMENT (STATIC SITE - HTML/CSS/JS ONLY)
=====================================================================

PROJECT TYPE:
- Static Website (No backend)
- Hosted on Cloudflare Pages
- Tech: HTML + CSS + Vanilla JS ONLY

PRIMARY OBJECTIVE:
- Enable patients to discover doctors
- Allow booking via Google Calendar links
- Build trust using hospital information + testimonials
- Generate leads via call / WhatsApp / booking links

---------------------------------------------------------------------
1. GLOBAL WEBSITE ARCHITECTURE
---------------------------------------------------------------------

PAGES:

1. index.html                → Homepage
2. about.html                → About hospital
3. doctors.html              → All doctors listing
4. doctor-detail.html        → Individual doctor page (dynamic via JS)
5. specialities.html         → All departments
6. speciality-detail.html    → Individual speciality
7. contact.html              → Contact + map + CTA
8. testimonials.html         → Patient stories

TOTAL: 8 pages

---------------------------------------------------------------------
2. CORE USER FLOW (END TO END STORY)
---------------------------------------------------------------------

STEP 1: USER ENTRY

- User lands on homepage (via Google / Ads / Direct)
- Sees:
  - Hospital name: Sai Thunga Hospitals
  - Tagline: Multi-Speciality Care with Compassion
  - Key highlights:
    - 4.0 Rating
    - 60 Beds
    - 38 Doctors
    - 24x7 Open
    - 3 Ambulances

PRIMARY CTA VISIBLE:
- "Book Appointment"
- "Call Now"
- "WhatsApp"

--------------------------------------------------

STEP 2: USER EXPLORES DOCTORS

User clicks:
→ "Find Doctors" OR scrolls to doctor section

Redirect:
→ doctors.html

Page shows:
- List of all doctors (38 total)

Each doctor card contains:
- Name
- Speciality
- Experience
- Consultation Fees
- Timings
- Rating
- "View Profile"
- "Book Appointment"

--------------------------------------------------

STEP 3: USER OPENS DOCTOR PROFILE

User clicks:
→ "View Profile"

Redirect:
→ doctor-detail.html?id=doctor_slug

JS reads ID from URL and loads data from JSON

Doctor Detail Page contains:

SECTION 1: Basic Info
- Name
- Photo
- Speciality
- Experience
- Qualifications

SECTION 2: Availability
- Days + Time slots

SECTION 3: Fees
- Consultation price

SECTION 4: About Doctor
- Description

SECTION 5: Patient Reviews
- Static testimonials

SECTION 6: CTA (IMPORTANT)
- "Book Appointment"
- "Call Hospital"
- "WhatsApp"

--------------------------------------------------

STEP 4: BOOKING FLOW

User clicks:
→ "Book Appointment"

Action:
→ Opens Google Calendar Appointment Link in new tab

Example:
https://calendar.google.com/appointments/schedules/doctor_xyz

--------------------------------------------------

STEP 5: GOOGLE CALENDAR FLOW

- User sees available slots
- Selects date + time
- Enters:
  - Name
  - Email
  - Phone (optional)

- Confirms booking

--------------------------------------------------

STEP 6: CONFIRMATION

- Google sends confirmation email
- Hospital staff can access calendar
- Appointment is scheduled

END FLOW

---------------------------------------------------------------------
3. DATA STRUCTURE (STATIC JSON)
---------------------------------------------------------------------

File: /data/doctors.json

{
  "doctors": [
    {
      "id": "ramnaresh-soudri",
      "name": "Dr. Ramnaresh Soudri",
      "speciality": "Cardiologist",
      "experience": 19,
      "fees": 1500,
      "timings": "Mon-Sat 5:00 PM - 6:00 PM",
      "rating": 95,
      "qualification": "MBBS, MD, DM Cardiology",
      "image": "/images/doctors/ramnaresh.jpg",
      "google_booking_link": "https://calendar.google.com/appointments/schedules/xyz1"
    },
    {
      "id": "mahesh-meda",
      "name": "Dr. Mahesh Meda",
      "speciality": "ENT Specialist",
      "experience": 30,
      "fees": 700,
      "timings": "Mon-Sun 11:30 AM - 12:30 PM, 6:30 PM - 8:30 PM",
      "rating": 72,
      "qualification": "MBBS, DLO, DNB",
      "image": "/images/doctors/mahesh.jpg",
      "google_booking_link": "https://calendar.google.com/appointments/schedules/xyz2"
    }
  ]
}

---------------------------------------------------------------------
4. COMPONENT STRUCTURE
---------------------------------------------------------------------

COMMON COMPONENTS:

1. Navbar
2. Footer
3. Doctor Card
4. CTA Buttons
5. Section Headers

--------------------------------------------------

DOCTOR CARD STRUCTURE:

<div class="doctor-card">
  <img src="doctor.jpg" />
  <h3>Doctor Name</h3>
  <p>Speciality</p>
  <p>Experience</p>
  <p>Fees</p>
  <a href="doctor-detail.html?id=slug">View Profile</a>
  <a href="google_link" target="_blank">Book Appointment</a>
</div>

---------------------------------------------------------------------
5. JAVASCRIPT LOGIC
---------------------------------------------------------------------

FILE: doctors.js

FUNCTIONALITIES:

1. Load JSON
2. Render doctor list
3. Handle routing (query params)
4. Render doctor detail

--------------------------------------------------

GET PARAM FUNCTION:

function getDoctorId() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

--------------------------------------------------

RENDER DOCTOR DETAIL:

function renderDoctorDetail(doctor) {
  document.getElementById("name").innerText = doctor.name;
  document.getElementById("speciality").innerText = doctor.speciality;
  document.getElementById("experience").innerText = doctor.experience;
  document.getElementById("fees").innerText = doctor.fees;

  document.getElementById("bookBtn").href = doctor.google_booking_link;
}

---------------------------------------------------------------------
6. GOOGLE CALENDAR SETUP (PER DOCTOR)
---------------------------------------------------------------------

FOR EACH DOCTOR:

1. Create Google Calendar
2. Create Appointment Schedule
3. Configure:
   - Working days
   - Time slots
   - Slot duration
4. Copy booking link
5. Paste in JSON

---------------------------------------------------------------------
7. CONTACT PAGE DETAILS
---------------------------------------------------------------------

INCLUDE:

- Address:
  187/269, Outer Ring Rd, Agara Village,
  1st Sector, HSR Layout, Bengaluru 560102

- Map (iframe)

- Phone number (click to call)

- WhatsApp button

---------------------------------------------------------------------
8. DESIGN GUIDELINES
---------------------------------------------------------------------

COLOR:
- Primary: Blue (#0A66C2)
- Secondary: White
- Accent: Light Grey

TYPOGRAPHY:
- Clean sans-serif

STYLE:
- Card-based layout
- Mobile-first responsive
- Clear CTAs

---------------------------------------------------------------------
9. PERFORMANCE REQUIREMENTS
---------------------------------------------------------------------

- Load time < 2s
- Optimize images
- Lazy loading
- Minified CSS/JS

---------------------------------------------------------------------
10. SEO BASICS
---------------------------------------------------------------------

- Meta title + description per page
- H1, H2 structure
- Alt tags for images
- Sitemap.xml


```id="8k2nfs"
=====================================================================
SAI THUNGA HOSPITAL WEBSITE
DESIGN SYSTEM & VISUAL EXPERIENCE GUIDELINES
(PREMIUM • CALM • TRUST-DRIVEN)
=====================================================================

DESIGN OBJECTIVE:
- First impression = “This place feels safe”
- Emotional tone = Calm, clean, professional, premium
- Visual feeling = Hospital + luxury clinic hybrid (not corporate, not flashy)

KEY DESIGN PRINCIPLES:
1. CLARITY OVER DECORATION
2. WHITESPACE = TRUST
3. HUMAN FACES = COMFORT
4. SOFT COLORS = CALMNESS
5. CONSISTENCY = PREMIUM FEEL

---------------------------------------------------------------------
1. COLOR SYSTEM (VERY IMPORTANT)
---------------------------------------------------------------------

PRIMARY COLOR:
- Deep Medical Blue → #0B5ED7
  Usage: Buttons, headings, links

SECONDARY COLOR:
- Soft Sky Blue → #E7F1FF
  Usage: Background sections, highlights

ACCENT COLOR:
- Healing Green → #22C55E
  Usage: Success, availability, "Open Now"

NEUTRAL COLORS:
- White → #FFFFFF (main background)
- Light Grey → #F5F7FA (section separation)
- Medium Grey → #6B7280 (secondary text)
- Dark Grey → #1F2937 (primary text)

DIVIDER:
- Subtle line → #E5E7EB

HOVER STATES:
- Blue hover → #084298
- Green hover → #16A34A

GRADIENT (OPTIONAL HERO):
- linear-gradient(135deg, #0B5ED7, #3B82F6)

---------------------------------------------------------------------
2. TYPOGRAPHY SYSTEM
---------------------------------------------------------------------

FONT FAMILY:
- Primary: "Inter", sans-serif
- Fallback: system-ui, Arial

WHY:
- Clean, modern, highly readable
- Used by premium SaaS + healthcare brands

--------------------------------------------------

FONT SCALE:

H1 (Hero Title):
- 40px desktop / 28px mobile
- Weight: 700

H2 (Section Title):
- 28px desktop / 22px mobile
- Weight: 600

H3 (Card Titles):
- 20px
- Weight: 600

BODY TEXT:
- 16px
- Weight: 400
- Line-height: 1.6

SMALL TEXT:
- 14px
- Color: #6B7280

--------------------------------------------------

TEXT STYLE RULES:

- Avoid long paragraphs
- Use short, reassuring sentences
- Example tone:
  ❌ "We provide comprehensive healthcare solutions"
  ✅ "Care you can trust. Doctors you can rely on."

---------------------------------------------------------------------
3. LAYOUT SYSTEM
---------------------------------------------------------------------

CONTAINER:

max-width: 1200px;
margin: 0 auto;
padding: 0 20px;

--------------------------------------------------

GRID:

- Desktop: 3 or 4 column grid
- Tablet: 2 column
- Mobile: 1 column

--------------------------------------------------

SPACING SYSTEM (VERY IMPORTANT):

- Section padding: 60px top & bottom
- Card padding: 20px
- Gap between cards: 20px
- Button padding: 12px 20px

Whitespace = premium feel

---------------------------------------------------------------------
4. NAVBAR DESIGN
---------------------------------------------------------------------

STYLE:
- Sticky top
- White background
- Light shadow

CONTENT:
- Logo (left)
- Menu (center/right):
  Home | Doctors | Specialities | About | Contact

CTA BUTTON (IMPORTANT):
- "Book Appointment"
- Blue background
- Rounded corners

HEIGHT:
- 70px

---------------------------------------------------------------------
5. HERO SECTION DESIGN
---------------------------------------------------------------------

LAYOUT:
- Left: Text
- Right: Image (hospital / doctor)

CONTENT:
- Heading:
  "Advanced Care. Compassionate Doctors."

- Subtext:
  "Multi-speciality hospital in HSR Layout, Bangalore"

- CTA:
  [Book Appointment] (Primary)
  [Call Now] (Secondary)

BACKGROUND:
- Soft gradient OR light blue

IMAGE STYLE:
- Real hospital / doctors
- No stock-looking fake images

---------------------------------------------------------------------
6. DOCTOR CARD DESIGN
---------------------------------------------------------------------

CARD STYLE:
- White background
- Border: 1px solid #E5E7EB
- Border-radius: 12px
- Hover: subtle shadow

--------------------------------------------------

CONTENT:

[ Doctor Image (rounded) ]

Dr. Name
Speciality
Experience
Fees

[ View Profile ] (text link)
[ Book Appointment ] (button)

--------------------------------------------------

HOVER EFFECT:
- Lift slightly (transform: translateY(-4px))
- Add soft shadow

---------------------------------------------------------------------
7. BUTTON DESIGN SYSTEM
---------------------------------------------------------------------

PRIMARY BUTTON:
- Background: #0B5ED7
- Color: white
- Border-radius: 8px
- Font-weight: 600

SECONDARY BUTTON:
- Border: 1px solid #0B5ED7
- Color: #0B5ED7
- Background: transparent

WHATSAPP BUTTON:
- Background: #22C55E
- Icon + text

--------------------------------------------------

STATES:

Hover:
- Slight darkening

Active:
- Slight scale down (0.98)

---------------------------------------------------------------------
8. TRUST ELEMENTS (CRITICAL)
---------------------------------------------------------------------

MUST INCLUDE:

1. Ratings:
   ⭐ 4.0 (381 reviews)

2. Stats:
   - 60 Beds
   - 38 Doctors
   - 24x7 Open

3. Testimonials:
   - Real patient stories

4. Doctor Photos:
   - Real images (not avatars)

5. Certifications (if available)

--------------------------------------------------

TRUST SECTION DESIGN:

- Light background (#F5F7FA)
- Icons + text
- Clean spacing

---------------------------------------------------------------------
9. TESTIMONIAL DESIGN
---------------------------------------------------------------------

CARD STYLE:
- Soft background (#F9FAFB)
- Italic text
- Rounded corners

CONTENT:

"Doctor explained everything clearly and made us comfortable"

- Patient Name

OPTIONAL:
- Star rating

---------------------------------------------------------------------
10. CONTACT & MAP SECTION
---------------------------------------------------------------------

LAYOUT:

Left:
- Address
- Phone
- Timings

Right:
- Google Map iframe

--------------------------------------------------

CTA:
- Call Now
- Get Directions

---------------------------------------------------------------------
11. FOOTER DESIGN
---------------------------------------------------------------------

BACKGROUND:
- Dark (#1F2937)

TEXT:
- Light (#D1D5DB)

CONTENT:
- Quick links
- Contact info
- Social links (optional)

---------------------------------------------------------------------
12. MICRO-INTERACTIONS
---------------------------------------------------------------------

ADD SUBTLE LIFE:

- Button hover animations
- Card hover lift
- Smooth scrolling
- Fade-in sections (optional JS)

NO HEAVY ANIMATIONS ❌

---------------------------------------------------------------------
13. MOBILE DESIGN RULES
---------------------------------------------------------------------

- Sticky bottom CTA:
  [ Call ] [ Book ]

- Larger buttons
- Single column layout
- Minimal text

---------------------------------------------------------------------
14. IMAGE GUIDELINES
---------------------------------------------------------------------

- Use real hospital images
- Bright lighting
- Clean environment

AVOID:
- Dark images
- Stock photos with fake smiles

---------------------------------------------------------------------
15. UX PRINCIPLES
---------------------------------------------------------------------

USER SHOULD FEEL:

- "I trust this place"
- "Booking is easy"
- "Doctors are experienced"

--------------------------------------------------

KEY RULE:

Every section must answer:
→ "Why should I trust this hospital?"

---------------------------------------------------------------------
16. FINAL DESIGN CHECKLIST
---------------------------------------------------------------------

✔ Clean layout
✔ Consistent spacing
✔ Clear CTAs
✔ Fast loading
✔ Mobile optimized
✔ Real content (no placeholders)

````
