# 🔧 GreenSpark Backend

The backend server for the GreenSpark Agricultural Technology Platform.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start
```

## 📁 Project Structure

```
backend/
├── server.js                    # Main Express server
├── simple-server.js            # Demo server for development
├── support-server.js           # Help & Support backend
├── help-support-backend.js     # Comprehensive support system
├── package.json                # Main dependencies
├── package-simple.json         # Simple server dependencies
├── support-package.json        # Support server dependencies
├── config.env                  # Environment variables
├── config.env.example          # Environment template
├── Procfile                    # Heroku deployment
├── vercel.json                 # Vercel deployment
├── deploy.sh                   # Deployment script
├── test-api.js                 # API testing utilities
└── README.md                   # This file
```

## 🌐 Deployment Options

### 1. Heroku (Recommended for Backend)
```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create new app
heroku create greenspark-backend

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set PORT=3000

# Deploy
git push heroku main
```

### 2. Railway
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Initialize project
railway init

# Deploy
railway up
```

### 3. DigitalOcean App Platform
- Connect your GitHub repository
- Select Node.js as runtime
- Set build command: `npm install`
- Set run command: `npm start`

### 4. Vercel (Serverless)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `PUT /api/auth/change-password` - Password change
- `GET /api/auth/profile` - User profile

### Support System
- `POST /api/support/error-report` - Report errors
- `POST /api/support/tickets` - Create support tickets
- `GET /api/support/knowledge-base` - Get help articles
- `GET /api/support/system-status` - System health

### Health Check
- `GET /api/health` - Server status

## 🔐 Environment Variables

Create a `config.env` file:
```env
NODE_ENV=production
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
OPENAI_API_KEY=your_openai_api_key
```

## 🚨 Security Features

- JWT authentication
- Password hashing with bcrypt
- CORS configuration
- Rate limiting
- Helmet security headers
- Input validation

## 📊 Monitoring

- Health check endpoints
- Error logging
- Performance metrics
- User activity tracking

## 🔄 Development

### Local Development
```bash
# Start simple demo server
node simple-server.js

# Start support server
node support-server.js

# Start main server
node server.js
```

### Testing
```bash
# Test API endpoints
node test-api.js
```

## 📞 Support

For backend issues:
- Check the logs
- Verify environment variables
- Test API endpoints
- Review error messages

---

**Built with ❤️ for GreenSpark Agricultural Platform**
