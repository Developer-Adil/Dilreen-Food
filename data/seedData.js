const restaurants = [
  {
    name: "Royal Biryani House",
    description: "Authentic dum biryani, kebabs and Mughlai dishes with rich flavors.",
    image:
      "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=1200&auto=format&fit=crop",
    location: "Hazratganj, Lucknow",
    rating: 4.6,
    deliveryTime: "25-35 min",
    cuisine: "Mughlai, Biryani",
  },
  {
    name: "Pizza Palace",
    description: "Freshly baked pizzas with loaded cheese and crispy crust.",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop",
    location: "Gomti Nagar, Lucknow",
    rating: 4.4,
    deliveryTime: "30-40 min",
    cuisine: "Pizza, Italian",
  },
  {
    name: "Burger Junction",
    description: "Juicy burgers, fries, wraps and quick bites for every craving.",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
    location: "Alambagh, Lucknow",
    rating: 4.3,
    deliveryTime: "20-30 min",
    cuisine: "Burger, Fast Food",
  },
  {
    name: "Tandoori Flames",
    description: "North Indian tandoori dishes, paneer tikka, naan and curries.",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1200&auto=format&fit=crop",
    location: "Indira Nagar, Lucknow",
    rating: 4.5,
    deliveryTime: "30-45 min",
    cuisine: "North Indian",
  },
];

const foods = [
  {
    name: "Chicken Dum Biryani",
    description: "Slow-cooked aromatic biryani with tender chicken pieces and royal spices.",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d96c?q=80&w=1200&auto=format&fit=crop",
    category: "Biryani",
    rating: 4.7,
    isVeg: false,
  },
  {
    name: "Veg Paneer Biryani",
    description: "Fragrant rice cooked with paneer, vegetables and flavorful spices.",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1630409351217-bc4fa6422075?q=80&w=1200&auto=format&fit=crop",
    category: "Biryani",
    rating: 4.4,
    isVeg: true,
  },
  {
    name: "Margherita Pizza",
    description: "Classic cheese pizza with fresh tomato sauce and mozzarella.",
    price: 179,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1200&auto=format&fit=crop",
    category: "Pizza",
    rating: 4.5,
    isVeg: true,
  },
  {
    name: "Loaded Cheese Pizza",
    description: "Extra cheesy pizza loaded with veggies, herbs and delicious toppings.",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=1200&auto=format&fit=crop",
    category: "Pizza",
    rating: 4.6,
    isVeg: true,
  },
  {
    name: "Classic Chicken Burger",
    description: "Crispy chicken patty with lettuce, cheese and special sauce.",
    price: 159,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
    category: "Burger",
    rating: 4.3,
    isVeg: false,
  },
  {
    name: "Paneer Tikka",
    description: "Smoky paneer cubes marinated with spicy tandoori masala.",
    price: 219,
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=1200&auto=format&fit=crop",
    category: "North Indian",
    rating: 4.5,
    isVeg: true,
  },
  {
    name: "Butter Chicken",
    description: "Creamy rich butter chicken served with Indian spices and smooth gravy.",
    price: 329,
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1200&auto=format&fit=crop",
    category: "North Indian",
    rating: 4.8,
    isVeg: false,
  },
  {
    name: "Masala Dosa",
    description: "Crispy dosa filled with spicy potato masala and served with chutney.",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=1200&auto=format&fit=crop",
    category: "South Indian",
    rating: 4.2,
    isVeg: true,
  },
];

module.exports = {
  restaurants,
  foods,
};