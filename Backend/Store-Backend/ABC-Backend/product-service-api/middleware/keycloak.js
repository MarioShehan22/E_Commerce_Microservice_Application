const jwt = require('jsonwebtoken');
const jwksClient = require('jwks-rsa');

// ✅ Connect to your Keycloak to get public keys
const client = jwksClient({
    jwksUri: 'http://localhost:8180/realms/E-Com_Realm/protocol/openid-connect/certs',
    cache: true,
    cacheMaxEntries: 5,
    cacheMaxAge: 600000 // 10 minutes
});

// ✅ Get signing key from Keycloak
const getSigningKey = (header, callback) => {
    client.getSigningKey(header.kid, (err, key) => {
        if (err) return callback(err);
        const signingKey = key.publicKey || key.rsaPublicKey;
        callback(null, signingKey);
    });
};

// ✅ Validate token middleware
const validateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            status: 401,
            error: 'Unauthorized',
            message: 'Missing or invalid Authorization header'
        });
    }

    const token = authHeader.substring(7);

    jwt.verify(token, getSigningKey, {
        algorithms: ['RS256'],
        issuer: 'http://localhost:8180/realms/E-Com_Realm'
    }, (err, decoded) => {
        if (err) {
            return res.status(401).json({
                status: 401,
                error: 'Unauthorized',
                message: 'Invalid or expired token'
            });
        }

        // ✅ Attach decoded token info to request
        req.user = {
            userId:   decoded.user_id,           // your custom attribute
            username: decoded.preferred_username,
            email:    decoded.email,
            role:     extractRole(decoded)
        };

        next();
    });
};

// ✅ Extract role from realm_access
const extractRole = (decoded) => {
    const roles = decoded?.realm_access?.roles || [];
    if (roles.includes('admin')) return 'ROLE_ADMIN';
    if (roles.includes('user'))  return 'ROLE_USER';
    return 'ROLE_USER';
};

// ✅ Admin check middleware
const isAdmin = (req, res, next) => {
    if (req.user?.role !== 'ROLE_ADMIN') {
        return res.status(403).json({
            status: 403,
            error: 'Forbidden',
            message: 'Admin access required'
        });
    }
    next();
};

module.exports = { validateToken, isAdmin };