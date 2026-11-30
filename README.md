# PULSEFIT — Fitness Campaign Website

A bold, responsive, static campaign website template for gyms, fitness studios, personal trainers, and wellness brands. Built with HTML5, CSS3, and vanilla JavaScript.

## Technology stack

- HTML5 (semantic structure)
- CSS3 (custom properties, grid, flexbox, responsive layouts)
- Vanilla JavaScript (content rendering, navigation, form validation, scroll effects)
- Google Fonts and remote Unsplash photography

No framework, backend, database, payment integration, or build process is required.

## Features

- Dark athletic visual identity with orange and lime accents
- Responsive navigation with mobile menu
- Full-width hero and promotional campaign banner
- About, programs, benefits, trainers, memberships, testimonials, and contact sections
- Program, trainer, membership, testimonial, contact, and social content configured centrally
- Sticky header and active navigation state
- Smooth in-page navigation and scroll reveal animations
- Frontend-only enquiry form validation and success/error feedback
- Membership and program CTAs prefill the enquiry form
- Back-to-top navigation
- SEO title, description, semantic elements, descriptive image alt text, and lazy-loaded card images
- Reduced-motion preference support

## Folder structure

```text
pulsefit-fitness/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── config.js
│   └── script.js
├── assets/
│   ├── images/
│   └── icons/
├── README.md
└── .gitignore
```

The `assets/images` and `assets/icons` directories are reserved for local brand assets. The starter template currently uses remote Unsplash image URLs configured in `js/config.js` and the hero/banner CSS backgrounds.

## Run locally

1. Extract the ZIP file.
2. Open the `pulsefit-fitness` folder.
3. Double-click `index.html` to open it in a modern browser.

You can also use the VS Code **Live Server** extension for local preview. No npm install or compilation is needed.

> The page loads Google Fonts and image assets from the internet. For a fully offline deployment, download licensed image assets and fonts into the project and update their paths.

## Customize brand information

Open `js/config.js`. It contains the editable content:

- `brandName`, `logoText`, `announcement`
- `heroHeading`, `heroDescription`
- `programs` — title, description, image, alt text, and label for each program
- `trainers` — fictional trainer profiles and images
- `plans` — membership names, sample prices, features, and popular-plan highlight
- `testimonials` — placeholder customer stories
- `contact` — phone, email, and address
- `socials` — social platform links

Update the content in this file rather than editing repeated markup in `index.html`. The hero heading and description are currently written directly in the HTML/CSS design; edit the hero copy in `index.html` if you want to change its exact line breaks or wording.

All prices are illustrative sample campaign content. Replace them with approved business pricing before publishing.

## Replace images

1. Add appropriately licensed images to `assets/images/`.
2. Update the relevant `image` values in `js/config.js` to local paths, for example `assets/images/strength-training.jpg`.
3. Update the CSS background URLs for `.hero-image` in `css/style.css` and `.campaign-bg` in the same file (and the mobile hero override in `css/responsive.css`).
4. Keep each card image distinct and write useful alt text for meaningful images.

Do not use images without permission or a suitable licence. The provided remote Unsplash URLs are examples and should be checked against the intended production use.

## Enquiry form note

The form validates fields and displays a demo success message in the browser. It does **not** transmit or store enquiries. Connect it to a secure form service or backend before using it to collect real customer enquiries. Do not collect sensitive information through this demo.

## Deploy

### GitHub Pages

1. Create a GitHub repository and upload the contents of this project folder.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder, then save.
5. Wait for GitHub Pages to publish the site and open the generated URL.

### Netlify

1. Sign in to Netlify.
2. Choose **Add new site → Deploy manually**.
3. Drag the extracted `pulsefit-fitness` folder into the deployment area, or connect the GitHub repository.
4. No build command is needed. Set the publish directory to the project root if configuring a Git-connected deploy.

## Before going live

- Replace fictional trainer names and sample testimonials with approved, real content.
- Confirm prices, inclusions, contact details, and social links.
- Replace placeholder email/contact information.
- Confirm rights and availability for all images and fonts.
- Connect the enquiry form to a real, secure submission endpoint if needed.
- Test the website on current desktop and mobile browsers.
