const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(express.static('.'));

// In-memory storage for demo (replace with MongoDB in production)
let supportTickets = [];
let errorReports = [];
let knowledgeBase = [];
let userSessions = {};

// Initialize demo data
function initializeDemoData() {
    // Sample knowledge base articles
    knowledgeBase = [
        {
            id: 1,
            title: "How to Use the AI Assistant",
            category: "AI Features",
            content: "The AI Assistant helps you with agricultural queries. Click the microphone button for voice input or type your questions directly.",
            tags: ["AI", "Voice", "Assistant"],
            helpful: 15,
            created: new Date().toISOString()
        },
        {
            id: 2,
            title: "Weather Data Troubleshooting",
            category: "Weather",
            content: "If weather data isn't loading, check your location permissions and internet connection. Try refreshing the page.",
            tags: ["Weather", "Location", "Troubleshooting"],
            helpful: 8,
            created: new Date().toISOString()
        },
        {
            id: 3,
            title: "Crop Search Guide",
            category: "Crops",
            content: "Use the search bar to find specific crops. You can filter by season, region, and crop type.",
            tags: ["Crops", "Search", "Filter"],
            helpful: 12,
            created: new Date().toISOString()
        },
        {
            id: 4,
            title: "Account Settings Guide",
            category: "Account",
            content: "Manage your profile, change password, and customize theme preferences in the Settings page.",
            tags: ["Account", "Settings", "Profile"],
            helpful: 20,
            created: new Date().toISOString()
        }
    ];

    // Sample support tickets
    supportTickets = [
        {
            id: 1,
            userId: "demo-user-1",
            userEmail: "farmer@example.com",
            subject: "Weather data not loading",
            description: "The weather page shows 'Loading...' but never displays weather information.",
            category: "Technical Issue",
            priority: "Medium",
            status: "Open",
            assignedTo: null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            attachments: []
        },
        {
            id: 2,
            userId: "demo-user-2",
            userEmail: "investor@example.com",
            subject: "AI Assistant not responding",
            description: "When I ask questions to the AI, it shows an error message.",
            category: "AI Features",
            priority: "High",
            status: "In Progress",
            assignedTo: "support-team",
            createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
            updatedAt: new Date().toISOString(),
            attachments: []
        }
    ];

    // Sample error reports
    errorReports = [
        {
            id: 1,
            userId: "demo-user-1",
            userEmail: "farmer@example.com",
            errorType: "API Error",
            errorMessage: "Failed to fetch weather data: Network timeout",
            errorStack: "Error: Network timeout\n    at fetchWeatherData (weather.js:45:12)",
            userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            pageUrl: "/weather",
            timestamp: new Date().toISOString(),
            status: "New",
            priority: "Medium"
        }
    ];
}

// Initialize demo data
initializeDemoData();

// Helper function to generate unique IDs
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Helper function to validate email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Helper function to get user from token (demo implementation)
function getUserFromToken(token) {
    // In production, verify JWT token
    if (token && token.startsWith('Bearer ')) {
        const tokenValue = token.substring(7);
        // For demo, return a mock user
        return {
            id: "demo-user-" + Math.floor(Math.random() * 1000),
            email: "user@example.com",
            role: "farmer"
        };
    }
    return null;
}

// Routes

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', service: 'Help & Support Backend', timestamp: new Date().toISOString() });
});

// 1. ERROR REPORTING SYSTEM
// Report a new error
app.post('/api/support/error-report', (req, res) => {
    try {
        const { errorType, errorMessage, errorStack, pageUrl, userAgent } = req.body;
        const authHeader = req.headers.authorization;
        const user = getUserFromToken(authHeader);

        if (!errorMessage || !errorType) {
            return res.status(400).json({ error: 'Error message and type are required' });
        }

        const errorReport = {
            id: generateId(),
            userId: user ? user.id : 'anonymous',
            userEmail: user ? user.email : 'anonymous@example.com',
            errorType,
            errorMessage,
            errorStack: errorStack || '',
            userAgent: userAgent || req.headers['user-agent'] || 'Unknown',
            pageUrl: pageUrl || req.headers.referer || 'Unknown',
            timestamp: new Date().toISOString(),
            status: 'New',
            priority: errorType === 'Critical' ? 'High' : 'Medium'
        };

        errorReports.push(errorReport);

        // Log error for monitoring
        console.error('Error Report:', errorReport);

        res.status(201).json({
            success: true,
            message: 'Error report submitted successfully',
            errorId: errorReport.id
        });
    } catch (error) {
        console.error('Error submitting error report:', error);
        res.status(500).json({ error: 'Failed to submit error report' });
    }
});

// Get error reports (admin only)
app.get('/api/support/error-reports', (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        const user = getUserFromToken(authHeader);

        if (!user || user.role !== 'admin') {
            return res.status(403).json({ error: 'Admin access required' });
        }

        const { status, priority, page } = req.query;
        let filteredReports = [...errorReports];

        // Apply filters
        if (status) {
            filteredReports = filteredReports.filter(report => report.status === status);
        }
        if (priority) {
            filteredReports = filteredReports.filter(report => report.priority === priority);
        }

        // Pagination
        const pageSize = 20;
        const currentPage = parseInt(page) || 1;
        const startIndex = (currentPage - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginatedReports = filteredReports.slice(startIndex, endIndex);

        res.json({
            reports: paginatedReports,
            pagination: {
                currentPage,
                totalPages: Math.ceil(filteredReports.length / pageSize),
                totalReports: filteredReports.length,
                pageSize
            }
        });
    } catch (error) {
        console.error('Error fetching error reports:', error);
        res.status(500).json({ error: 'Failed to fetch error reports' });
    }
});

// Update error report status
app.put('/api/support/error-reports/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { status, priority, notes } = req.body;
        const authHeader = req.headers.authorization;
        const user = getUserFromToken(authHeader);

        if (!user || user.role !== 'admin') {
            return res.status(403).json({ error: 'Admin access required' });
        }

        const reportIndex = errorReports.findIndex(report => report.id === id);
        if (reportIndex === -1) {
            return res.status(404).json({ error: 'Error report not found' });
        }

        errorReports[reportIndex] = {
            ...errorReports[reportIndex],
            status: status || errorReports[reportIndex].status,
            priority: priority || errorReports[reportIndex].priority,
            notes: notes || errorReports[reportIndex].notes,
            updatedAt: new Date().toISOString()
        };

        res.json({
            success: true,
            message: 'Error report updated successfully',
            report: errorReports[reportIndex]
        });
    } catch (error) {
        console.error('Error updating error report:', error);
        res.status(500).json({ error: 'Failed to update error report' });
    }
});

// 2. SUPPORT TICKET SYSTEM
// Create a new support ticket
app.post('/api/support/tickets', (req, res) => {
    try {
        const { subject, description, category, priority } = req.body;
        const authHeader = req.headers.authorization;
        const user = getUserFromToken(authHeader);

        if (!subject || !description || !category) {
            return res.status(400).json({ error: 'Subject, description, and category are required' });
        }

        if (!user) {
            return res.status(401).json({ error: 'Authentication required' });
        }

        const ticket = {
            id: generateId(),
            userId: user.id,
            userEmail: user.email,
            subject,
            description,
            category,
            priority: priority || 'Medium',
            status: 'Open',
            assignedTo: null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            attachments: []
        };

        supportTickets.push(ticket);

        res.status(201).json({
            success: true,
            message: 'Support ticket created successfully',
            ticketId: ticket.id,
            ticket
        });
    } catch (error) {
        console.error('Error creating support ticket:', error);
        res.status(500).json({ error: 'Failed to create support ticket' });
    }
});

// Get user's support tickets
app.get('/api/support/tickets', (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        const user = getUserFromToken(authHeader);

        if (!user) {
            return res.status(401).json({ error: 'Authentication required' });
        }

        const userTickets = supportTickets.filter(ticket => ticket.userId === user.id);
        const { status, category } = req.query;
        let filteredTickets = [...userTickets];

        if (status) {
            filteredTickets = filteredTickets.filter(ticket => ticket.status === status);
        }
        if (category) {
            filteredTickets = filteredTickets.filter(ticket => ticket.category === category);
        }

        res.json({
            tickets: filteredTickets,
            total: filteredTickets.length
        });
    } catch (error) {
        console.error('Error fetching support tickets:', error);
        res.status(500).json({ error: 'Failed to fetch support tickets' });
    }
});

// Get specific ticket details
app.get('/api/support/tickets/:id', (req, res) => {
    try {
        const { id } = req.params;
        const authHeader = req.headers.authorization;
        const user = getUserFromToken(authHeader);

        if (!user) {
            return res.status(401).json({ error: 'Authentication required' });
        }

        const ticket = supportTickets.find(t => t.id === id);
        if (!ticket) {
            return res.status(404).json({ error: 'Ticket not found' });
        }

        // Users can only see their own tickets, admins can see all
        if (ticket.userId !== user.id && user.role !== 'admin') {
            return res.status(403).json({ error: 'Access denied' });
        }

        res.json({ ticket });
    } catch (error) {
        console.error('Error fetching ticket:', error);
        res.status(500).json({ error: 'Failed to fetch ticket' });
    }
});

// Update ticket status
app.put('/api/support/tickets/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { status, notes } = req.body;
        const authHeader = req.headers.authorization;
        const user = getUserFromToken(authHeader);

        if (!user) {
            return res.status(401).json({ error: 'Authentication required' });
        }

        const ticketIndex = supportTickets.findIndex(t => t.id === id);
        if (ticketIndex === -1) {
            return res.status(404).json({ error: 'Ticket not found' });
        }

        const ticket = supportTickets[ticketIndex];
        if (ticket.userId !== user.id && user.role !== 'admin') {
            return res.status(403).json({ error: 'Access denied' });
        }

        // Users can only add notes, admins can change status
        if (user.role === 'admin' && status) {
            ticket.status = status;
        }
        if (notes) {
            if (!ticket.notes) ticket.notes = [];
            ticket.notes.push({
                text: notes,
                author: user.email,
                timestamp: new Date().toISOString()
            });
        }

        ticket.updatedAt = new Date().toISOString();

        res.json({
            success: true,
            message: 'Ticket updated successfully',
            ticket
        });
    } catch (error) {
        console.error('Error updating ticket:', error);
        res.status(500).json({ error: 'Failed to update ticket' });
    }
});

// 3. KNOWLEDGE BASE SYSTEM
// Get knowledge base articles
app.get('/api/support/knowledge-base', (req, res) => {
    try {
        const { category, search, tag } = req.query;
        let filteredArticles = [...knowledgeBase];

        // Filter by category
        if (category) {
            filteredArticles = filteredArticles.filter(article => article.category === category);
        }

        // Search by title or content
        if (search) {
            const searchLower = search.toLowerCase();
            filteredArticles = filteredArticles.filter(article => 
                article.title.toLowerCase().includes(searchLower) ||
                article.content.toLowerCase().includes(searchLower)
            );
        }

        // Filter by tag
        if (tag) {
            filteredArticles = filteredArticles.filter(article => 
                article.tags.some(t => t.toLowerCase() === tag.toLowerCase())
            );
        }

        res.json({
            articles: filteredArticles,
            total: filteredArticles.length
        });
    } catch (error) {
        console.error('Error fetching knowledge base:', error);
        res.status(500).json({ error: 'Failed to fetch knowledge base' });
    }
});

// Get specific article
app.get('/api/support/knowledge-base/:id', (req, res) => {
    try {
        const { id } = req.params;
        const article = knowledgeBase.find(a => a.id === parseInt(id));
        
        if (!article) {
            return res.status(404).json({ error: 'Article not found' });
        }

        res.json({ article });
    } catch (error) {
        console.error('Error fetching article:', error);
        res.status(500).json({ error: 'Failed to fetch article' });
    }
});

// Mark article as helpful
app.post('/api/support/knowledge-base/:id/helpful', (req, res) => {
    try {
        const { id } = req.params;
        const articleIndex = knowledgeBase.findIndex(a => a.id === parseInt(id));
        
        if (articleIndex === -1) {
            return res.status(404).json({ error: 'Article not found' });
        }

        knowledgeBase[articleIndex].helpful += 1;

        res.json({
            success: true,
            message: 'Article marked as helpful',
            helpfulCount: knowledgeBase[articleIndex].helpful
        });
    } catch (error) {
        console.error('Error marking article as helpful:', error);
        res.status(500).json({ error: 'Failed to mark article as helpful' });
    }
});

// 4. SYSTEM STATUS & MONITORING
// Get system status
app.get('/api/support/system-status', (req, res) => {
    try {
        const status = {
            overall: 'Operational',
            services: {
                authentication: 'Operational',
                weather: 'Operational',
                ai: 'Operational',
                crops: 'Operational',
                database: 'Operational'
            },
            lastUpdated: new Date().toISOString(),
            incidents: []
        };

        // Check for recent errors
        const recentErrors = errorReports.filter(report => 
            new Date(report.timestamp) > new Date(Date.now() - 3600000) // Last hour
        );

        if (recentErrors.length > 10) {
            status.overall = 'Degraded Performance';
            status.services.ai = 'Degraded Performance';
        }

        if (recentErrors.length > 20) {
            status.overall = 'Partial Outage';
            status.services.ai = 'Partial Outage';
        }

        res.json(status);
    } catch (error) {
        console.error('Error fetching system status:', error);
        res.status(500).json({ error: 'Failed to fetch system status' });
    }
});

// 5. CONTACT SUPPORT
// Send contact message
app.post('/api/support/contact', (req, res) => {
    try {
        const { name, email, subject, message, category } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        // In production, send email to support team
        console.log('Contact Support Message:', {
            name,
            email,
            subject,
            message,
            category,
            timestamp: new Date().toISOString()
        });

        res.json({
            success: true,
            message: 'Your message has been sent successfully. We will respond within 24 hours.',
            referenceId: generateId()
        });
    } catch (error) {
        console.error('Error sending contact message:', error);
        res.status(500).json({ error: 'Failed to send message' });
    }
});

// 6. ANALYTICS & REPORTING
// Get support analytics (admin only)
app.get('/api/support/analytics', (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        const user = getUserFromToken(authHeader);

        if (!user || user.role !== 'admin') {
            return res.status(403).json({ error: 'Admin access required' });
        }

        const now = new Date();
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

        const analytics = {
            totalTickets: supportTickets.length,
            openTickets: supportTickets.filter(t => t.status === 'Open').length,
            resolvedTickets: supportTickets.filter(t => t.status === 'Resolved').length,
            totalErrors: errorReports.length,
            newErrors: errorReports.filter(e => e.status === 'New').length,
            ticketsByCategory: {},
            errorsByType: {},
            responseTime: {
                average: '2.5 hours',
                target: '4 hours'
            },
            satisfaction: {
                average: 4.2,
                total: 45
            }
        };

        // Calculate category distribution
        supportTickets.forEach(ticket => {
            analytics.ticketsByCategory[ticket.category] = (analytics.ticketsByCategory[ticket.category] || 0) + 1;
        });

        // Calculate error type distribution
        errorReports.forEach(error => {
            analytics.errorsByType[error.errorType] = (analytics.errorsByType[error.errorType] || 0) + 1;
        });

        res.json(analytics);
    } catch (error) {
        console.error('Error fetching analytics:', error);
        res.status(500).json({ error: 'Failed to fetch analytics' });
    }
});

// Serve static files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'home.html'));
});

app.get('/help', (req, res) => {
    res.sendFile(path.join(__dirname, 'help.html'));
});

app.get('/support', (req, res) => {
    res.sendFile(path.join(__dirname, 'support.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Help & Support Backend running on port ${PORT}`);
    console.log(`📚 Knowledge Base: ${knowledgeBase.length} articles`);
    console.log(`🎫 Support Tickets: ${supportTickets.length} tickets`);
    console.log(`⚠️  Error Reports: ${errorReports.length} reports`);
    console.log(`🔗 Health Check: http://localhost:${PORT}/api/health`);
    console.log(`📖 Knowledge Base: http://localhost:${PORT}/api/support/knowledge-base`);
    console.log(`🎫 Support Tickets: http://localhost:${PORT}/api/support/tickets`);
    console.log(`⚠️  Error Reports: http://localhost:${PORT}/api/support/error-reports`);
});

module.exports = app;
