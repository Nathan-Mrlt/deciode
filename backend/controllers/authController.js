const bcrypt = require("bcrypt");
const uid2 = require("uid2");

const { User } = require("../models");

exports.register = async (req, res) => {
  try {
    const { firstname, lastname, email, password } = req.body;

    // check if email is already used
    const result = await User.findOne({ email });

    if (result) {
      return res
        .status(401)
        .json({ success: false, error: "email already used" });
    }

    // crypt password and save user
    const passwordHash = await bcrypt.hash(password, 10);
    const token = uid2(32);

    const newUser = new User({
      firstname,
      lastname,
      email,
      passwordHash,
      token,
    });
    await newUser.save();

    // return token
    res.status(201).json({ success: true, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // check if user exists
    const user = await User.findOne({ email });

    if (!user) {
      console.error(`user not found with email: ${email}`);
      return res.status(401).json({ success: false, error: "user not found" });
    }

    // check password
    const isCorrectPassword = await bcrypt.compare(password, user.passwordHash);

    if (!isCorrectPassword) {
      return res
        .status(401)
        .json({ success: false, error: "invalid password" });
    }

    // return token
    const { firstname, lastname, token } = user;
    res.json({ success: true, data: { token, firstname, lastname, email } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};
