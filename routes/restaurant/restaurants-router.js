const express = require("express");
const { createRestaurant } = require("./restaurants-controller");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const restaurant = await createRestaurant(req.body);
    res.json({
      message: "success",
      payload: restaurant,
    });
  } catch (error) {
    res.status(500).json({
      message: "failure",
      payload: error.message,
    });
  }
});

module.exports = router;
