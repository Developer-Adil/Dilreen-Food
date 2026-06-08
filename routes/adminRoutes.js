const express = require("express");

const {
  getAdminStats,
  addRestaurant,
  addFood,
  deleteFood,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/adminController");

const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/stats", protect, admin, getAdminStats);

router.post("/restaurants", protect, admin, addRestaurant);

router.post("/foods", protect, admin, addFood);
router.delete("/foods/:id", protect, admin, deleteFood);

router.get("/orders", protect, admin, getAllOrders);
router.put("/orders/:id/status", protect, admin, updateOrderStatus);

module.exports = router;