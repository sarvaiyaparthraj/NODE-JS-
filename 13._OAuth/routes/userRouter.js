import express from "express";
import passport from "passport";

const router = express.Router();

// Login Page
router.get("/login", (req, res) => {
  res.render("login");
});

router.get(
  "/google/login",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  }),
);


router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/auth/login",
  }),
  (req, res) => {
    res.redirect("/dashboard");
  },
);

export default router;