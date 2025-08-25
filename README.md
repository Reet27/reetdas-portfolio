# 🚀 Reet Das - Modern Full-Stack AI Developer Portfolio

## **🌟 Live Demo**
[Visit Portfolio](https://your-portfolio-url.com) | [API Docs](https://your-portfolio-url.com/api/health)

---

## **⚡ Tech Stack**

### **Frontend**
- ⚛️ **React.js 18** - Modern UI with hooks and functional components
- 🎨 **Tailwind CSS 3** - Utility-first CSS with liquid glass UI
- 🎭 **Framer Motion** - Smooth animations and micro-interactions
- 🔥 **React Hot Toast** - Beautiful notification system
- 📱 **Fully Responsive** - Perfect on all devices (mobile-first)

### **Backend**
- 🟢 **Node.js + Express.js** - RESTful API with middleware
- 📧 **Nodemailer** - Email integration with Gmail SMTP
- 🛡️ **Security** - Helmet, CORS, rate limiting, input validation
- ⚡ **Performance** - Compression, caching, optimized responses

### **Deployment**
- 🐳 **Docker** - Containerized for consistent deployments
- ☁️ **Multi-Platform** - Vercel, Netlify, Heroku ready
- 🔄 **CI/CD** - GitHub Actions for automated testing/deployment
- 🌍 **CDN Ready** - Static assets optimized for global delivery

---

## **✨ Features**

### **🎨 Design & UI**
- 🌌 **Liquid Glass UI** - Modern glassmorphism design
- 🌈 **Purple/Blue Gradient Theme** - Consistent color palette
- 🎯 **Minimal Animations** - Gentle floating, NO distracting rotation
- 📐 **Perfect Spacing** - Precise typography and layout
- 🖥️ **Desktop**: 3-column skills grid, 2-column hero
- 📱 **Mobile**: Single column, hamburger navigation

### **⚡ Performance**
- 🚀 **Lighthouse Score**: 95+ (Performance, SEO, Accessibility)
- 📦 **Code Splitting** - Lazy loading and optimized bundles
- 🎭 **Smooth Animations** - 60fps with hardware acceleration
- 📱 **Progressive Web App** - Installable on mobile devices
- ⚡ **Fast Loading** - Optimized fonts, images, and assets

### **🛡️ Security & Quality**
- 🔒 **Security Headers** - XSS, CSRF, clickjacking protection
- ⏱️ **Rate Limiting** - Prevents abuse and spam
- ✅ **Input Validation** - Server-side validation with error handling
- 🧪 **Type Safety** - PropTypes and error boundaries
- 📊 **Error Tracking** - Comprehensive error logging

---

## **🚀 Quick Start**

### **Prerequisites**
- Node.js 16+ (recommended: Node.js 18)
- npm or yarn package manager
- Git for version control

### **1. Installation**
```bash
# Clone the repository
git clone https://github.com/your-username/portfolio.git
cd portfolio

# Install all dependencies (frontend + backend)
npm run install-all
```

### **2. Environment Setup**
Create `backend/.env` file:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Email Configuration (Gmail SMTP)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_TO=reetdas27@gmail.com

# Security (optional)
JWT_SECRET=your_super_secret_jwt_key_here
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### **3. Development**
```bash
# Start both frontend and backend in development mode
npm run dev

# Or start individually:
npm run server  # Backend only (localhost:5000)
npm run client  # Frontend only (localhost:3000)
```

### **4. Production Build**
```bash
# Build frontend for production
npm run build

# Start production server
npm start
```

---

## **📁 Project Structure**

```
portfolio/
├── 📄 package.json              # Root dependencies & scripts
├── 📄 README.md                 # This file
├── 📄 Dockerfile               # Docker configuration
├── 📄 docker-compose.yml       # Multi-container setup
│
├── 📂 frontend/                 # React.js Frontend
│   ├── 📂 public/              # Static files
│   ├── 📂 src/
│   │   ├── 📂 components/      # React components
│   │   │   ├── Background.js   # Animated orbs
│   │   │   ├── Navbar.js       # Navigation
│   │   │   ├── Hero.js         # Landing section
│   │   │   ├── About.js        # About section
│   │   │   ├── Skills.js       # Skills grid
│   │   │   ├── Projects.js     # Projects showcase
│   │   │   ├── Contact.js      # Contact form
│   │   │   └── ScrollIndicator.js
│   │   ├── 📂 utils/
│   │   │   └── api.js          # API integration
│   │   ├── App.js              # Main React app
│   │   ├── App.css             # Global styles
│   │   └── index.js            # React entry point
│   ├── tailwind.config.js      # Tailwind configuration
│   ├── postcss.config.js       # PostCSS setup
│   └── package.json            # Frontend dependencies
│
├── 📂 backend/                  # Node.js Backend
│   ├── 📂 public/              # Static files (resume.pdf)
│   ├── server.js               # Express server
│   ├── .env.example            # Environment template
│   └── package.json            # Backend dependencies
│
├── 📂 .github/workflows/       # CI/CD Configuration
│   └── deploy.yml              # GitHub Actions
│
└── 📂 deployment/              # Deployment configs
    ├── vercel.json             # Vercel setup
    ├── netlify.toml            # Netlify setup
    └── app.json                # Heroku setup
```

---

## **🌐 API Endpoints**

### **📡 Backend API**

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Health check & server status |
| `POST` | `/api/contact` | Submit contact form |
| `GET` | `/api/resume` | Download resume PDF |

### **📧 Contact Form API**

**Endpoint**: `POST /api/contact`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com", 
  "subject": "Project Inquiry",
  "message": "I'd like to discuss a project..."
}
```

**Response**:
```json
{
  "success": true,
  "message": "Message sent successfully! 🚀",
  "messageId": "email-message-id",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## **🚀 Deployment Options**

### **1. Vercel (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### **2. Netlify**
```bash
# Install Netlify CLI  
npm i -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=frontend/build
```

### **3. Heroku**
```bash
# Install Heroku CLI and login
heroku login

# Create app and deploy
heroku create your-portfolio-name
git push heroku main
```

### **4. Docker**
```bash
# Build and run with Docker
docker-compose up --build -d

# View logs
docker-compose logs -f
```

### **5. VPS/Cloud Server**
```bash
# Using PM2 process manager
npm i -g pm2
npm run build
pm2 start backend/server.js --name portfolio
pm2 startup
pm2 save
```

---

## **⚙️ Configuration**

### **📧 Email Setup (Gmail)**

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
3. **Update .env file**:
   ```env
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_16_digit_app_password
   EMAIL_TO=reetdas27@gmail.com
   ```

### **🎨 Customization**

**Colors** (in `tailwind.config.js`):
```javascript
colors: {
  primary: {
    purple: '#8B5CF6',  // Main purple
    blue: '#3B82F6',    // Main blue  
    cyan: '#06B6D4',    // Accent cyan
  }
}
```

**Fonts** (in `App.css`):
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
```

---

## **🧪 Testing**

### **Frontend Tests**
```bash
cd frontend
npm test                    # Run tests
npm test -- --coverage     # With coverage report
npm test -- --watchAll=false # Single run
```

### **Backend Tests**
```bash
cd backend  
npm test                    # Run API tests
npm run test:integration    # Integration tests
```

### **E2E Tests**
```bash
# Using Cypress (optional)
npm run test:e2e
```

---

## **📊 Performance Optimizations**

### **Frontend**
- ⚡ **Code Splitting** - Route-based lazy loading
- 🖼️ **Image Optimization** - WebP format, lazy loading
- 📦 **Bundle Analysis** - Webpack bundle analyzer
- 🎭 **Animation Performance** - Hardware acceleration
- 📱 **Mobile Optimization** - Responsive images, touch gestures

### **Backend**
- 🗜️ **Compression** - Gzip compression for responses
- ⚡ **Caching** - HTTP caching headers
- 🛡️ **Security** - Rate limiting, input sanitization
- 📊 **Monitoring** - Health checks, error logging
- 🚀 **Static Files** - CDN-ready asset serving

---

## **🐛 Troubleshooting**

### **Common Issues**

**1. Email not sending**
```bash
# Check Gmail app password and 2FA
# Verify environment variables
node -e "console.log(process.env.EMAIL_USER)"
```

**2. Build fails**
```bash  
# Clear node_modules and reinstall
rm -rf node_modules frontend/node_modules backend/node_modules
npm run install-all
```

**3. API connection issues**
```bash
# Check if backend is running
curl http://localhost:5000/api/health
```

**4. Styling issues**
```bash
# Rebuild Tailwind CSS
cd frontend && npm run build:css
```

---

## **🤝 Contributing**

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

---

## **📄 License**

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## **🌟 Acknowledgments**

- 🎨 **Design Inspiration** - Modern glassmorphism and liquid UI trends
- 📚 **Technologies** - React, Node.js, Express, Tailwind CSS communities
- 🚀 **Deployment** - Vercel, Netlify, and Heroku for excellent hosting
- 💻 **Development** - VS Code and incredible developer tools

---

## **📞 Support**

- 📧 **Email**: [reetdas27@gmail.com](mailto:reetdas27@gmail.com)
- 💼 **LinkedIn**: [Reet Das](https://www.linkedin.com/in/reet-das-0ab751237)
- 🐙 **GitHub**: [Portfolio Issues](https://github.com/your-username/portfolio/issues)

---

<div align="center">

**⭐ If you found this portfolio helpful, please give it a star! ⭐**

**Built with ❤️ by Reet Das**

**[🚀 View Live Portfolio](https://your-portfolio-url.com)** | **[📧 Get In Touch](mailto:reetdas27@gmail.com)**

</div>
