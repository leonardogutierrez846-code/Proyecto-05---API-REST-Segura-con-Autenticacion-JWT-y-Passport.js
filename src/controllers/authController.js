// Generacion de token JWT
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

const register = async (req, res) => {

  try {

    const { nombre, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "El correo ya existe"
      });
    }

    const salt = bcrypt.genSaltSync(10);

    const passwordHash = bcrypt.hashSync(password, salt);

    const user = await User.create({
      nombre,
      email,
      passwordHash
    });

    res.status(201).json({
      id: user._id,
      nombre: user.nombre,
      email: user.email,
      rol: user.rol
    });

  } catch (error) {

    res.status(500).json({
      message: "Error del servidor"
    });
  }
};

const login = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Credenciales inválidas"
      });
    }

    const validPassword = bcrypt.compareSync(
      password,
      user.passwordHash
    );

    if (!validPassword) {
      return res.status(401).json({
        message: "Credenciales inválidas"
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        rol: user.rol
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES
      }
    );

    res.status(200).json({
      token
    });

  } catch (error) {

    res.status(500).json({
      message: "Error del servidor"
    });
  }
};

module.exports = {
  register,
  login
};