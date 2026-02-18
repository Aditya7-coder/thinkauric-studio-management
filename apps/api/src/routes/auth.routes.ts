import { Router } from "express";
import { login, register, logout } from "../controllers/auth.controller";
import { protect } from "../middleware/auth.middleware";
import { me } from "../controllers/auth.controller";
import { registerWithInvite } from "../controllers/auth.controller";
// import { logout } from "../controllers/auth.controller";


const router = Router();

// router.post("/register", register);
router.post("/register", (_req, res) => {
    res.status(403).json({
        message: "Public registration is disabled. Please use an invite."
    });
});

router.post("/login", login);
router.post("/logout", logout);
router.get("/me", protect, me);
router.post("/register-invite", registerWithInvite);


export default router;
