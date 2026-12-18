# VELOX — Elite Product-First Fashion Commerce

> **Custom-Coded E-Commerce Store × Creative Art Direction × Advanced Product Presentation**

VELOX is an engineered, international streetwear & luxury apparel digital experience. Designed with an editorial perspective, fluid typography, asymmetric product layouts, live variant & stock state handling, and a dedicated WhatsApp commerce protocol.

---

## ✦ Key Architectural Pillars

### 1. Product-First Fashion Art Direction
- **Typography Scale:** *Cormorant Garamond* (headings/display) paired with *Montserrat* (clean geometric body) and *JetBrains Mono* (technical garment specifications).
- **Surface Palette:** Warm stone `#FAFAF9`, soft cream `#F5F0EB`, deep charcoal `#1E1C19`, and obsidian black `#0A0A0A` with warm earth accents `#8B7355`.
- **Asymmetric Composition:** Rejects generic rectangular 3-card templates in favor of editorial rhythm, split-screen hero storytelling, and staggered garment showcases.

### 2. Multi-Angle Product Media Engine
- High-resolution dual-angle photography with interactive hover reveals.
- Real-time color swatch switching that instantly swaps gallery image sets to match the active color.
- Interactive thumbnail selectors with zoom and fullscreen inspection modal.

### 3. Inventory & Variant Matrix
- Size selector (`S`, `M`, `L`, `XL`, `XXL`) with live stock detection per variant.
- Automatic disabling of out-of-stock sizes with visual indicators (`In Stock`, `Low Stock`, `Sold Out`).
- Integrated sizing chart modal with chest, length, and shoulder specifications.

### 4. Direct WhatsApp Commerce Protocol
- Generates structured, pre-formatted order inquiries with zero manual typing needed from customers:
  - Product Name & SKU
  - Selected Color & Size
  - Quantity & Unit Price
  - Direct URL reference to the live garment
- **Inquiry Bag Drawer:** Slide-out drawer allowing customers to collect multiple items, calculate live subtotals, track progress toward complimentary shipping, and transmit a multi-item WhatsApp inquiry.

### 5. Merchant Management Dashboard (`/admin`)
- Accessible at `/admin` from any browser session.
- **Product Management:** Create, edit, and delete garments; configure prices, compare-at prices, categories, sizes, descriptions, and feature toggles.
- **Storefront Settings:** Edit top announcement bar copy and visibility, campaign hero headlines and images, and the official WhatsApp business phone number.
- **Dynamic Dual Persistence:** Operates seamlessly with Firestore Cloud Database when configured, and falls back to interactive in-browser storage when testing locally.

---

## ✦ Getting Started

### 1. Install & Run Locally
```bash
cd scratch/velox
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 2. Connect Firebase Firestore (Optional for Production)
Copy `.env.example` to `.env` and fill in your Firebase project credentials:
```bash
cp .env.example .env
```
Once added, the storefront automatically connects to your Firestore cloud instance.

---

## ✦ Project Structure
```text
velox/
├── src/
│   ├── config/
│   │   └── firebase.js         # Firebase init & credential detection
│   ├── context/
│   │   ├── CartContext.jsx     # Inquiry bag & WhatsApp URL generator
│   │   └── StoreContext.jsx    # Products, collections & admin mutations
│   ├── services/
│   │   ├── dataService.js      # Firestore CRUD & query abstractions
│   │   └── demoData.js         # Authentic fallback catalog & settings
│   ├── components/
│   │   ├── AnnouncementBar.jsx # Dismissible top promo banner
│   │   ├── Navbar.jsx          # Liquid glass navigation & bag indicator
│   │   ├── HeroCampaign.jsx    # Split-screen campaign hero
│   │   ├── ProductCard.jsx     # Dual-angle card with live color swatches
│   │   ├── AsymmetricShowcase.jsx # Editorial layout engine
│   │   ├── CategoryGrid.jsx    # Curated collection portals
│   │   ├── EditorialStory.jsx  # Fabric & 380 GSM craftsmanship section
│   │   ├── InquiryDrawer.jsx   # Slide-out bag & order inquiry
│   │   ├── Newsletter.jsx      # Private circle subscription form
│   │   └── Footer.jsx          # Split footer with oversized wordmark
│   ├── pages/
│   │   ├── HomePage.jsx        # Complete luxury storefront
│   │   ├── CollectionPage.jsx  # Dynamic catalog with chips & filters
│   │   ├── ProductDetailPage.jsx # Multi-angle PDP with WhatsApp CTA
│   │   └── AdminPage.jsx       # Merchant console & live inventory
│   ├── styles/
│   │   └── velox-system.css    # Complete design token & component styling
│   ├── utils/
│   │   └── motion.js           # Lenis smooth scroll & GSAP integration
│   ├── App.jsx                 # Routes, search modal & layout
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```
