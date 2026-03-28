const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const Eureka = require('eureka-js-client').Eureka;

const app = express();
const port = process.env.SERVER_PORT || 8084;

app.use(cors());
app.use(express.json());

// Routes
const productRoute = require('./routes/ProductRoute');
const productCategoryRoute = require('./routes/ProductcategoryRoute');
const discountRoute = require('./routes/DiscountRoute');
const specRoute = require('./routes/SpecRoute');

// Health & Info endpoints
app.get('/', (req, res) => {
    res.json({
        message: 'Product Service is running',
        port: port,
        endpoints: [
            'GET  /health',
            'GET  /info',
            'GET  /api/v1/test',
            'GET  /api/v1/products',
            'GET  /api/v1/categories',
            'GET  /api/v1/discounts'
        ]
    });
});

app.get('/health', (req, res) => {
    res.json({
        status: 'UP',
        service: 'product-service-api',
        timestamp: new Date().toISOString()
    });
});

app.get('/info', (req, res) => {
    res.json({
        app: {
            name: 'product-service-api',
            description: 'Product Service - Products, Categories & Discounts',
            port: port,
            version: '1.0.0'
        },
        database: {
            status: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
            name: 'product_db'
        }
    });
});

app.get('/api/v1/test', (req, res) => {
    res.send(`<h2>Hello User (Product Service)</h2>`);
});

app.use('/api/v1/products', productRoute);
app.use('/api/v1/categories', productCategoryRoute);
app.use('/api/v1/discounts', discountRoute);
app.use('/api/v1/specs', specRoute);

// Eureka Client
const eurekaClient = new Eureka({
    instance: {
        app: 'product-service-api',                       // ✅ fix: lowercase, consistent naming
        hostName: 'localhost',
        instanceId: `product-service-api:${port}`,        // ✅ fix: unique instance ID
        ipAddr: '127.0.0.1',
        statusPageUrl: `http://localhost:${port}/info`,   // ✅ fix: use port variable
        healthCheckUrl: `http://localhost:${port}/health`,// ✅ add health check URL
        homePageUrl: `http://localhost:${port}/`,         // ✅ add home page URL
        port: {
            '$': port,
            '@enabled': true,
        },
        vipAddress: 'product-service-api',                // ✅ fix: match service name
        dataCenterInfo: {
            '@class': 'com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo',
            name: 'MyOwn',
        },
    },
    eureka: {
        host: '127.0.0.1',
        port: 8761,
        servicePath: '/eureka/apps/',
        maxRetries: 10,                                   // ✅ retry if Eureka not ready
        requestRetryDelay: 2000,                          // ✅ 2s between retries
    },
});

// Start Server
const startServer = async () => {
    try {
        // ✅ Connect DB first
        await mongoose.connect(
            process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/product_db'
        );
        console.log('✅ MongoDB connected');

        // ✅ Start server after DB ready
        app.listen(port, () => {
            console.log(`✅ Product Service running on port ${port}`);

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
        process.exit(1);
    }
};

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