const profile = async (req, res) => {

  res.status(200).json(req.user);
};

const protectedRoute = async (req, res) => {

  res.status(200).json({
    message: "Ruta protegida",
    user: req.user
  });
};

module.exports = {
  profile,
  protectedRoute
};