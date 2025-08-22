# GreenSpark Agricultural Platform - Simple Demo

A complete agricultural technology platform with authentication, AI assistant, weather monitoring, crop management, and pest control features.

## 🚀 Quick Start

### Option 1: Run with Simple Server (Recommended for Demo)

1. **Install Node.js** (version 14 or higher)
   - Download from [nodejs.org](https://nodejs.org/)

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open your browser**
   - Navigate to: `http://localhost:3000`
   - The application will work immediately with demo data

### Option 2: Run with Full Backend (Advanced)

If you want to use the full MongoDB backend:

1. **Install MongoDB** and start the service
2. **Copy `config.env.example` to `config.env`** and fill in your details
3. **Install full dependencies**: `npm install` (uses the main package.json)
4. **Start the full server**: `npm run dev`

## 🔑 Demo Credentials

The application includes pre-configured demo accounts:

- **Admin**: `admin@greenspark.com` / `admin123`
- **Farmer**: `farmer@example.com` / `password123`
- **Investor**: `investor@example.com` / `password123`
- **Your Email**: `eakshitha.kudulla@sasi.ac.in` / `password123`

## ✨ Features

### 🔐 Authentication System
- **Login/Signup**: Works with demo mode or real backend
- **Role-based Access**: Admin, Farmer, Investor, Expert roles
- **Password Management**: Change passwords with validation
- **Session Management**: JWT tokens and localStorage

### 🎨 User Interface
- **Responsive Design**: Works on all devices
- **Dark/Light Mode**: Theme switching with persistence
- **Multi-language Support**: English, Spanish, French, German, Hindi, Chinese, Japanese, Arabic
- **Modern UI**: Built with Tailwind CSS

### 🤖 AI Assistant
- **ChatGPT-like Interface**: Conversational AI for farming questions
- **Smart Responses**: Context-aware agricultural advice
- **Real-time Chat**: Instant responses to user queries

### 🌤️ Weather System
- **Location-based Search**: Find weather for any location
- **Current Conditions**: Temperature, humidity, wind, visibility
- **7-Day Forecast**: Extended weather predictions
- **Weather Alerts**: Important weather warnings

### 🌾 Crop Management
- **Search & Filter**: Find crops by name, category, season
- **Detailed Information**: Growing requirements, pests, diseases
- **Best Practices**: Farming techniques and recommendations

### 🐛 Pest Control
- **Crop-specific Solutions**: Find pesticides for specific crops
- **Disease Management**: Treatment and prevention strategies
- **Integrated Solutions**: Chemical and organic approaches

### ⚙️ Settings & Preferences
- **Theme Customization**: Light, dark, or auto themes
- **Language Selection**: Multiple language support
- **Notification Preferences**: Email, push, and weather alerts
- **Profile Management**: Update user information

## 🛠️ Technical Details

### Frontend
- **HTML5**: Semantic markup
- **Tailwind CSS**: Utility-first CSS framework
- **Vanilla JavaScript**: No heavy frameworks
- **Responsive Design**: Mobile-first approach

### Backend (Simple Server)
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **Mock APIs**: Simulated backend responses
- **Static File Serving**: HTML, CSS, JS files

### Data Storage
- **LocalStorage**: User preferences and session data
- **Mock Database**: In-memory data for demo purposes
- **Real-time Updates**: Immediate UI changes

## 📱 Pages & Navigation

1. **Home** (`/`) - Landing page with features
2. **Login** (`/login`) - User authentication
3. **Signup** (`/signup`) - New user registration
4. **Dashboard** (`/dashboard`) - Main user interface
5. **Profile** (`/profile`) - User profile management
6. **Settings** (`/settings`) - App preferences
7. **AI Assistant** (`/ai`) - AI chat interface
8. **Weather** (`/weather`) - Weather information
9. **Crop Details** (`/crop-details`) - Crop management
10. **Pests** (`/pests`) - Pest control solutions

## 🔧 Customization

### Adding New Crops
Edit the `crops` array in `simple-server.js`:

```javascript
{
    id: 5,
    name: 'Corn',
    category: 'Grains',
    season: 'Summer',
    description: 'High-yield grain crop',
    pests: ['Corn borer', 'Aphids'],
    diseases: ['Rust', 'Smut'],
    solutions: ['Bt corn', 'Crop rotation']
}
```

### Adding New Languages
Edit the `translations` object in `settings.html`:

```javascript
'de': {
    'title': 'Einstellungen',
    'passwordSection': 'Passwort ändern',
    'themeSection': 'Theme-Einstellungen',
    'languageSection': 'Sprache und Region'
}
```

### Customizing AI Responses
Modify the `/api/chat` endpoint in `simple-server.js`:

```javascript
if (message.toLowerCase().includes('organic')) {
    response = "Organic farming focuses on natural methods...";
}
```

## 🚀 Deployment

### Local Development
```bash
npm run dev  # Uses nodemon for auto-restart
```

### Production
```bash
npm start    # Standard Node.js server
```

### Environment Variables
```bash
PORT=3000    # Server port (default: 3000)
```

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Change port in simple-server.js
   const PORT = process.env.PORT || 3001;
   ```

2. **Page not found**
   - Ensure all HTML files are in the same directory
   - Check file names match exactly (case-sensitive)

3. **Authentication not working**
   - Clear browser localStorage
   - Check browser console for errors
   - Verify server is running

4. **Styling issues**
   - Check internet connection (Tailwind CSS is loaded from CDN)
   - Verify Tailwind CSS script is loading

### Debug Mode
Open browser console (F12) to see:
- Authentication status
- API requests
- Error messages
- User preferences

## 📞 Support

For issues or questions:
1. Check the browser console for error messages
2. Verify all files are in the correct directory
3. Ensure Node.js version is 14 or higher
4. Restart the server if needed

## 🎯 Next Steps

To enhance the application:

1. **Add Real Database**: Replace mock data with MongoDB
2. **Implement Real AI**: Connect to OpenAI or similar API
3. **Add Real Weather API**: Integrate with weather services
4. **User Management**: Admin panel for user management
5. **Mobile App**: React Native or Flutter mobile app
6. **Analytics**: User behavior and farming insights
7. **Notifications**: Real-time push notifications
8. **Payment Integration**: Subscription or payment processing

---

**GreenSpark** - Revolutionizing Agriculture with Technology 🌱
