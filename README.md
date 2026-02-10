# Siddhakala Automations 🚀

[![Netlify Status](https://api.netlify.com/api/v1/badges/your-badge-id/deploy-status)](https://app.netlify.com/sites/siddhakala/deploys)
[![React](https://img.shields.io/badge/React-19.0.0-blue.svg)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green.svg)](https://fastapi.tiangolo.com/)

> **Transform your business with intelligent automation solutions**

A comprehensive business automation platform that helps companies capture, qualify, and convert leads through smart workflows, CRM integration, and multi-channel automation.

[🌐 Live Demo](https://siddhakala.netlify.app) | [📧 Contact](mailto:hello@siddhakala.com) | [📖 Documentation](#documentation)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [Deployment](#-deployment)
- [API Documentation](#-api-documentation)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🎯 Core Capabilities

- **Lead Generation Automation**
  - Multi-channel lead capture (WhatsApp, Facebook Ads, Google Ads, Web Forms)
  - Intelligent lead scoring and qualification
  - Real-time lead notifications
  - Auto-response systems

- **CRM Integration**
  - Custom CRM dashboard
  - Deal pipeline tracking
  - Contact management
  - Automated follow-up sequences
  - Email & SMS integration

- **Workflow Automation**
  - Document automation
  - Approval workflows
  - Invoice generation
  - Payment reminders
  - Inventory management

- **Sales Funnel Optimization**
  - Conversion tracking
  - A/B testing capabilities
  - Performance analytics
  - Revenue forecasting
  - ROI analysis

### 🔌 Integrations (100+)

- **Messaging:** WhatsApp Business, Slack, Telegram, Email (SMTP/IMAP)
- **Advertising:** Facebook Ads, Google Ads, LinkedIn Ads, Instagram
- **CRM:** Salesforce, HubSpot, Zoho CRM, Pipedrive
- **Payment:** Stripe, PayPal, Razorpay, Square
- **Analytics:** Google Analytics, Mixpanel, Hotjar, Amplitude
- **Productivity:** Google Workspace, Microsoft 365, Notion, Trello

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19.0.0
- **Routing:** React Router DOM 7.5.1
- **Build Tool:** CRACO 7.1.0 (Create React App Configuration Override)
- **Styling:** 
  - Tailwind CSS 3.4.17
  - Custom CSS with dark theme
  - Responsive design
- **Icons:** Lucide React
- **Date Handling:** date-fns 3.0.0
- **UI Components:** Custom component library with shadcn/ui patterns

### Backend
- **Framework:** FastAPI
- **Database:** MongoDB (AsyncIOMotorClient)
- **Authentication:** JWT-based authentication
- **API:** RESTful API with automatic OpenAPI documentation
- **CORS:** Configured for cross-origin requests

### DevOps & Tools
- **Package Manager:** npm with legacy-peer-deps support
- **Version Control:** Git & GitHub
- **Deployment:** 
  - Frontend: Netlify / Vercel
  - Backend: Render / Railway

---

## 📁 Project Structure

```
siddhikala-main/
├── frontend/                   # React frontend application
│   ├── public/
│   │   └── index.html         # HTML entry point
│   ├── src/
│   │   ├── components/        # Reusable React components
│   │   │   ├── ui/           # UI primitives (buttons, cards, etc.)
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── CaseStudies.jsx
│   │   │   ├── Integrations.jsx
│   │   │   ├── Pricing.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/            # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── HowItWorksPage.jsx
│   │   │   ├── ServicesPage.jsx
│   │   │   ├── CaseStudiesPage.jsx
│   │   │   ├── IntegrationsPage.jsx
│   │   │   ├── PricingPage.jsx
│   │   │   └── ContactPage.jsx
│   │   ├── data/             # Mock data & configurations
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # Utility functions
│   │   ├── App.js            # Main app component with routing
│   │   ├── App.css           # Global styles & theme
│   │   └── index.js          # React DOM entry point
│   ├── .env                  # Environment variables
│   ├── .npmrc                # npm configuration
│   ├── package.json          # Dependencies & scripts
│   ├── craco.config.js       # CRACO configuration
│   └── tailwind.config.js    # Tailwind CSS configuration
│
├── backend/                   # FastAPI backend application
│   ├── server.py             # Main FastAPI application
│   ├── requirements.txt      # Python dependencies
│   └── .env                  # Backend environment variables
│
└── README.md                 # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js:** v18.x or higher
- **npm:** v9.x or higher
- **Python:** 3.9+ (for backend)
- **MongoDB:** Local or cloud instance
- **Git:** For version control

### Quick Start

```bash
# Clone the repository
git clone https://github.com/nirajshukla13/Siddhakala-Automations.git
cd Siddhakala-Automations

# Install frontend dependencies
cd frontend
npm install

# Start frontend development server
npm run dev

# In a new terminal, start backend (optional)
cd backend
pip install -r requirements.txt
uvicorn server:app --reload
```

Visit `http://localhost:3000` to see the application running! 🎉

---

## 💻 Installation

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   
   The project uses `.npmrc` with `legacy-peer-deps=true` to automatically resolve peer dependency conflicts.

3. **Configure environment variables:**
   
   Create or update `frontend/.env`:
   ```env
   REACT_APP_BACKEND_URL=http://localhost:8000
   ```

4. **Start development server:**
   ```bash
   npm run dev
   # or
   npm start
   ```

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment (recommended):**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables:**
   
   Create `backend/.env`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/siddhakala
   SECRET_KEY=your-secret-key-here
   ALLOWED_ORIGINS=http://localhost:3000
   ```

5. **Start backend server:**
   ```bash
   uvicorn server:app --reload
   ```

   API will be available at `http://localhost:8000`
   API docs at `http://localhost:8000/docs`

---

## ⚙️ Configuration

### Frontend Configuration

**Environment Variables (.env):**
```env
REACT_APP_BACKEND_URL=http://localhost:8000
REACT_APP_SITE_URL=http://localhost:3000
```

**Build Configuration (craco.config.js):**
- Webpack customizations
- Path aliases (@/ imports)
- Build optimizations

**Theme Configuration (App.css):**
- Dark theme with neon green accents
- CSS custom properties (variables)
- Responsive breakpoints

### Backend Configuration

**Environment Variables:**
```env
MONGODB_URI=mongodb://localhost:27017/siddhakala
SECRET_KEY=your-jwt-secret-key
ALLOWED_ORIGINS=http://localhost:3000,https://yourdomain.com
```

**CORS Configuration:**
Modify `backend/server.py` to add allowed origins:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## 📖 Usage

### Development Workflow

1. **Start frontend dev server:**
   ```bash
   cd frontend
   npm run dev
   ```

2. **Start backend server (in new terminal):**
   ```bash
   cd backend
   uvicorn server:app --reload
   ```

3. **Access the application:**
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:8000`
   - API Documentation: `http://localhost:8000/docs`

### Available Scripts

**Frontend:**
- `npm start` / `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

**Backend:**
- `uvicorn server:app --reload` - Start with auto-reload
- `uvicorn server:app --host 0.0.0.0 --port 8000` - Production mode

---

## 🌐 Deployment

### Frontend Deployment (Netlify)

#### Option 1: Drag & Drop

1. Build the project:
   ```bash
   cd frontend
   npm run build
   ```

2. Go to [netlify.com/drop](https://app.netlify.com/drop)

3. Drag the `frontend/build` folder

#### Option 2: GitHub Integration

1. Push code to GitHub

2. Connect repository on Netlify:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `build`

3. Add environment variables in Netlify dashboard

4. Deploy! ✅

**Netlify Configuration (netlify.toml):**
```toml
[build]
  base = "frontend"
  command = "npm run build"
  publish = "build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Backend Deployment (Render)

1. **Create `render.yaml`:**
   ```yaml
   services:
     - type: web
       name: siddhakala-backend
       env: python
       buildCommand: pip install -r backend/requirements.txt
       startCommand: uvicorn backend.server:app --host 0.0.0.0 --port $PORT
   ```

2. **Connect GitHub repo on [render.com](https://render.com)**

3. **Add environment variables:**
   - `MONGODB_URI`
   - `SECRET_KEY`
   - `ALLOWED_ORIGINS`

4. **Deploy!** ✅

### Production Checklist

- [ ] Update `REACT_APP_BACKEND_URL` with production backend URL
- [ ] Configure CORS in backend for production domain
- [ ] Set up MongoDB production instance
- [ ] Add SSL certificates (handled by hosting platforms)
- [ ] Configure custom domain (optional)
- [ ] Set up monitoring and error tracking
- [ ] Enable caching and CDN
- [ ] Test all features in production

---

## 📚 API Documentation

### Base URL
```
Development: http://localhost:8000
Production: https://your-api.onrender.com
```

### Endpoints

#### Status Check
```http
POST /api/status
Content-Type: application/json

{
  "message": "System operational",
  "timestamp": "2026-02-10T12:00:00Z"
}
```

**Response:**
```json
{
  "id": "unique_id",
  "message": "System operational",
  "created_at": "2026-02-10T12:00:00Z"
}
```

#### Get All Status Checks
```http
GET /api/status
```

**Response:**
```json
[
  {
    "id": "unique_id",
    "message": "System operational",
    "created_at": "2026-02-10T12:00:00Z"
  }
]
```

### Interactive API Docs

Visit `http://localhost:8000/docs` for interactive Swagger UI documentation.

---

## 🎨 Design System

### Color Palette

**Dark Theme:**
- Background Primary: `rgb(17, 17, 19)` - #111113
- Background Secondary: `rgb(26, 28, 30)` - #1A1C1E
- Text Primary: `rgb(255, 255, 255)` - #FFFFFF
- Text Secondary: `rgb(218, 218, 218)` - #DADADA

**Accent Colors:**
- Primary (Neon Green): `rgb(218, 255, 1)` - #DAFF01
- Hover: `rgb(166, 190, 21)` - #A6BE15
- Purple Accent: `rgb(127, 74, 142)` - #7F4A8E

### Typography
- Font Family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif
- Headings: 700-900 weight
- Body: 400-600 weight

### Component Library
All components follow a consistent design pattern:
- `.feature-card` - Primary card component
- `.btn-primary` - Neon green CTA button
- `.btn-secondary` - Outlined secondary button
- `.section-header` - Consistent section titles

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch:** `git checkout -b feature/AmazingFeature`
3. **Commit your changes:** `git commit -m 'Add some AmazingFeature'`
4. **Push to the branch:** `git push origin feature/AmazingFeature`
5. **Open a Pull Request**

### Development Guidelines

- Follow existing code style and conventions
- Write meaningful commit messages
- Test your changes thoroughly
- Update documentation as needed
- Add comments for complex logic

---

## 🐛 Known Issues

- None currently reported

If you find a bug, please [open an issue](https://github.com/nirajshukla13/Siddhakala-Automations/issues) with:
- Description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)

---

## 📈 Roadmap

- [ ] Add user authentication system
- [ ] Implement real-time notifications
- [ ] Add more integration options
- [ ] Create mobile app (React Native)
- [ ] Add analytics dashboard
- [ ] Implement AI-powered lead scoring
- [ ] Add multi-language support
- [ ] Create admin panel

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

**Siddhakala Automations**
- Website: [siddhakala.com](https://siddhakala.com)
- Email: hello@siddhakala.com
- GitHub: [@nirajshukla13](https://github.com/nirajshukla13)

---

## 🙏 Acknowledgments

- React team for the amazing framework
- FastAPI for the high-performance backend
- Tailwind CSS for the utility-first CSS framework
- Lucide Icons for beautiful icons
- All our contributors and users

---

## 📞 Support

Need help? We're here for you!

- 📧 Email: hello@siddhakala.com
- 💬 WhatsApp: +91 98765 43210
- 📱 Phone: +91 98765 43210
- 📅 [Book a Call](https://siddhakala.com/contact)

**Office Hours:** Monday - Saturday, 9 AM - 7 PM IST

---

## 🌟 Show Your Support

If you find this project useful, please consider:

- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting new features
- 🤝 Contributing to the code
- 📢 Sharing with others

---

<div align="center">

**Made with ❤️ by Siddhakala Automations**

[Website](https://siddhakala.com) • [GitHub](https://github.com/nirajshukla13) • [Contact](mailto:hello@siddhakala.com)

</div>
