const express = require("express");
const router = express.Router();

const notesController = require("../controllers/notes.controller");
const {verifyToken} = require("../middleware/jwt.middleware");

router.post("/create" , verifyToken , notesController.createNotes);

router.get("/" , verifyToken , notesController.getUserNotes);

router.get("/note/:id" , verifyToken , notesController.getDetailsForEdit);

router.get("/search" , verifyToken , notesController.searchNotes);

router.put("/:id" , verifyToken , notesController.editNotes);

router.delete("/:id" , verifyToken , notesController.deleteNotes);

module.exports = router;