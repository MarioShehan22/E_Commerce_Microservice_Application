const authenticate = (req, res, next) => {
    const userId   = req.headers['x-user-id'];
    const username = req.headers['x-user-name'];
    const role     = req.headers['x-user-role'];

    console.log('Auth headers:', { userId, username, role }); // ✅ debug log

    if (!userId || !username) {
        return res.status(401).json({
            status: 401,
            error: 'Unauthorized',
            message: 'Missing authentication headers — use gateway port 9090'
        });
    }

    req.user = { userId, username, role: role || 'ROLE_USER' };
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