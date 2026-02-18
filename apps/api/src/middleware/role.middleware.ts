// import { Response, NextFunction } from "express";
// import { AuthRequest } from "./auth.middleware";

// export const requireRole = (roles: string[]) => {
//     return (req: AuthRequest, res: Response, next: NextFunction) => {
//         if (!req.user) {
//             return res.status(401).json({ message: "Not authenticated" });
//         }

//         if (!roles.includes(req.user.role)) {
//             return res.status(403).json({ message: "Admin access required" });
//         }

//         next();
//     };
// };



import { Request, Response, NextFunction } from "express";

export const requireRole = (allowedRoles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const user = (req as any).user;

        if (!user) {
            return res.status(401).json({ message: "Not authenticated" });
        }

        // SUPER_ADMIN can do ANYTHING
        if (user.role === "SUPER_ADMIN") {
            return next();
        }

        // Check if user's role is allowed
        if (!allowedRoles.includes(user.role)) {
            return res.status(403).json({
                message: "Access denied. Required role: " + allowedRoles.join(" or ")
            });
        }

        next();
    };
};


//new code
// Restrict to specific roles
// export const requireRoles = (roles: string[]) => {
//     return (req: AuthRequest, res: Response, next: NextFunction) => {
//         if (!req.user) {
//             return res.status(401).json({
//                 success: false,
//                 message: 'Authentication required',
//             });
//         }

//         if (!roles.includes(req.user.role)) {
//             return res.status(403).json({
//                 success: false,
//                 message: `Access denied. Required roles: ${roles.join(', ')}`,
//             });
//         }

//         next();
//     };
// };

// // Specific role checkers
// export const requireAdmin = requireRoles(['ADMIN']);
// export const requireAdminOrManager = requireRoles(['ADMIN', 'MANAGER']);
// export const requireAdminOnly = requireRoles(['ADMIN']); // For invite/delete
