const getDashboard = async (req, res) => {
  res.status(200).json({
    message: "Welcome to the protected dashboard",
    user: req.user,
  });
};

const getProfile = async (req, res) => {
  res.status(200).json(req.user);
};

module.exports = { getDashboard, getProfile };