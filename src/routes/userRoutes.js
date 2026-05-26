const express = require("express");

const passport = require("passport");

const {
  profile,
  protectedRoute
} = require("../controllers/userController");

const router = express.Router();

router.get(
  "/me",
  passport.authenticate("jwt", { session: false }),
  profile
);

router.get(
  "/protected",
  passport.authenticate("jwt", { session: false }),
  protectedRoute
);

module.exports = router;