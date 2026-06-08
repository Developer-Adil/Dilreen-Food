const Food = require("../models/Food");

const getFoods = async (req, res) => {
  try {
    const { search, category } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    if (category && category !== "All") {
      query.category = category;
    }

    const foods = await Food.find(query)
      .populate("restaurant", "name location rating deliveryTime cuisine")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: foods.length,
      foods,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch foods",
      error: error.message,
    });
  }
};

const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).populate(
      "restaurant",
      "name location rating deliveryTime cuisine image"
    );

    if (!food) {
      return res.status(404).json({
        message: "Food item not found",
      });
    }

    res.status(200).json({
      success: true,
      food,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch food item",
      error: error.message,
    });
  }
};

module.exports = {
  getFoods,
  getFoodById,
};