var express = require("express");
var router = express.Router();

const { userController } = require("../controllers");
const { validateFields } = require("../middlewares");

router.get("/me", userController.getInfos);

router.patch(
  "/",
  validateFields([
    { name: "firstname", type: "string" },
    { name: "lastname", type: "string" },
  ]),
  userController.updateInfos
);

module.exports = router;
