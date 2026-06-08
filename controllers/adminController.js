const Restaurant = require("../models/Restaurant");
const Food = require("../models/Food");
const Order = require("../models/Order");
const User = require("../models/User");

const getAdminStats = async (req, res) => {
  try {
    const totalRestaurants = await Restaurant.countDocuments();
    const totalFoods = await Food.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments();

    const orders = await Order.find();

    const totalRevenue = orders.reduce(
      (sum, order) => sum + order.totalPrice,
      0
    );

    res.status(200).json({
      totalRestaurants,
      totalFoods,
      totalOrders,
      totalUsers,
      totalRevenue,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch admin stats",
      error: error.message,
    });
  }
};

const addRestaurant = async (req, res) => {
  try {
    const {
      name,
      description,
      image,
      location,
      rating,
      deliveryTime,
      cuisine,
    } = req.body;

    if (!name || !description || !image || !location || !cuisine) {
      return res.status(400).json({
        message: "Please fill all required restaurant fields",
      });
    }

    const restaurant = await Restaurant.create({
      name,
      description,
      image,
      location,
      rating,
      deliveryTime,
      cuisine,
    });

    res.status(201).json({
      message: "Restaurant added successfully",
      restaurant,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add restaurant",
      error: error.message,
    });
  }
};

const addFood = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      image,
      category,
      rating,
      isVeg,
      restaurant,
    } = req.body;

    if (!name || !description || !price || !image || !category || !restaurant) {
      return res.status(400).json({
        message: "Please fill all required food fields",
      });
    }

    const food = await Food.create({
      name,
      description,
      price,
      image,
      category,
      rating,
      isVeg,
      restaurant,
    });

    res.status(201).json({
      message: "Food item added successfully",
      food,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add food item",
      error: error.message,
    });
  }
};

const deleteFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        message: "Food item not found",
      });
    }

    await food.deleteOne();

    res.status(200).json({
      message: "Food item deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete food item",
      error: error.message,
    });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch all orders",
      error: error.message,
    });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    order.status = status || order.status;

    const updatedOrder = await order.save();

    res.status(200).json({
      message: "Order status updated successfully",
      order: updatedOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update order status",
      error: error.message,
    });
  }
};

module.exports = {
  getAdminStats,
  addRestaurant,
  addFood,
  deleteFood,
  getAllOrders,
  updateOrderStatus,
};