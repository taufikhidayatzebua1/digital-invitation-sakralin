# 💍 Sakralin - Undangan Pernikahan Digital Premium

<div align="center">

![Sakralin Banner](https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=300&fit=crop)

**Platform undangan pernikahan digital premium dengan template elegan dan fitur lengkap**

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

[Demo](https://sakralin.vercel.app) • [Dokumentasi](#-dokumentasi) • [Fitur](#-fitur-utama) • [Instalasi](#-instalasi)

</div>

---

## 📋 Daftar Isi

- [Tentang Project](#-tentang-project)
- [Fitur Utama](#-fitur-utama)
- [Tech Stack](#-tech-stack)
- [Instalasi](#-instalasi)
- [Penggunaan](#-penggunaan)
- [Struktur Folder](#-struktur-folder)
- [Konfigurasi](#-konfigurasi)
- [Deployment](#-deployment)
- [Kontribusi](#-kontribusi)
- [Lisensi](#-lisensi)

---

## 🎯 Tentang Project

**Sakralin** adalah platform modern untuk membuat undangan pernikahan digital yang elegan dan profesional. Dibangun dengan teknologi terkini, Sakralin menawarkan berbagai template premium yang dapat disesuaikan dengan kebutuhan acara pernikahan Anda.

### 🌟 Mengapa Sakralin?

- ✨ **Template Premium** - Koleksi template elegan dari berbagai kategori
- 🎨 **Desain Modern** - UI/UX yang clean dan responsif
- ⚡ **Performance Tinggi** - Dibangun dengan Vite untuk loading super cepat
- 📱 **Mobile-First** - Optimal di semua device
- 🔍 **SEO Optimized** - Sudah dioptimasi untuk mesin pencari
- 💬 **WhatsApp Integration** - Komunikasi langsung dengan pelanggan

---

## 🚀 Fitur Utama

### 🎨 Template Gallery
- 📚 Koleksi template dari berbagai kategori (Modern, Luxury, Nature, Classic, dll)
- 🏷️ Filter berdasarkan kategori dan tag
- ⭐ Featured templates dengan views dan likes counter
- 🖼️ Preview template dengan detail lengkap

### 💼 Landing Page Components
- **Hero Section** - CTA yang menarik dengan animasi parallax
- **Features Section** - Showcase fitur unggulan
- **Pricing Section** - Paket layanan yang jelas
- **Testimonials** - Social proof dari pelanggan
- **FAQ** - Frequently Asked Questions
- **Stats Counter** - Animated statistics
- **WhatsApp Contact** - Floating WhatsApp button

### 🛠️ Technical Features
- ⚛️ React 18 dengan TypeScript
- 🎨 Shadcn/ui component library
- 🌐 React Router untuk navigasi
- 📊 TanStack Query untuk data fetching
- 🎭 Framer Motion untuk animasi
- 📱 Progressive Web App (PWA) ready
- 🔒 Secure headers dan best practices

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18.3.1
- **Language**: TypeScript 5.6.2
- **Build Tool**: Vite 6.0.1
- **Styling**: Tailwind CSS 3.4.1
- **UI Components**: Shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Animations**: Framer Motion (optional)
- **Routing**: React Router DOM 6.28.0

### State Management & Data
- **Query Management**: TanStack Query (React Query) 5.83.0
- **Form Handling**: React Hook Form 7.54.2
- **Validation**: Zod 3.24.1

### Development Tools
- **Linting**: ESLint 9.17.0
- **Code Formatting**: Prettier (recommended)
- **Package Manager**: npm / bun
- **Type Checking**: TypeScript

### Deployment & SEO
- **Hosting**: Vercel / Netlify ready
- **SEO**: Sitemap, robots.txt, meta tags
- **PWA**: Manifest.json configured
- **Analytics**: Ready for integration

---

## 📦 Instalasi

### Prerequisites

Pastikan Anda telah menginstall:
- **Node.js** versi 18.x atau lebih tinggi
- **npm** atau **bun** sebagai package manager

### Clone Repository

```bash
# Clone repository
git clone https://github.com/username/sakralin-wedding-invitation.git

# Masuk ke direktori project
cd sakralin-wedding-invitation
```

### Install Dependencies

```bash
# Menggunakan npm
npm install

# Atau menggunakan bun (lebih cepat)
bun install
```

### Jalankan Development Server

```bash
# Menggunakan npm
npm run dev

# Atau menggunakan bun
bun dev
```

Server akan berjalan di `http://localhost:5173`

---

## 💻 Penggunaan

### Development Mode

```bash
npm run dev          # Jalankan development server
npm run build        # Build untuk production
npm run build:dev    # Build dalam mode development
npm run preview      # Preview production build
npm run lint         # Jalankan linter
```

### Kustomisasi Template

1. Edit data template di [src/data/templates.ts](src/data/templates.ts)
2. Tambahkan template baru dengan interface `Template`
3. Update gambar di folder `public/` atau gunakan URL eksternal

### Konfigurasi WhatsApp

Edit nomor WhatsApp di [src/components/Hero.tsx](src/components/Hero.tsx#L36):

```typescript
const phoneNumber = "6281234567890"; // Ganti dengan nomor Anda
```

---

## 📁 Struktur Folder

```
sakralin/
├── public/              # Static assets
│   ├── _headers         # Security headers (Netlify)
│   ├── _redirects       # Redirect rules
│   ├── manifest.json    # PWA manifest
│   ├── robots.txt       # SEO robots
│   └── sitemap.xml      # SEO sitemap
├── src/
│   ├── components/      # React components
│   │   ├── ui/         # Shadcn/ui components
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── Pricing.tsx
│   │   └── ...
│   ├── data/           # Data & constants
│   │   └── templates.ts
│   ├── hooks/          # Custom hooks
│   ├── lib/            # Utilities
│   ├── pages/          # Page components
│   │   ├── Index.tsx
│   │   ├── Templates.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx         # Main App component
│   └── main.tsx        # Entry point
├── .gitignore
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## ⚙️ Konfigurasi

### Environment Variables (Opsional)

Buat file `.env` untuk konfigurasi environment:

```env
VITE_APP_NAME=Sakralin
VITE_WHATSAPP_NUMBER=6281234567890
VITE_API_URL=https://api.sakralin.com
```

### Tailwind Configuration

Edit [tailwind.config.ts](tailwind.config.ts) untuk kustomisasi tema, warna, dan spacing.

### Vite Configuration

Edit [vite.config.ts](vite.config.ts) untuk build optimization dan plugin configuration.

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Atau gunakan Vercel Dashboard untuk deploy dari GitHub.

### Netlify

```bash
# Build command
npm run build

# Publish directory
dist
```

### Manual Deployment

```bash
# Build production
npm run build

# Upload folder 'dist' ke hosting Anda
```

---

## 📚 Dokumentasi

Dokumentasi lengkap tersedia di:
- [SEO Guide](SEO-GUIDE.md) - Panduan optimasi SEO
- [SEO Complete](SEO-COMPLETE.md) - Checklist SEO yang sudah diterapkan
- [Analytics Setup](ANALYTICS-SETUP.md) - Setup analytics
- [Deployment Guide](DEPLOYMENT.md) - Panduan deployment detail

---

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan ikuti langkah berikut:

1. Fork repository ini
2. Buat branch fitur baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

### Guidelines

- Pastikan kode mengikuti style guide
- Jalankan linter sebelum commit
- Tulis commit message yang jelas
- Update dokumentasi jika diperlukan

---

## 🐛 Bug Reports & Feature Requests

Jika menemukan bug atau ingin request fitur baru:
1. Cek [Issues](https://github.com/username/sakralin-wedding-invitation/issues) yang sudah ada
2. Buat issue baru dengan deskripsi yang jelas
3. Tambahkan label yang sesuai

---

## 📝 Lisensi

Project ini dilisensikan under [MIT License](LICENSE).

---

## 👥 Tim & Kredit

Dibuat dengan ❤️ oleh Tim Sakralin

### Teknologi & Library
- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Shadcn/ui](https://ui.shadcn.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Lucide Icons](https://lucide.dev/)
- [TanStack Query](https://tanstack.com/query)

---

## 📞 Kontak

- **Website**: [https://sakralin.com](https://sakralin.com)
- **Email**: contact@sakralin.com
- **WhatsApp**: +62 812-3456-7890
- **Instagram**: [@sakralin.id](https://instagram.com/sakralin.id)

---

<div align="center">

**[⬆ Kembali ke Atas](#-sakralin---undangan-pernikahan-digital-premium)**

Made with ❤️ in Indonesia 🇮🇩

</div>
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/0d34a294-476b-4d3f-a988-b6010bccea39) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
