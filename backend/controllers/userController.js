const { User } = require("../models");

exports.updateInfos = async (req, res) => {
  try {
    const { userId } = req.user;
    const { firstname, lastname } = req.body;

    const result = await User.findOneAndUpdate(
      { _id: userId },
      { firstname, lastname },
      { new: true }
    );

    if (!result) {
      return res.status(404).json({ success: false, error: "user not found" });
    }

    const { email } = result;
    res.json({ success: true, data: { firstname, lastname, email } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.getInfos = async (req, res) => {
  try {
    const { userId } = req.user;

    // check if user exists
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, error: "user not found" });
    }

    // return user infos
    const { firstname, lastname, email } = user;

    res.json({ success: true, data: { firstname, lastname, email } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};
