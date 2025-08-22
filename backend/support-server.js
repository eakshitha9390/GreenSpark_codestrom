const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(express.static('.'));

// Demo data storage
let supportTickets = [];
let errorReports = [];
let knowledgeBase = [];

// Initialize demo data
function initDemoData() {
    knowledgeBase = [
        {
            id: 1,
            title: "How to Use AI Assistant",
            category: "AI Features",
            content: "Click microphone for voice input or type questions directly.",
            tags: ["AI", "Voice", "Help"],
            helpful: 15
        },
        {
            id: 2,
            title: "Weather Issues Fix",
            category: "Troubleshooting",
            content: "Check location permissions and refresh the page.",
            tags: ["Weather", "Fix", "Location"],
            helpful: 8
        }
    ];

    supportTickets = [
        {
            id: 1,
            userEmail: "user@example.com",
            subject: "Weather not loading",
            description: "Weather page shows loading forever",
            category: "Technical",
            status: "Open",
            createdAt: new Date().toISOString()
        }
    ];

    errorReports = [
        {
            id: 1,
            errorType: "API Error",
            errorMessage: "Weather API timeout",
            pageUrl: "/weather",
            timestamp: new Date().toISOString()
        }
    ];
}

initDemoData();

// Helper functions
function generateId() {
    return Date.now().toString(36);
}

function getUserFromToken(token) {
    if (token && token.startsWith('Bearer ')) {
        return { id: "demo-user", email: "user@example.com", role: "farmer" };
    }
    return null;
}

// Routes

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', service: 'Help & Support', timestamp: new Date().toISOString() });
});

// 1. ERROR REPORTING
app.post('/api/support/error-report', (req, res) => {
    try {
        const { errorType, errorMessage, pageUrl } = req.body;
        const user = getUserFromToken(req.headers.authorization);

        if (!errorMessage || !errorType) {
            return res.status(400).json({ error: 'Error message and type required' });
        }

        const errorReport = {
            id: generateId(),
            userId: user ? user.id : 'anonymous',
            userEmail: user ? user.email : 'anonymous@example.com',
            errorType,
            errorMessage,
            pageUrl: pageUrl || 'Unknown',
            timestamp: new Date().toISOString(),
            status: 'New'
        };

        errorReports.push(errorReport);
        console.error('Error Report:', errorReport);

        res.status(201).json({
            success: true,
            message: 'Error reported successfully',
            errorId: errorReport.id
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to report error' });
    }
});

// Get error reports (admin)
app.get('/api/support/error-reports', (req, res) => {
    try {
        const user = getUserFromToken(req.headers.authorization);
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ error: 'Admin access required' });
        }

        res.json({ reports: errorReports, total: errorReports.length });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch error reports' });
    }
});

// 2. SUPPORT TICKETS
app.post('/api/support/tickets', (req, res) => {
    try {
        const { subject, description, category } = req.body;
        const user = getUserFromToken(req.headers.authorization);

        if (!subject || !description || !category) {
            return res.status(400).json({ error: 'All fields required' });
        }

        if (!user) {
            return res.status(401).json({ error: 'Login required' });
        }

        const ticket = {
            id: generateId(),
            userId: user.id,
            userEmail: user.email,
            subject,
            description,
            category,
            status: 'Open',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        supportTickets.push(ticket);

        res.status(201).json({
            success: true,
            message: 'Ticket created successfully',
            ticketId: ticket.id
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to create ticket' });
    }
});

// Get user tickets
app.get('/api/support/tickets', (req, res) => {
    try {
        const user = getUserFromToken(req.headers.authorization);
        if (!user) {
            return res.status(401).json({ error: 'Login required' });
        }

        const userTickets = supportTickets.filter(t => t.userId === user.id);
        res.json({ tickets: userTickets, total: userTickets.length });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch tickets' });
    }
});

// 3. KNOWLEDGE BASE
app.get('/api/support/knowledge-base', (req, res) => {
    try {
        const { category, search } = req.query;
        let articles = [...knowledgeBase];

        if (category) {
            articles = articles.filter(a => a.category === category);
        }

        if (search) {
            const searchLower = search.toLowerCase();
            articles = articles.filter(a => 
                a.title.toLowerCase().includes(searchLower) ||
                a.content.toLowerCase().includes(searchLower)
            );
        }

        res.json({ articles, total: articles.length });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch knowledge base' });
    }
});

// Mark article helpful
app.post('/api/support/knowledge-base/:id/helpful', (req, res) => {
    try {
        const { id } = req.params;
        const article = knowledgeBase.find(a => a.id === parseInt(id));
        
        if (!article) {
            return res.status(404).json({ error: 'Article not found' });
        }

        article.helpful += 1;
        res.json({ success: true, helpfulCount: article.helpful });
    } catch (error) {
        res.status(500).json({ error: 'Failed to mark helpful' });
    }
});

// 4. SYSTEM STATUS
app.get('/api/support/system-status', (req, res) => {
    try {
        const status = {
            overall: 'Operational',
            services: {
                auth: 'Operational',
                weather: 'Operational',
                ai: 'Operational',
                crops: 'Operational'
            },
            lastUpdated: new Date().toISOString()
        };

        // Check for recent errors
        const recentErrors = errorReports.filter(e => 
            new Date(e.timestamp) > new Date(Date.now() - 3600000)
        );

        if (recentErrors.length > 5) {
            status.overall = 'Degraded Performance';
        }

        res.json(status);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch status' });
    }
});

// 5. CONTACT SUPPORT
app.post('/api/support/contact', (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({ error: 'All fields required' });
        }

        console.log('Contact Support:', { name, email, subject, message });

        res.json({
            success: true,
            message: 'Message sent successfully',
            referenceId: generateId()
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to send message' });
    }
});

// 6. ANALYTICS (Admin)
app.get('/api/support/analytics', (req, res) => {
    try {
        const user = getUserFromToken(req.headers.authorization);
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ error: 'Admin access required' });
        }

        const analytics = {
            totalTickets: supportTickets.length,
            openTickets: supportTickets.filter(t => t.status === 'Open').length,
            totalErrors: errorReports.length,
            newErrors: errorReports.filter(e => e.status === 'New').length,
            knowledgeArticles: knowledgeBase.length
        };

        res.json(analytics);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch analytics' });
    }
});

// Serve HTML files
app.get('/help', (req, res) => {
    res.sendFile(path.join(__dirname, 'help.html'));
});

app.get('/support', (req, res) => {
    res.sendFile(path.join(__dirname, 'support.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Help & Support Server running on port ${PORT}`);
    console.log(`📚 Knowledge Base: ${knowledgeBase.length} articles`);
    console.log(`🎫 Support Tickets: ${supportTickets.length} tickets`);
    console.log(`⚠️  Error Reports: ${errorReports.length} reports`);
    console.log(`🔗 Health: http://localhost:${PORT}/api/health`);
    console.log(`📖 Knowledge: http://localhost:${PORT}/api/support/knowledge-base`);
    console.log(`🎫 Tickets: http://localhost:${PORT}/api/support/tickets`);
    console.log(`⚠️  Errors: http://localhost:${PORT}/api/support/error-reports`);
});
