# Elora COLLECTIONS — Online Boutique & Admin Dashboard

> *"The Art of Thoughtful Giving"*  
> Luxury Gift Hampers, Designer Bags, Fine Jewelry & Personalized Keepsakes in Uganda.

---

## 🌟 Overview

**Elora COLLECTIONS** is a bespoke, responsive e-commerce storefront paired with an integrated owner-facing **Admin Dashboard** designed for direct WhatsApp-first shopping and catalog inventory management.

- **Storefront (`index.html`)**: Mobile-first luxury shopping experience with instant cart management, curated category filters, interactive preview modals, and one-tap WhatsApp checkout direct to `0706808631`.
- **Admin Dashboard (`admin.html`)**: Password-protected suite for store owners to manage products, live-preview cards before publishing, search inventory, and backup the entire catalog.

---

## ✨ Features

### 🛍️ Client Storefront (`index.html`)
- **Sticky Navigation Bar**: Smooth scrolling header with real-time cart badge counter and elevation shadow.
- **Announcement Bar**: Promotes luxury services, discreet delivery, and customer care.
- **Curated Collections**: Hampers, Luxury Bags, Fine Jewelry, and Lifestyle gifts.
- **Interactive Cart & Drawer**: Full order breakdown with automatic UGX currency formatting.
- **Instant WhatsApp Checkout**: Generates a pre-formatted, itemized order message sent directly to WhatsApp (`0706808631`).
- **Dynamic Catalog Sync**: Reads active catalog directly from `localStorage` (`elora_admin_products`) with fallback to boutique defaults.

### 👑 Owner Admin Dashboard (`admin.html`)
- **Security Gate**: Password authentication required (`Elora2026`).
- **Catalog Management**: Add, edit, and delete products with automatic ID slugging.
- **Live Product Card Preview**: Shows exactly how the product will appear in the boutique before saving.
- **Quick Image Uploader**: Supports local image file selection with instant Base64 preview or URL input.
- **Catalog Analytics**: Total active products count, category distribution percentages, and total catalog valuation in UGX.
- **Catalog Search & JSON Backup**: Filter products in real time and export the entire product catalog as a JSON backup file.
- **Mobile-Optimized Interface**: Responsive sidebar drawer, adaptive card lists, and sticky top navigation bar.

---

## 🚀 Quick Start / Local Development

No heavy backend or database installation required — runs with standard static web servers:

### Option 1: Using VS Code Live Server
1. Open the project folder in **Visual Studio Code**.
2. Right-click `index.html` (or `admin.html`) and select **"Open with Live Server"**.

### Option 2: Using NPX Serve
```bash
npx serve .
```
- Open `http://localhost:3000/index.html` for the Storefront.
- Open `http://localhost:3000/admin.html` for the Admin Dashboard.

---

## 📁 Project Structure

```text
Elora COLLECTIONS/
├── assets/                     # Brand logos, hero banners, and product photography
│   ├── logo.png
│   ├── hero-banner.jpg
│   ├── tab-logo.jpg
│   └── ...
├── admin.html                  # Admin Dashboard interface
├── admin.css                   # Admin Dashboard luxury styling & responsive rules
├── admin.js                    # Admin logic, password gate, CRUD, and live preview
├── index.html                  # Main boutique storefront
├── styles.css                  # Storefront design system & responsive layout
├── app.js                      # Storefront logic, cart management, WhatsApp orders
├── .gitignore                  # Git ignore rules
└── README.md                   # Project documentation
```

---

## 🔐 Credentials & Contact

- **Admin Password**: `Elora2026`
- **WhatsApp Orders**: `+256 706 808 631` (`0706808631`)
- **Currency**: `UGX` (Ugandan Shillings)

---

## 📄 License
© 2026 Elora Collections. All rights reserved.
