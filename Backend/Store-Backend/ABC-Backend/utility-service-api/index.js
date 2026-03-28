const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const Eureka = require('eureka-js-client').Eureka;
require('dotenv').config();
const bodyParser = require('body-parser');

const app = express();
const port = process.env.SERVER_PORT || 8083;

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// ✅ Routes declared before app.listen
const cartRoute = require('./routes/cartRoute');
const reviewRoute = require('./routes/ReviewRoute');

app.get('/api/v1/test', (req, res) => {
    res.send(`<h2>Hello User (Utility Service)</h2>`);
});

app.use('/api/v1/cart', cartRoute);
app.use('/api/v1/reviews', reviewRoute);

// Eureka Client Config
const eurekaClient = new Eureka({
    instance: {
        app: 'utility-service-api',          // ✅ must match spring.application.name
        hostName: 'localhost',
        instanceId: `utility-service-api:${port}`, // ✅ unique instance ID
        ipAddr: '127.0.0.1',
        statusPageUrl: `http://localhost:${port}/info`,       // ✅ add status page
        healthCheckUrl: `http://localhost:${port}/health`,    // ✅ add health check
        homePageUrl: `http://localhost:${port}/`,             // ✅ add home page
        port: {
            '$': port,
            '@enabled': true,
        },
        vipAddress: 'utility-service-api',   // ✅ fix: match service name
        dataCenterInfo: {
            '@class': 'com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo',
            name: 'MyOwn',
        },
    },
    eureka: {
        host: '127.0.0.1',
        port: 8761,
        servicePath: '/eureka/apps/',
        maxRetries: 10,                      // ✅ retry if Eureka not ready
        requestRetryDelay: 2000,             // ✅ wait 2s between retries
    },
});

// Start Server only after DB connects
const startServer = async () => {
    try {
        // ✅ Connect to MongoDB first
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/utility_db');
        console.log('✅ MongoDB connected');

        // ✅ Start Express server
        app.listen(port, () => {
            console.log(`✅ Utility Service running on port ${port}`);

            // ✅ Register with Eureka after server is up
            eurekaClient.start((error) => {
                if (error) {
                    console.error('❌ Eureka registration failed:', error);
                } else {
                    console.log('✅ Registered with Eureka successfully');
                }
            });
        });

    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1); // ✅ Exit if DB connection fails
    }
};

// Health & Info
app.get('/', (req, res) => {
    res.json({
        message: 'Utility Service is running',
        port: port,
        endpoints: [
            'GET  /health',
            'GET  /info',
            'GET  /api/v1/test',
            'GET  /api/v1/cart',
            'GET  /api/v1/reviews'
        ]
    });
});

app.get('/health', (req, res) => {
    res.json({
        status: 'UP',
        service: 'utility-service-api',
        timestamp: new Date().toISOString()
    });
});

app.get('/info', (req, res) => {
    res.json({
        app: {
            name: 'utility-service-api',
            description: 'Utility Service - Cart & Reviews',
            port: port,
            version: '1.0.0'
        },
        database: {
            status: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
            name: 'utility_db'
        }
    });
});

startServer();
// Graceful Shutdown
process.on('SIGINT', () => {
    console.log('Shutting down...');
    eurekaClient.stop(() => {
        console.log('✅ Deregistered from Eureka');
        mongoose.connection.close(() => {
            console.log('✅ MongoDB connection closed');
            process.exit(0);
        });
    });
});