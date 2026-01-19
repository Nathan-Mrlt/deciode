const { User } = require("../models");

const checkAuth = async (req, res, next) => {
  try {
    //bypass middleware for login and register routes
    if (req.path === "/auth/register" || req.path === "/auth/login") {
      return next();
    }

    // check headers
    const { authorization } = req.headers;

    if (!authorization) {
      return res
        .status(401)
        .json({ success: false, error: "authorization token is missing" });
    }

    // check token
    const user = await User.findOne({ token: authorization });

    if (!user) {
      console.error("invalid token =>", authorization);
      return res.status(401).json({ success: false, error: "invalid token" });
    }

    req.user = { userId: user._id };
    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

module.exports = checkAuth;
