const Player = require("../models/Player")


const createPlayer = async (req, res) => {
  try {
    const { name, number } = req.body;

    if (!name || !number) {
      return res.status(400).json({
        error: "Name and number are required"
      });
    }

    // 🔍 Check repetition using find()
    const existingPlayer = await Player.find({ number });

    if (existingPlayer.length > 0) {
      return res.status(409).json({
        error: "Repetition error: Player already exists"
      });
    }

    const player = await Player.create({ name, number });

    return res.status(201).json({
      message: "Player created successfully",
    });

  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
};

// 2. read winners
const readPlayers = async (req, res) => {
    try {
        const players = await Player.find().sort({createdAt: -1})

        return res.status(200).json({
            players,
            message: "Players retrieved"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// 2. Export CSV - winner 

module.exports = {createPlayer, readPlayers}

