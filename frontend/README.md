# 🌱 GreenSpark Frontend

The frontend application for the GreenSpark Agricultural Technology Platform.

## 🚀 Quick Start

### Local Development
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Or start production server
npm start
```

The application will be available at: `http://localhost:3000`

## 📁 Project Structure

```
frontend/
├── index.html          # Main landing page
├── home.html           # Home page
├── login.html          # User authentication
├── signup.html         # User registration
├── dashboard.html      # Main dashboard
├── profile.html        # User profile
├── settings.html       # User settings
├── AI.html            # AI Assistant
├── weather.html        # Weather information
├── crop-details.html   # Crop information
├── pests.html          # Pest management
├── investment.html     # Investment opportunities
├── help-simple.html    # Help & support
├── js/                 # JavaScript files
│   └── auth.js        # Authentication utilities
└── package.json        # Dependencies and scripts
```

## 🌐 Deployment Options

### 1. GitHub Pages (Recommended)
```bash
# Push to GitHub repository
git add .
git commit -m "Initial frontend commit"
git push origin main

# Enable GitHub Pages in repository settings
# Source: Deploy from a branch
# Branch: main
# Folder: / (root)
```

### 2. Netlify
```bash
# Deploy via Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=.
```

### 3. Vercel
```bash
# Deploy via Vercel CLI
npm install -g vercel
vercel --prod
```

## 🔧 Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Multi-language Support**: English, Spanish, French, German, Hindi
- **Dark/Light Theme**: User preference management
- **Authentication**: Login/signup with demo mode
- **AI Assistant**: ChatGPT-like interface with voice input
- **Weather Integration**: Location-based weather data
- **Crop Management**: Search and information system
- **Pest Control**: Pesticide recommendations
- **User Profiles**: Personalization and settings

## 📱 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🚨 Important Notes

- The frontend is designed to work with the GreenSpark backend
- Demo mode is available when backend is not accessible
- All API calls are configured for production deployment
- Authentication tokens are stored in localStorage

## 📞 Support

For technical support or questions:
- Check the help-simple.html page
- Review the backend documentation
- Contact the development team

---

**Built with ❤️ for GreenSpark Agricultural Platform**
