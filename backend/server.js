// Enhanced Node.js + Express.js Server for Portfolio
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enhanced Security Middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
            imgSrc: ["'self'", "data:", "https:"],
            scriptSrc: ["'self'"],
        },
    },
}));

// Enhanced CORS Configuration
app.use(cors({
    origin: process.env.NODE_ENV === 'production' 
        ? ['https://reetdas.dev', 'https://www.reetdas.dev'] 
        : ['http://localhost:3000'],
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));

// Rate Limiting
const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Limit each IP to 5 contact requests per windowMs
    message: {
        error: 'Too many contact attempts, please try again later.',
        retryAfter: '15 minutes'
    },
    standardHeaders: true,
    legacyHeaders: false,
});

const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100, // General API limit
    message: { error: 'Too many requests, please try again later.' }
});

app.use(generalLimiter);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Enhanced Nodemailer Configuration
const createTransporter = () => {
    return nodemailer.createTransporter({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS // Use App Password for Gmail
        },
        tls: {
            rejectUnauthorized: false
        }
    });
};

// Input Validation Middleware
const validateContactForm = [
    body('name')
        .trim()
        .isLength({ min: 2, max: 100 })
        .escape()
        .withMessage('Name must be between 2 and 100 characters'),

    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Please provide a valid email address'),

    body('subject')
        .optional()
        .trim()
        .isLength({ max: 200 })
        .escape()
        .withMessage('Subject must be less than 200 characters'),

    body('message')
        .trim()
        .isLength({ min: 10, max: 2000 })
        .escape()
        .withMessage('Message must be between 10 and 2000 characters')
];

// API Routes

// Health Check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development',
        version: '1.0.0'
    });
});

// Enhanced Contact Form Endpoint
app.post('/api/contact', contactLimiter, validateContactForm, async (req, res) => {
    try {
        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array()
            });
        }

        const { name, email, subject, message } = req.body;

        // Create transporter
        const transporter = createTransporter();

        // Verify transporter configuration
        await transporter.verify();

        // Email content with enhanced formatting
        const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f8fafc; border-radius: 10px;">
            <div style="background: linear-gradient(135deg, #8B5CF6, #3B82F6); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
                <h1 style="color: white; margin: 0; font-size: 24px;">🚀 New Portfolio Contact</h1>
            </div>
            <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                <div style="margin-bottom: 20px; padding: 15px; background: #f1f5f9; border-radius: 8px; border-left: 4px solid #8B5CF6;">
                    <h3 style="color: #374151; margin: 0 0 10px 0;">Contact Details:</h3>
                    <p style="margin: 5px 0; color: #6b7280;"><strong>Name:</strong> ${name}</p>
                    <p style="margin: 5px 0; color: #6b7280;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #8B5CF6;">${email}</a></p>
                    <p style="margin: 5px 0; color: #6b7280;"><strong>Subject:</strong> ${subject || 'Portfolio Contact'}</p>
                </div>
                <div style="margin-bottom: 20px;">
                    <h3 style="color: #374151; margin: 0 0 15px 0;">Message:</h3>
                    <div style="background: #f8fafc; padding: 20px; border-radius: 8px; border: 1px solid #e5e7eb;">
                        <p style="color: #374151; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
                    </div>
                </div>
                <div style="text-align: center; padding: 20px; background: #f8fafc; border-radius: 8px;">
                    <p style="color: #6b7280; margin: 0; font-size: 14px;">
                        📧 Sent from your Portfolio Contact Form<br>
                        🕐 ${new Date().toLocaleString('en-US', { 
                            timeZone: 'Asia/Kolkata',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                        })} IST
                    </p>
                </div>
            </div>
        </div>
        `;

        // Email options
        const mailOptions = {
            from: {
                name: 'Portfolio Contact Form',
                address: process.env.EMAIL_USER
            },
            to: process.env.EMAIL_TO || 'reetdas27@gmail.com',
            replyTo: email,
            subject: `Portfolio Contact: ${subject || 'New Message'} - ${name}`,
            html: emailHtml,
            text: `
Portfolio Contact Form Submission

Name: ${name}
Email: ${email}
Subject: ${subject || 'Portfolio Contact'}

Message:
${message}

Sent at: ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })} IST
            `
        };

        // Send email
        const info = await transporter.sendMail(mailOptions);

        console.log('📧 Email sent successfully:', {
            messageId: info.messageId,
            from: email,
            name: name,
            timestamp: new Date().toISOString()
        });

        // Success response
        res.status(200).json({
            success: true,
            message: 'Message sent successfully! 🚀',
            messageId: info.messageId,
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('❌ Email sending failed:', error);

        // Detailed error response
        let errorMessage = 'Failed to send message. Please try again later.';
        let statusCode = 500;

        if (error.code === 'EAUTH') {
            errorMessage = 'Email authentication failed. Please check email configuration.';
        } else if (error.code === 'ECONNECTION') {
            errorMessage = 'Unable to connect to email service. Please try again later.';
        } else if (error.code === 'EMESSAGE') {
            errorMessage = 'Invalid message format. Please check your input.';
            statusCode = 400;
        }

        res.status(statusCode).json({
            success: false,
            message: errorMessage,
            error: process.env.NODE_ENV === 'development' ? error.message : undefined,
            timestamp: new Date().toISOString()
        });
    }
});

// Resume Download Endpoint
app.get('/api/resume', (req, res) => {
    const resumePath = path.join(__dirname, 'public', 'resume.pdf');

    // Check if resume exists
    if (fs.existsSync(resumePath)) {
        res.download(resumePath, 'Reet_Das_Resume.pdf', (err) => {
            if (err) {
                console.error('Resume download error:', err);
                res.status(500).json({
                    success: false,
                    message: 'Failed to download resume'
                });
            }
        });
    } else {
        res.status(404).json({
            success: false,
            message: 'Resume not found'
        });
    }
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
    // Serve static files from React build
    app.use(express.static(path.join(__dirname, '../frontend/build')));

    // Serve resume from public folder
    app.use('/resume.pdf', express.static(path.join(__dirname, 'public/resume.pdf')));

    // Handle React routing - send all requests to React app
    app.get('*', (req, res) => {
        res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
    });
}

// Enhanced Error Handling Middleware
app.use((err, req, res, next) => {
    console.error('🔥 Server Error:', err.stack);

    res.status(err.status || 500).json({
        success: false,
        message: process.env.NODE_ENV === 'production' 
            ? 'Something went wrong!' 
            : err.message,
        timestamp: new Date().toISOString()
    });
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API endpoint not found',
        availableEndpoints: [
            'GET /api/health',
            'POST /api/contact',
            'GET /api/resume'
        ]
    });
});

// Graceful Shutdown
process.on('SIGTERM', () => {
    console.log('📊 SIGTERM received, shutting down gracefully');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('📊 SIGINT received, shutting down gracefully');
    process.exit(0);
});

// Start Server
app.listen(PORT, () => {
    console.log('🚀 Server Status:');
    console.log(`   📡 Port: ${PORT}`);
    console.log(`   🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`   📧 Email configured: ${process.env.EMAIL_USER ? '✅' : '❌'}`);
    console.log(`   🕐 Started at: ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })} IST`);
    console.log('   💼 Portfolio API Ready!');
});

module.exports = app;
