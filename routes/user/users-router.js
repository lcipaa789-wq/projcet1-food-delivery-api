const express = require("express");
const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("./users-controller");
const router = express.Router();
//post
router.post("/", async (req, res) => {
  try {
    const user = await createUser(req.body);
    res.json({
      message: "success",
      payload: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "failure",
      payload: error.message,
    });
  }
});
//get all users
router.get("/", async (req, res) => {
  try {
    const allUsers = await getAllUsers();
    res.json({
      message: "success",
      payload: allUsers,
    });
  } catch (error) {
    res.status(500).json({
      message: "failure",
      payload: error.message,
    });
  }
});
//get by user ID
router.get("/id", async (req, res) => {
  try {
    const user = await getUserById(req.params.id);
    res.json({
      message: "success",
      payload: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "failure",
      payload: error.message,
    });
  }
});
//update user - put
router.put("/id", async (req, res) => {
  try {
    const updatedUser = await updateUser(req.body);
    res.json({
      message: "success",
      payload: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "failure",
      payload: error.message,
    });
  }
});
//delete user
router.delete("/id", async (req, res) => {
  try {
    const deletedUser = await deleteUser(req.params.id);
    res.json({
      message: "success",
      payload: `${deletedUser.name} has been removed from database`,
    });
  } catch (error) {
    res.status(500).json({
      message: "failure",
      payload: error.message,
    });
  }
});
module.exports = router;
