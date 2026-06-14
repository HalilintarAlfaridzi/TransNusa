# TransNusa Logistics Website

Frontend website untuk profil perusahaan logistik TransNusa Logistics. Website ini menampilkan layanan cargo delivery, freight forwarding, trucking, warehouse storage, pilihan fleet, coverage area, testimonial, FAQ, dan form request quote.

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- React Router DOM
- Lucide React

## Pages

- Home
- About
- Services
- Fleet
- Coverage
- Testimonials
- Contact

## Features

- Responsive layout untuk desktop dan mobile
- Sticky navbar dengan mobile menu
- Hash-based routing memakai `HashRouter`
- Service category filter
- Quote request form frontend-only
- WhatsApp links dengan pesan otomatis
- FAQ accordion
- Reusable components untuk button, card, hero, section header, CTA, dan layout
- Per-page document title
- Vite `base: "./"` supaya asset build tetap aman saat deploy di subfolder/base path

## Project Structure

```text
src/
  components/
    cards/
    common/
    forms/
    layout/
    sections/
  data/
    siteData.js
  pages/
  utils/
  App.jsx
  main.jsx
  index.css
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build production files:

```bash
npm run build
```

Preview production build locally:

```bash
npm run preview
```

## Routing

Website ini memakai `HashRouter`, jadi URL production akan berbentuk:

```text
/#/
/#/about
/#/services
/#/fleet
/#/coverage
/#/testimonials
/#/contact
```

Pendekatan ini cocok untuk static hosting karena tidak membutuhkan server rewrite untuk route React.

## Deployment Notes

Project memakai konfigurasi Vite:

```js
base: "./"
```

Dengan konfigurasi ini, file hasil build di `dist/` akan memakai relative asset path seperti:

```text
./assets/index-xxxx.js
./assets/index-xxxx.css
./favicon.svg
```

Ini membantu mencegah CSS, JavaScript, dan favicon hilang ketika website dipasang di subfolder, misalnya:

```text
https://example.com/transnusa/
```

## Content Data

Sebagian besar konten website disimpan di:

```text
src/data/siteData.js
```

File tersebut berisi navigation links, image URLs, statistik, layanan, fleet, coverage, testimonial, FAQ, dan social links.

## Frontend-Only Scope

Project ini tidak memiliki backend, database, autentikasi, payment gateway, admin dashboard, atau sistem quote management sungguhan. Form quote dan interaksi lainnya berjalan di browser sebagai presentasi frontend.
