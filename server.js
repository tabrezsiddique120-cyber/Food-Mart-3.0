import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const restaurants = [
  { id: 1, name: "Bhopal Pizza House", area: "MP Nagar", cuisine: "Pizza", rating: 4.4, delivery: "25–35 min", price: 249, image: "https://images.unsplash.com/photo-151 pizza" },
  { id: 2, name: "Lakeview Biryani", area: "New Market", cuisine: "Biryani", rating: 4.6, delivery: "30–40 min", price: 199, image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800" },
  { id: 3, name: "Burger Junction", area: "Arera Colony", cuisine: "Burgers", rating: 4.2, delivery: "20–30 min", price: 149, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800" },
  { id: 4, name: "Wok Express", area: "Kolar Road", cuisine: "Chinese", rating: 4.3, delivery: "30–40 min", price: 179, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800" }
];

const products = [
  { id: 101, name: "Wireless Headphones", category: "Electronics", price: 1499, oldPrice: 2299, emoji: "🎧" },
  { id: 102, name: "Smart Watch", category: "Electronics", price: 2199, oldPrice: 3299, emoji: "⌚" },
  { id: 103, name: "Everyday Backpack", category: "Fashion", price: 899, oldPrice: 1299, emoji: "🎒" },
  { id: 104, name: "Running Shoes", category: "Fashion", price: 1799, oldPrice: 2499, emoji: "👟" },
  { id: 105, name: "Desk Lamp", category: "Home", price: 699, oldPrice: 999, emoji: "💡" },
  { id: 106, name: "Coffee Mug Set", category: "Home", price: 399, oldPrice: 599, emoji: "☕" }
];

app.get("/api/health", (_req, res) => res.json({ status: "ok", app: "FoodMart API" }));
app.get("/api/restaurants", (_req, res) => res.json(restaurants));
app.get("/api/products", (_req, res) => res.json(products));
app.post("/api/orders", (req, res) => {
  const order = { id: "FM" + Date.now().toString().slice(-7), ...req.body, status: "confirmed" };
  res.status(201).json(order);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`FoodMart API running at http://localhost:${PORT}`));
