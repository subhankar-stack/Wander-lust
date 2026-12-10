const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl, isLoggedIn } = require("../middleware.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });
const userController = require("../controllers/users.js");

// GET: Render User Profile Page
router.get(
  "/profile",
  isLoggedIn,
  wrapAsync(userController.renderProfile)
);

// POST: Upload / Update User Profile Picture
router.post(
  "/profile/avatar",
  isLoggedIn,
  upload.single("avatar"),
  wrapAsync(userController.updateProfilePicture)
);

// POST: Remove User Profile Picture
router.post(
  "/profile/avatar/remove",
  isLoggedIn,
  wrapAsync(userController.removeProfilePicture)
);

router
  .route("/signup")
  .get(userController.renderSignUpForm)
  .post(wrapAsync(userController.signup));

router
  .route("/login")
  .get(userController.renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    wrapAsync(userController.login),
  );

router.get("/logout", userController.logout);

module.exports = router;
