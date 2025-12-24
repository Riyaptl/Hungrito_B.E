const express = require("express");
const router = express.Router();

const { createPlayer, readPlayers } = require("../controllers/player");

router.post("/", createPlayer);
router.get("/", readPlayers);

module.exports = router;