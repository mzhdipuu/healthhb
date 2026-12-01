# Health Hawke's Bay | Te Oranga o Te Matau-a-Māui: Website Redesign Concept

A static, multi-page website built with HTML5, CSS3 and vanilla JavaScript. It needs no frameworks, build step or paid libraries.

## Note on the brief
The brief template mentions "Karen Gilmore" and counselling pages such as About Karen, Online Counselling and Fees. The website, logo and Google Maps listing are all for **Health Hawke's Bay**, the region's Primary Health Organisation (PHO). So this redesign follows HHB's real content, and the page structure was changed to match it.

## 1. Review of the existing site (healthhb.co.nz)
- **Platform:** WordPress with Elementor and the "Business Times" theme. The page `<title>` shows the email address instead of the organisation name, which is weak for SEO.
- **Navigation:** Four of the top-level items ("About HHB", "Training and Resources", "Clinical Services", "News and Publications") link to `#` placeholders. The menus are deep, up to 3 levels, and mix public and professional content.
- **Branding:** The logo uses slate grey `#5E7077` and leaf green `#9BC32B`. These colours are used inconsistently elsewhere on the site.
- **Homepage:** Mostly text summaries of other sections. There is no clear way in for patients (for example "Find a GP" or "Get mental health support"), and the core value tiles are images with little explanation.
- **Content:** The service pages are good and detailed: Te Uru Mataī, Kia Ora, Manu Taupua, Palliative Care, CPO and B4 School. However, the formatting is inconsistent, and "Our Community" and "General Practices" have almost no body text.
- **Trust & conversion:** There are no Google reviews, no FAQs, no urgent-help signposting (111, Healthline, 1737) and no structured data.
- **Contact:** There is a feedback form and an embedded map. Opening hours and social links are not shown.
- **Content issues to confirm with HHB:**
  - The site gives two population figures: 171,000+ on the homepage and about 163,000 on About Us. The redesign uses 171,000+.
  - Greendale Family Health's number is listed as "96 844 8071". The redesign shows **06 844 8071**, which is almost certainly correct, but please verify it.
  - The media email is shown as comms@healthhb.co.nz, but the link points to info@. The redesign uses comms@.
  - The Talking Based Therapy page gives the adult age range as "over19yrs".
  - The CEO's resignation (April 2026) and the media statement about a new Chief Executive appear together. Confirm which leadership news should be shown.

## 2. Redesign improvements
- **Brand kept:** The original logo, a transparent version for the header and a reversed version for the footer, the logo's slate and green, and **Fira Sans**, a humanist sans similar to the logo lettering that fully supports macrons.
- **Navigation for patients first:** Home · About · Services · Mental Health · Find a GP · For Professionals · Contact. Every top-level item now goes somewhere real.
- **Homepage:** A hero with clear calls to action, quick-access tiles, an about section, service cards, the four values (Whakamana, Aroha, Kotahitanga, Auaha), a Te Uru Mataī feature, three "getting started" steps, news, FAQs, the office map, a Google reviews link and urgent-help signposting.
- **Interactive practice finder:** The Te Uru Mataī practice table can be filtered by area and type of support, and searched by name.
- **Services page:** One page with a sticky on-page menu, key-fact panels and the eligibility criteria laid out clearly.
- **Contact:** Every original feedback-form field is kept, with accessible validation. A Map / Street View 360° toggle, directions and Google review links are included.
- **Accessibility:** Semantic HTML, a skip link, visible focus states, ARIA on menus, the accordion and filters, reduced-motion support, and AA-contrast text colours.
- **SEO:** One H1 per page, unique titles and meta descriptions, canonical tags, Open Graph tags, and JSON-LD structured data (`MedicalOrganization` with address and geo, `BreadcrumbList`, and `FAQPage` on the homepage). Images are lazy-loaded and the site language is set to `en-NZ`.

## 3. Pages
| File | Content |
|---|---|
| `index.html` | Home |
| `about.html` | Who we are, how PHO funding and enrolment work, values, Board, news, publications |
| `services.html` | Kia Ora, B4 School Check, Manu Taupua, Palliative Care, Coordinated Primary Options |
| `mental-health.html` | Te Uru Mataī, practice finder, Talking Based Therapy and therapists, resources |
| `find-a-gp.html` | Healthpoint directory, Manu Taupua, Māori health providers |
| `professionals.html` | Contracting, service specifications, workforce development, CPO pathways, AI Scribe pilot, careers |
| `contact.html` | Contact details, feedback form, map and Street View, Google reviews |

Shared files: `css/style.css` and `js/script.js`. `images/` holds the logo set (`hhb-logo.png`, `hhb-logo-white.png`, `hhb-mark.png`) and `favicon.png`.

## 4. Running locally
Open `index.html` in a browser. To serve it properly, which some browsers need for the embedded maps, run:
```
cd healthhb-redesign
python3 -m http.server 8000
# then visit http://localhost:8000
```

## 5. Items that need backend or third-party setup
- **Feedback form:** No backend is connected. Without one, the form checks the fields and then opens the visitor's email app with a pre-filled message to info@healthhb.co.nz, and the page says so. To connect a real form service, put its URL in `data-endpoint=""` on `<form id="feedback-form">` (in `contact.html`). Options include Formspree, Netlify Forms, or the existing WordPress or Microsoft Forms handler. Submissions will then be sent there with a success or error message.
- **Google reviews:** These could not be pulled in without the Google Places API, so the site links to the live Google Business Profile instead. To show reviews on the page, add a Places API key or a reviews widget. Never copy review text in by hand.
- **Map & Street View:** These use Google's keyless embed URLs. For production, consider the Maps Embed API with a key. Links to directions and full Street View are also provided.
- **Photography:** 30 photos are loaded straight from Unsplash's servers under the Unsplash License. Every link was tested in a browser and loads. Each photo frame has a brand-colour fallback if a photo ever fails. Before launch, download them into `images/` (WebP is ideal) or replace them with real HHB photography. Photographers: Steve Philip, James Coleman, Dorcas Knol, Casey Horner, Te Pania, Ginevra Austine, Vitaly Gariev, National Cancer Institute, CDC, Age Cymru, Jessica Rockowitz, Klara Kulikova and Nappy.
- **Original site images:** The four core-value graphics could not be downloaded, so the values are redrawn as icon cards.
- **Deep-link pages:** Professional resources, governance, publications, CPO pathways and privacy documents still link to the existing healthhb.co.nz pages and PDFs. Move that content across when the site is migrated.
- **Draft copy:** The one-line descriptions under each value, and the hero and section headlines, are suggested copy for HHB to approve. All factual content comes from the current site.
