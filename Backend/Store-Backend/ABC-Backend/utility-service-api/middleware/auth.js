// ✅ Check user is authenticated (token was valid at gateway)
const authenticate = (req, res, next) => {
    const userId   = req.headers['x-user-id'];
    const username = req.headers['x-user-name'];
    const role     = req.headers['x-user-role'];

    // ✅ If no headers — request didn't come through gateway
    if (!userId || !username) {
        return res.status(401).json({
            status: 401,
            error: 'Unauthorized',
            message: 'Missing authentication headers'
        });
    }

    // ✅ Attach user info to request object
    req.user = {
        userId,
        username,
        role: role || 'ROLE_USER'
    };

    next();
};

// ✅ Check user has admin role
const isAdmin = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    if (req.user.role !== 'ROLE_ADMIN') {
        return res.status(403).json({
            status: 403,
            error: 'Forbidden',
            message: 'Admin access required'
        });
    }

    next();
};

// ✅ Check user owns the resource
const isOwner = (userIdParam) => (req, res, next) => {
    const resourceUserId = req.params[userIdParam];

    if (req.user.role === 'ROLE_ADMIN') {
        return next(); // ✅ admin can access anything
    }

    if (req.user.userId !== resourceUserId) {
        return res.status(403).json({
            status: 403,
            error: 'Forbidden',
            message: 'You can only access your own resources'
        });
    }

    next();
};

module.exports = { authenticate, isAdmin, isOwner };