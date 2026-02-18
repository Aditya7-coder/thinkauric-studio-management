// import { Router } from "express";
// import { protect } from "../middleware/auth.middleware";
// import { requireRole } from "../middleware/role.middleware";

// const router = Router();

// router.get(
//     "/secret",
//     protect,
//     requireRole(["ADMIN"]),
//     (req, res) => {
//         res.json({ message: "Welcome, Admin." });
//     }
// );

// export default router;




import { Router } from "express";
// import { getAllUsers, getAllInvites } from "../controllers/admin.controller";
import { protect } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/role.middleware";
import { getAllUsers, getAllInvites, impersonateUser } from "../controllers/admin.controller"; // ADD impersonateUser
const router = Router();

// everything below requires ADMIN
// router.use(protect, requireRole(["ADMIN", "MANAGER"]));

// router.get("/users", getAllUsers);
// router.get("/invites", getAllInvites);


router.use(protect);

// ✅ GET routes - BOTH Admin AND Manager can view
// router.get("/users", requireRole(["ADMIN", "MANAGER"]), getAllUsers);
// router.get("/invites", requireRole(["ADMIN", "MANAGER"]), getAllInvites);

// // 🔐 POST routes - ADMIN ONLY (sensitive operations)
// router.post("/impersonate/:userId", requireRole(["ADMIN"]), impersonateUser);

// router.get("/users", requireRole(["SUPER_ADMIN"]), getAllUsers); // Only YOU see all users
// router.get("/invites", requireRole(["SUPER_ADMIN", "ADMIN"]), getAllInvites);
// router.post("/impersonate/:userId", requireRole(["SUPER_ADMIN"]), impersonateUser); // Only YOU can impersonate



router.get(
    "/users",
    requireRole(["SUPER_ADMIN", "ADMIN", "MANAGER"]),
    getAllUsers
);

router.get(
    "/invites",
    requireRole(["SUPER_ADMIN", "ADMIN", "MANAGER"]),
    getAllInvites
);

// Sensitive route stays strict
router.post(
    "/impersonate/:userId",
    requireRole(["SUPER_ADMIN"]),
    impersonateUser
);




export default router;
