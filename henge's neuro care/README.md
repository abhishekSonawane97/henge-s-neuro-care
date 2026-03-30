# 🏥 Sai Thunga Hospitals — Premium Healthcare Digital Platform

A high-fidelity, performance-optimized, and trust-driven digital presence for **Sai Thunga Hospitals**, located in HSR Layout, Bengaluru. This platform is engineered to transition the hospital from a standard medical site to a **digital authority** in healthcare through modern UI practices and a seamless patient experience.

---

## 🌟 Project Philosophy: "Midnight Medical"

The website follows the **"Midnight Medical"** design system — a sophisticated shift away from generic medical blue towards a palette of authority, precision, and luxury.

### 🎨 Design System
- **Palette**: 
    - **Primary**: Deep Charcoal (`#12141D`) for institutional authority.
    - **Accent**: Emerald Tech (`#10B981`) for precision and healing.
    - **UI**: Glassmorphism (`backdrop-filter`) for depth and modern texture.
- **Typography**: 
    - **Headings**: **Playfair Display** (High-Contrast Serif) — Commands respect and signals established trust.
    - **Body**: **Inter** (Geometric Sans-serif) — Ensures clinical readability and modern feel.
- **Motion**: 
    - **Mesh Gradients**: Dynamic, animated backgrounds in hero sections.
    - **Morphing Masks**: Organic, non-rectangular image containers.
    - **Staggered Reveals**: Scroll-synced animations using `IntersectionObserver`.

---

## 🛠️ Tech Stack & Architecture

### Core Engine
- **HTML5**: Semantic, accessible, and SEO-optimized structure.
- **CSS3 (Modular)**: Leverages CSS Variables for a centralized design token system.
- **Vanilla JavaScript**: Framework-less logic for high performance and zero dependency overhead.

### Folder Structure
```text
├── css/                # Style Architecture
│   ├── navbar.css      # Floating glass navigation logic
│   ├── footer.css      # Premium institutional footer
│   ├── pages/          # Modular page-specific styles (home.css, etc.)
│   └── style.css       # Design tokens & global layout system
├── data/               # "Data-as-Code" Sources
│   ├── doctors.json    # Master medical directory (38+ specialists)
│   ├── specialities.json # Clinical department definitions
│   └── testimonials.json # Verified patient success stories
├── js/                 # Application Intelligence
│   ├── main.js         # Global SVGs, icon system, & UI relocation logic
│   ├── home.js         # Homepage dynamic rendering
│   ├── doctors.js      # Search & directory logic
│   ├── doctor-detail.js # Luxury profile interactions & parallax
├── index.html          # Gateway (Homepage)
├── doctors.html        # Discovery Portal
├── doctor-detail.html  # High-fidelity Specialist Profiles
├── specialities.html   # Clinical Department Directory
├── about.html          # Brand Authority & Philosophy
├── contact.html        # Interactive Location & Inquiry
└── testimonials.html   # Patient Trust Gallery
```

---

## 🔄 Key Systems

### 1. Unified Banner System (`.page-hero`)
Every inner page utilizes a standardized hero banner consisting of:
- **Animated Mesh Gradient**: Provides a consistent 3D depth to subpages.
- **Navbar Protection**: Dynamic top-padding (`padding-top: calc(var(--navbar-height) + 80px)`) to prevent fixed-navbar overlap.
- **Institutional Breadcrumbs**: High-precision navigation paths for users.

### 2. Luxury Booking Engine
The platform integrates a **Full-Width Luxury Scheduler** on every doctor's profile:
- **Internal Anchoring**: "Book Appointment" buttons scroll smoothly to the internal scheduler.
- **Glassmorphism Wrapper**: The Google Calendar Appointment Scheduling iframe is housed in a premium glass container.
- **Deep Integration**: Direct slot selection without leaving the authoritative brand environment.

### 3. Mobile Stability & "Sovereign" Drawer
The mobile experience is engineered for 100% reliability on any device (375px to 1024px):
-   **Body Relocation**: The mobile navigation drawer is dynamically moved to the `document.body` via JS to bypass CSS layout constraints.
-   **Full-Viewport Drawer**: A high-specificity CSS system enforces vertical link stacking and full-viewport glassmorphism.
-   **Wiggle-Free Layout**: Global `overflow-x: hidden` and optimized containers eliminate unintentional horizontal scrolling.
-   **Floating Action Hub**: High-contrast "Call/Book" buttons are pinned to the bottom viewport with a `10001` z-index for absolute visibility.

### 4. Brand Authority & Signature
The **About** page incorporates trust-building elements:
-   **Core Philosophy**: A card-based display of institutional values (Compassion, Excellence, Integrity).
-   **Digital Signature**: A handwritten-style signature for the Medical Director, reinforcing authentic accountability.
-   **Verified Asset Gallery**: High-resolution, professional hospital imagery sourced from verified providers.

### 5. Unified SVG Iconography System
-   **Consistent Interaction**: Hover colors and focus states are standard across all icons (Specialties, Call buttons, Social links).
-   **Modern Socials**: The footer uses custom SVG social icons (Facebook, Instagram, LinkedIn, YouTube) in place of text initials.
- **Zero Emoji Policy**: All generic emojis have been replaced with a high-fidelity SVG icon library (Hospital, Specialist, Rating, Fees, etc.).
- **Centralized Logic**: Icons are managed as strings within `js/main.js` for global consistency.

---

## 📊 Data Management
The website uses **JSON as a flat-file database**. 
- **Updating Content**: Modifying `data/doctors.json` instantly updates profiles, fees, and timings site-wide.
- **Scaling**: Adding a new doctor or speciality is a simple JSON entry, requiring zero HTML modification.

---

## 🚀 Development & Deployment

### Local Setup
1. Use a local server (e.g., `python3 -m http.server 8080`) to handle JSON fetch requests.
2. Access at `http://localhost:8080`.

### Best Practices for Future Devs
- **Reveal Classes**: Use `.reveal` on any section to trigger staggered entrance animations.
- **Utility CSS**: Always prefer the variables in `style.css` (`--color-primary`, `--glass-bg`) over hardcoded hex values.
- **SVG Usage**: To add an icon, use the `ICONS` object in `main.js`.

---

*Sai Thunga Hospitals — Redefining Digital Healthcare.*
