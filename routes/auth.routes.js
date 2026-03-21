const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");

router.post("/cregister", authController.register);

router.post("/log" , authController.login);

module.exports = router;