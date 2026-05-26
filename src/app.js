// Middleware de seguridad
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const passport = require("./config/passport");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(helmet());

app.use(cors());

app.use(express.json());

app.use(passport.initialize());

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api", userRoutes);

module.exports = app;