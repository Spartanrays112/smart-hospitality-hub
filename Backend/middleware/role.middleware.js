const checkRole = (...roles) => {
    return (req, res, next) => {
        const userRole = req.user.role;

        // Grant access if user role matches OR user is an admin
        if (!roles.includes(userRole) && userRole !== 'admin') {
            return res.status(403).json({ message: "You are not authorized" });
        }

        next();
    };
};

export default checkRole;
