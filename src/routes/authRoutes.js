const express = require("express");

const { body } = require("express-validator");

const {
  register,
  login
} = require("../controllers/authController");

const validateFields = require("../middlewares/validateFields");

const router = express.Router();

router.post(
  "/register",
  [
    body("nombre").notEmpty(),

    body("email").isEmail(),

    body("password")
      .isLength({ min: 6 }),

    validateFields
  ],
  register
);

router.post(
  "/login",
  [
    body("email").isEmail(),

    body("password").notEmpty(),

    validateFields
  ],
  login
);

module.exports = router;