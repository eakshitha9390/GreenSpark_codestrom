const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('.'));

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

// Mock authentication endpoints for demo
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    
    // Demo user database
    const demoUsers = {
        'admin@greenspark.com': { password: 'admin123', role: 'admin', name: 'Admin User' },
        'farmer@example.com': { password: 'password123', role: 'farmer', name: 'Demo Farmer' },
        'investor@example.com': { password: 'password123', role: 'investor', name: 'Demo Investor' },
        'eakshitha.kudulla@sasi.ac.in': { password: 'password123', role: 'farmer', name: 'Eakshitha Kudulla' }
    };

    const user = demoUsers[email];
    
    if (user && user.password === password) {
        res.json({
            _id: 'demo_' + Date.now(),
            fullName: user.name,
            email: email,
            role: user.role,
            token: 'demo_token_' + Date.now()
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
});

app.post('/api/auth/register', (req, res) => {
    const { firstName, lastName, email, role, password } = req.body;
    
    // Validate input
    if (!firstName || !lastName || !email || !role || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }
    
    if (password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    
    // Create demo user
    const demoUser = {
        _id: 'demo_' + Date.now(),
        fullName: `${firstName} ${lastName}`,
        email: email,
        role: role,
        token: 'demo_token_' + Date.now()
    };
    
    res.json(demoUser);
});

app.get('/api/auth/profile', (req, res) => {
    // Mock profile data
    res.json({
        _id: 'demo_user',
        fullName: 'Demo User',
        email: 'demo@example.com',
        role: 'farmer',
        preferences: {
            theme: 'light',
            language: 'en',
            region: 'us',
            notifications: {
                email: true,
                push: false,
                weather: true
            }
        }
    });
});

app.put('/api/auth/profile', (req, res) => {
    // Mock profile update
    res.json({ message: 'Profile updated successfully' });
});

app.put('/api/auth/change-password', (req, res) => {
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
        return res.status(400).json({ message: 'Current and new password are required' });
    }
    
    if (newPassword.length < 6) {
        return res.status(400).json({ message: 'New password must be at least 6 characters' });
    }
    
    // Mock password change
    res.json({ message: 'Password changed successfully' });
});

// Mock crop data endpoint
app.get('/api/crops', (req, res) => {
    const { name, category, season } = req.query;
    
    // Mock crop database
    const crops = [
        {
            id: 1,
            name: 'Rice',
            category: 'Grains',
            season: 'Monsoon',
            description: 'Staple food crop grown in flooded fields',
            pests: ['Rice stem borer', 'Rice leaf folder', 'Brown plant hopper'],
            diseases: ['Bacterial blight', 'Rice blast', 'Tungro virus'],
            solutions: ['Use neem-based pesticides', 'Crop rotation', 'Resistant varieties']
        },
        {
            id: 2,
            name: 'Wheat',
            category: 'Grains',
            season: 'Winter',
            description: 'Winter crop grown in temperate regions',
            pests: ['Aphids', 'Army worms', 'Cutworms'],
            diseases: ['Rust', 'Smut', 'Powdery mildew'],
            solutions: ['Systemic insecticides', 'Fungicides', 'Proper spacing']
        },
        {
            id: 3,
            name: 'Cotton',
            category: 'Fiber',
            season: 'Summer',
            description: 'Fiber crop for textile industry',
            pests: ['Bollworms', 'Aphids', 'Whiteflies'],
            diseases: ['Bacterial blight', 'Verticillium wilt', 'Fusarium wilt'],
            solutions: ['Bt cotton varieties', 'Integrated pest management', 'Crop rotation']
        },
        {
            id: 4,
            name: 'Sugarcane',
            category: 'Cash Crop',
            season: 'Year-round',
            description: 'Sweet crop for sugar production',
            pests: ['Sugarcane borer', 'Aphids', 'Termites'],
            diseases: ['Red rot', 'Smut', 'Wilt'],
            solutions: ['Biological control', 'Resistant varieties', 'Proper irrigation']
        }
    ];
    
    let filteredCrops = crops;
    
    // Apply filters
    if (name) {
        filteredCrops = filteredCrops.filter(crop => 
            crop.name.toLowerCase().includes(name.toLowerCase())
        );
    }
    
    if (category && category !== 'all') {
        filteredCrops = filteredCrops.filter(crop => crop.category === category);
    }
    
    if (season && season !== 'all') {
        filteredCrops = filteredCrops.filter(crop => crop.season === season);
    }
    
    res.json(filteredCrops);
});

// Mock AI chat endpoint
app.post('/api/chat', (req, res) => {
    const { message } = req.body;
    
    if (!message) {
        return res.status(400).json({ message: 'Message is required' });
    }
    
    // Mock AI responses based on keywords
    let response = "I'm here to help you with agricultural questions!";
    
    if (message.toLowerCase().includes('pest') || message.toLowerCase().includes('insect')) {
        response = "For pest control, I recommend using integrated pest management (IPM) techniques. This includes biological controls, cultural practices, and minimal use of chemical pesticides. Always identify the specific pest first before applying any treatment.";
    } else if (message.toLowerCase().includes('weather') || message.toLowerCase().includes('climate')) {
        response = "Weather plays a crucial role in farming success. Monitor local weather forecasts, use weather-based irrigation scheduling, and protect crops during extreme weather events. Consider using weather monitoring tools for better decision making.";
    } else if (message.toLowerCase().includes('soil') || message.toLowerCase().includes('fertilizer')) {
        response = "Healthy soil is the foundation of successful farming. Regular soil testing helps determine nutrient needs. Use organic fertilizers when possible, practice crop rotation, and maintain proper soil pH levels for optimal crop growth.";
    } else if (message.toLowerCase().includes('crop') || message.toLowerCase().includes('plant')) {
        response = "Choose crops based on your climate, soil type, and market demand. Consider crop rotation to prevent soil depletion and pest buildup. Start with crops suitable for beginners if you're new to farming.";
    } else if (message.toLowerCase().includes('water') || message.toLowerCase().includes('irrigation')) {
        response = "Efficient irrigation is key to water conservation and crop health. Use drip irrigation for water-intensive crops, implement rainwater harvesting, and schedule irrigation based on crop needs and weather conditions.";
    }
    
    // Simulate AI processing delay
    setTimeout(() => {
        res.json({ 
            message: response,
            timestamp: new Date().toISOString()
        });
    }, 1000);
});

// Serve HTML files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'home.html'));
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, 'signup.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'dashboard.html'));
});

app.get('/profile', (req, res) => {
    res.sendFile(path.join(__dirname, 'profile.html'));
});

app.get('/settings', (req, res) => {
    res.sendFile(path.join(__dirname, 'settings.html'));
});

app.get('/ai', (req, res) => {
    res.sendFile(path.join(__dirname, 'AI.html'));
});

app.get('/weather', (req, res) => {
    res.sendFile(path.join(__dirname, 'weather.html'));
});

app.get('/crop-details', (req, res) => {
    res.sendFile(path.join(__dirname, 'crop-details.html'));
});

app.get('/pests', (req, res) => {
    res.sendFile(path.join(__dirname, 'pests.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 GreenSpark server running on http://localhost:${PORT}`);
    console.log(`📱 Open your browser and navigate to: http://localhost:${PORT}`);
    console.log(`🔑 Demo credentials available in login page`);
    console.log(`⚡ Press Ctrl+C to stop the server`);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down server...');
    process.exit(0);
});
