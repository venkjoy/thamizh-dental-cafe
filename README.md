# Dr. Thamizh's Dental & Cosmetic Cafe

Premium, responsive frontend marketing website built with React, Vite, Tailwind CSS, Framer Motion and Lucide React.

## Requirements
- Node.js 18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Add the final domain after client approval.

## Important launch checklist
Update `index.html`:
- Replace `https://www.example.com/` in canonical URL, Open Graph context and sitemap with the final domain.
- Confirm dentist profile, qualifications, former Dean role and years of experience with the clinic before publishing.

Confirm with the clinic:
- Exact clinic address and map pin / directions URL.
- Clinic phone number: currently shown as +91 75500 55403 (from supplied signage).
- WhatsApp number: +91 98841 05711.
- Opening hours.
- Final treatment list and descriptions.
- Whether any patient testimonials/reviews are approved for publication.

## Images
Actual clinic photos supplied by the client are in `public/images/clinic/`.
Clinic photographs have been gently darkened and warmed to reduce the overexposed look.
The dentist consultation photograph is upscaled to a 4096px long edge and exported as WebP. Upscaling improves display dimensions but cannot recreate detail not present in the original photograph.

## SEO / AEO
- Semantic section structure and accessible navigation.
- Page title, meta description, canonical placeholder and Open Graph metadata.
- Dentist structured data using currently supplied clinic name, telephone and address.
- FAQ answers written in concise, question-led format.
- `robots.txt` and `sitemap.xml`.

The website does not guarantee search rankings or AI answer inclusion. Verify all business details before indexing.
