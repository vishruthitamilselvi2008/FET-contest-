# PetHouse

**Tagline:** *Every Life Deserves a Second Chance.*

> *"Don't just help people find pets. Help animals find their way home."*

PetHouse is a warm, responsive, animal welfare and pet adoption frontend built with **HTML5**, **CSS3**, and **Vanilla JavaScript**. It connects prospective families with rescued animals awaiting foster-to-forever homes, shares emotional recovery timelines, highlights responsible pet providers transparently, and offers an interactive Blue Cross awareness & simulated support experience.

---

## Features & Pages

1. **Home (`index.html`)**
   - Full-bleed golden-hour hero with animated typography and clear action buttons (*Explore Pets*, *Adopt Now*, *Support a Rescue*)
   - Category cards for **Rescued Pets** and **Breed Pets**
   - Featured companions grid and emotional rescue story previews
   - Animal welfare & Blue Cross support callout

2. **Explore Pets (`pages/explore.html`)**
   - Separate, clearly organized listings for **Rescued Pets** (privacy-safe location, short rescue story, availability) and **Breed Pets** (breed, age, gender, transparent fee, provider link)
   - Interactive JavaScript filters by category, breed, age group, and city

3. **Individual Pet Details (`pages/pet-details.html`)**
   - URL-driven profile loading (`?id=<pet-id>`)
   - Interactive multi-photo and video-preview gallery
   - Personality traits, verified sample health/vaccination checklist, feeding & care notes, and rescue journey for rescued animals

4. **Pet Stories (`pages/stories.html`)**
   - Clearly labelled sample demonstration stories
   - Before-and-after recovery photographs
   - Scroll-animated rescue-to-recovery timelines with current condition and adoption status

5. **Responsible Pet Providers (`pages/shop-details.html`)**
   - Informative directory of sample ethical companion providers (location, contact info, care standards, available pets, and health records) without looking like an e-commerce marketplace

6. **Blue Cross Support & Donation (`pages/donation.html`)**
   - Overview of Blue Cross animal welfare work with direct links to official Blue Cross websites and an explicit non-partnership notice
   - Interactive amount selection (`₹100`, `₹250`, `₹500`, `₹1,000`, or custom)
   - Clearly labelled **simulated payment confirmation** that triggers a symbolic **shelter gate opening animation** only after confirmation

7. **Adoption Application (`pages/adoption.html`)**
   - Pre-fills the chosen pet (`?pet=<pet-id>`) with live pet preview switching
   - Client-side validation for applicant name, phone, email, city, living environment, and adoption reason
   - Displays a clearly labelled frontend prototype confirmation summary

---

## Project Structure

```text
PetHouse/
├── index.html
├── pages/
│   ├── explore.html
│   ├── pet-details.html
│   ├── stories.html
│   ├── shop-details.html
│   ├── donation.html
│   └── adoption.html
├── css/
│   ├── global.css
│   ├── home.css
│   ├── explore.css
│   ├── pet-details.css
│   ├── stories.css
│   ├── shop-details.css
│   ├── donation.css
│   ├── adoption.css
│   └── responsive.css
├── js/
│   ├── data.js
│   ├── navigation.js
│   ├── main.js
│   ├── explore.js
│   ├── pet-details.js
│   ├── stories.js
│   ├── shop-details.js
│   ├── donation.js
│   └── adoption.js
├── assets/
│   ├── images/
│   ├── videos/
│   └── icons/
├── README.md
└── .gitignore
```

---

## Visual Identity

- **Palette:** Warm Ivory (`#F7F1E7`), Deep Forest Green (`#344638`), Sage Olive (`#7D8265`), Dusty Terracotta (`#B87960`), Muted Rose (`#C99B91`), Earth Brown (`#665044`), Soft Sand (`#E6D6C2`)
- **Typography:** *Playfair Display* for headings & *DM Sans* for body copy

---

## Running Locally & Deploying to GitHub Pages

All asset and page links use relative paths so the site works out of the box on any static host.

### Local Preview
Serve the root folder with any lightweight HTTP server, for example:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### GitHub & GitHub Pages
1. Initialize and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial PetHouse frontend"
   git branch -M main
   git remote add origin https://github.com/<your-username>/pethouse.git
   git push -u origin main
   ```
2. In your repository **Settings -> Pages**, choose the `main` branch (`/ (root)` folder) and save.

---

## Demonstration Disclaimer

All pet profiles, provider entries, rescue timelines, medical notes, simulated donation receipts, and adoption confirmations in this repository are **sample demonstration content** for frontend prototyping. PetHouse is not officially affiliated with Blue Cross; real donations should be directed to official Blue Cross websites.
