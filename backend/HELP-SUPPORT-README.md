# 🚀 GreenSpark Help & Support System

A comprehensive help and support backend system for the GreenSpark agricultural platform, designed to handle user issues, provide knowledge base access, and track support tickets.

## ✨ Features

### 🔧 Error Reporting System
- **Automatic Error Detection**: Catches JavaScript errors and unhandled promise rejections
- **Manual Error Reports**: Users can manually report issues they encounter
- **Error Categorization**: Classifies errors by type (API, UI, Performance, etc.)
- **Admin Dashboard**: View and manage all error reports

### 🎫 Support Ticket System
- **User Ticket Creation**: Logged-in users can create support tickets
- **Ticket Tracking**: Monitor ticket status and updates
- **Category Classification**: Organize tickets by type (Technical, Account, Feature Request, etc.)
- **Response Management**: Support team can respond and update tickets

### 📚 Knowledge Base
- **Searchable Articles**: Find help articles by keyword or category
- **Categorized Content**: Organized by feature areas (AI, Weather, Crops, etc.)
- **Helpful Voting**: Users can mark articles as helpful
- **Dynamic Content**: Easy to add new articles and update existing ones

### 📊 System Monitoring
- **Real-time Status**: Monitor all service health
- **Performance Metrics**: Track system performance and issues
- **Incident Reporting**: Alert when services are down or degraded

### 📧 Contact Support
- **Direct Messaging**: Users can send messages to support team
- **Multiple Channels**: Email and phone support options
- **Response Tracking**: Monitor response times and quality

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd Project
npm install
```

### 2. Start the Support Server
```bash
# Start the main support server
node support-server.js

# Or use nodemon for development
npm run dev
```

### 3. Access the System
- **Support Server**: http://localhost:3001
- **Help Page**: http://localhost:3001/help
- **Health Check**: http://localhost:3001/api/health

## 📁 File Structure

```
Project/
├── support-server.js          # Main support backend server
├── support-package.json       # Dependencies for support server
├── help-simple.html          # Frontend help page
├── help-support-backend.js   # Comprehensive backend (alternative)
└── HELP-SUPPORT-README.md    # This file
```

## 🔌 API Endpoints

### Error Reporting
- `POST /api/support/error-report` - Submit error report
- `GET /api/support/error-reports` - Get error reports (admin only)
- `PUT /api/support/error-reports/:id` - Update error report status

### Support Tickets
- `POST /api/support/tickets` - Create support ticket
- `GET /api/support/tickets` - Get user's tickets
- `GET /api/support/tickets/:id` - Get specific ticket
- `PUT /api/support/tickets/:id` - Update ticket

### Knowledge Base
- `GET /api/support/knowledge-base` - Get articles (with search/filter)
- `GET /api/support/knowledge-base/:id` - Get specific article
- `POST /api/support/knowledge-base/:id/helpful` - Mark article helpful

### System Status
- `GET /api/support/system-status` - Get system health status
- `GET /api/support/analytics` - Get support analytics (admin only)

### Contact Support
- `POST /api/support/contact` - Send contact message

## 🛠️ Usage Examples

### 1. Report an Error
```javascript
// Automatic error reporting (already implemented)
window.addEventListener('error', function(event) {
    // Automatically reports to support system
});

// Manual error reporting
fetch('/api/support/error-report', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        errorType: 'API Error',
        errorMessage: 'Weather API timeout',
        pageUrl: '/weather'
    })
});
```

### 2. Create Support Ticket
```javascript
fetch('/api/support/tickets', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    },
    body: JSON.stringify({
        subject: 'Weather not loading',
        description: 'Weather page shows loading forever',
        category: 'Technical'
    })
});
```

### 3. Search Knowledge Base
```javascript
// Search by keyword
fetch('/api/support/knowledge-base?search=weather')

// Filter by category
fetch('/api/support/knowledge-base?category=AI Features')
```

## 🔐 Authentication

The support system uses JWT tokens for authentication:
- **Public Endpoints**: Error reporting, contact support
- **User Endpoints**: Support tickets, knowledge base
- **Admin Endpoints**: Error reports, analytics

## 📊 Demo Data

The system comes with sample data:
- **Knowledge Base**: 4 sample articles
- **Support Tickets**: 2 sample tickets
- **Error Reports**: 1 sample error report

## 🚨 Error Handling

### Automatic Error Detection
- JavaScript runtime errors
- Unhandled promise rejections
- Network request failures
- API response errors

### Error Categories
- **API Error**: Backend service issues
- **UI Bug**: Frontend display problems
- **Performance Issue**: Slow loading or response
- **Authentication Error**: Login/access problems
- **Data Loading Error**: Content not displaying

## 📈 Monitoring & Analytics

### System Health
- Overall system status
- Individual service status
- Performance metrics
- Incident tracking

### Support Metrics
- Total tickets created
- Average response time
- User satisfaction scores
- Knowledge base usage

## 🔧 Customization

### Adding New Knowledge Articles
```javascript
// In support-server.js, add to knowledgeBase array
{
    id: 5,
    title: "New Article Title",
    category: "New Category",
    content: "Article content here...",
    tags: ["tag1", "tag2"],
    helpful: 0
}
```

### Custom Error Types
```javascript
// Add new error types to the error reporting form
<option value="Custom Error">Custom Error Type</option>
```

### New Ticket Categories
```javascript
// Add new categories to support ticket creation
<option value="New Category">New Category</option>
```

## 🚀 Deployment

### Environment Variables
```bash
PORT=3001                    # Server port
NODE_ENV=production         # Environment mode
```

### Production Considerations
- Replace in-memory storage with MongoDB/PostgreSQL
- Add Redis for caching
- Implement proper JWT verification
- Add rate limiting
- Set up monitoring and logging

## 🆘 Troubleshooting

### Common Issues

1. **Server won't start**
   - Check if port 3001 is available
   - Verify all dependencies are installed

2. **API calls failing**
   - Check server is running
   - Verify endpoint URLs
   - Check authentication tokens

3. **Frontend not loading**
   - Ensure help.html is accessible
   - Check browser console for errors

### Debug Mode
```bash
# Enable debug logging
DEBUG=* node support-server.js
```

## 📞 Support

For issues with the support system itself:
- **Email**: support@greenspark.com
- **Documentation**: Check this README
- **Issues**: Report bugs through the system

## 🔄 Updates & Maintenance

### Regular Tasks
- Monitor error reports for patterns
- Update knowledge base articles
- Review and respond to support tickets
- Analyze system performance metrics

### Backup & Recovery
- Export knowledge base articles
- Backup support ticket data
- Monitor system logs

---

**Built with ❤️ for GreenSpark Agricultural Platform**

*Last updated: December 2024*
