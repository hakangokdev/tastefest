# 🍽️ TasteFest - Culinary Experience Platform

<div align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</div>

<div align="center">
  <h3>🎨 A Modern Culinary Event Platform Built with Next.js</h3>
  <p>Experience the world's finest culinary artistry with renowned chefs, exquisite dishes, and unforgettable experiences.</p>
</div>

---

## 🌟 Features

### 🎯 **Core Functionality**
- 🏠 **Modern Homepage** - Hero section with featured events
- 📅 **Event Management** - Browse and discover culinary events
- 👨‍🍳 **Chef Profiles** - Meet renowned chefs and their specialties
- 🎫 **Ticket Booking** - Seamless ticket purchasing experience
- 🖼️ **Gallery** - Visual showcase of events and dishes
- 📞 **Contact System** - Advanced contact form with validation
- ❓ **FAQ Section** - Comprehensive frequently asked questions
- 🔐 **Authentication** - User login and registration system

### 🎨 **Design & UX**
- 📱 **Responsive Design** - Mobile-first approach
- 🌙 **Dark Theme** - Modern dark UI with green accents
- ✨ **Smooth Animations** - CSS keyframes and Tailwind transitions
- 🎭 **Interactive Elements** - Hover effects and micro-interactions
- 🚀 **Performance Optimized** - Fast loading and smooth navigation

### 🛠️ **Technical Features**
- ⚡ **Next.js 15** with App Router
- 🔷 **TypeScript** for type safety
- 🎨 **Tailwind CSS 4** for styling
- 📝 **Form Validation** with real-time feedback
- 🔄 **Loading States** and error handling
- 📊 **SEO Optimized** with metadata
- 🎯 **Accessibility** compliant design

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/hakangokdev/tastefest.git

# Navigate to project directory
cd tastefest

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📁 Project Structure

```
tastefest/
├── 📂 src/
│   ├── 📂 app/                 # Next.js App Router
│   │   ├── 📂 auth/           # Authentication pages
│   │   ├── 📂 contact/        # Contact page
│   │   ├── 📂 events/         # Events listing
│   │   ├── 📂 faq/            # FAQ page
│   │   ├── 📂 gallery/        # Image gallery
│   │   ├── 📂 chefs/          # Chef profiles
│   │   ├── 📂 tickets/        # Ticket booking
│   │   ├── 📂 social/         # Social media
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Homepage
│   │   └── globals.css        # Global styles
│   └── 📂 components/         # Reusable components
│       ├── Header.tsx         # Navigation header
│       └── Footer.tsx         # Site footer
├── 📄 package.json
├── 📄 tailwind.config.ts
├── 📄 tsconfig.json
└── 📄 README.md
```

---

## 🎨 Design System

### Color Palette
```css
/* Primary Colors */
--primary-color: #36e27b;      /* Green accent */
--dark-bg: #111714;            /* Main background */
--card-bg: #18201b;            /* Card background */
--surface-color: #29382f;      /* Surface elements */

/* Text Colors */
--text-light: #e5e7eb;         /* Primary text */
--text-muted: #9eb7a8;         /* Secondary text */
--border-color: #374151;       /* Borders */
```

### Typography
- **Primary Font**: Spline Sans (400, 500, 700)
- **Display Font**: Playfair Display (700, 900)
- **Icons**: Material Symbols Outlined

### Animations
- **Fade In Up**: Entry animations for content
- **Scale on Hover**: Interactive elements
- **Slide Transitions**: Page navigation
- **Pulse Glow**: Call-to-action buttons

---

## 📱 Pages Overview

| Page | Description | Features |
|------|-------------|----------|
| 🏠 **Home** | Landing page with hero section | Featured events, CTA sections |
| 📅 **Events** | Event listings and details | Event cards, filtering |
| 👨‍🍳 **Chefs** | Chef profiles and bios | Interactive chef cards |
| 🎫 **Tickets** | Ticket booking interface | Pricing tiers, booking form |
| 🖼️ **Gallery** | Visual content showcase | Image galleries, lightbox |
| 📞 **Contact** | Contact form and info | Form validation, contact details |
| ❓ **FAQ** | Frequently asked questions | Categorized Q&A, search |
| 🔐 **Auth** | Login/Registration | Form validation, social login |

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Library**: React 19.1.0
- **Icons**: Material Symbols Outlined
- **Fonts**: Google Fonts (Spline Sans, Playfair Display)

### Development Tools
- **Package Manager**: npm
- **Linting**: ESLint
- **Formatting**: Prettier
- **Version Control**: Git

---

## 🎯 Roadmap

### 🔥 **Phase 1: Core Features** ✅
- [x] Responsive design implementation
- [x] Navigation and routing
- [x] Form validation and UX
- [x] Animation system
- [x] SEO optimization

### 🚀 **Phase 2: Backend Integration** 🔄
- [ ] API routes setup
- [ ] Database integration
- [ ] User authentication
- [ ] Email services
- [ ] Payment gateway

### 📈 **Phase 3: Advanced Features** 📋
- [ ] Real-time features
- [ ] Admin dashboard
- [ ] Mobile app
- [ ] Analytics integration
- [ ] Performance monitoring

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Hakan Gök**
- GitHub: [@hakangokdev](https://github.com/hakangokdev)
- LinkedIn: [@gokhakan](https://linkedin.com/in/gokhakan)

---

## 🙏 Acknowledgments

- Design inspiration from modern culinary websites
- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Google Fonts for beautiful typography
- Material Design for the icon system

---

## 📊 Project Stats

<div align="center">
  
![GitHub repo size](https://img.shields.io/github/repo-size/hakangokdev/tastefest?style=for-the-badge)
![GitHub language count](https://img.shields.io/github/languages/count/hakangokdev/tastefest?style=for-the-badge)
![GitHub top language](https://img.shields.io/github/languages/top/hakangokdev/tastefest?style=for-the-badge)
![GitHub last commit](https://img.shields.io/github/last-commit/hakangokdev/tastefest?style=for-the-badge)

</div>

---

<div align="center">
  <h3>🍽️ Made with ❤️ for food enthusiasts</h3>
  <p>If you found this project helpful, please give it a ⭐!</p>
</div>