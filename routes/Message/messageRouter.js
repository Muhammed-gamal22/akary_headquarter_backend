const express = require("express");
const { getMessages, addMessage } = require("../../controller/Message/messageController");
const { protect } = require("../../controller/Headquarter/headquarterController");
const router = express.Router();
router.route("/").get(protect, getMessages).post(addMessage);
module.exports = router;