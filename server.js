const express = require("express");
const app = express();

app.use(express.json());

// Dummy pizza data
const pizzas = [
  { id: 1, name: "Margherita", price: 199 },
  { id: 2, name: "Veggie", price: 249 },
  { id: 3, name: "Cheese Burst", price: 299 }
];

// Store orders
let orders = [];

// Home route
app.get("/", (req, res) => {
  res.send("🍕 Pizza Delivery App Running");
});

// Get all pizzas
app.get("/pizzas", (req, res) => {
  res.json(pizzas);
});

// Place an order
app.post("/order", (req, res) => {
  const { pizzaId, customerName } = req.body;

  const pizza = pizzas.find(p => p.id === pizzaId);
  if (!pizza) {
    return res.status(404).json({ message: "Pizza not found" });
  }

  const order = {
    orderId: orders.length + 1,
    customerName,
    pizza: pizza.name,
    price: pizza.price,
    status: "Order Received"
  };

  orders.push(order);
  res.json({ message: "Order placed successfully", order });
});

// View all orders (Admin)
app.get("/orders", (req, res) => {
  res.json(orders);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
