const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Home route (THIS FIXES YOUR ERROR)
app.get("/", (req, res) => {
  res.send("Smart Recipe Recommendation System is running 🚀");
});

// Example API route (if you have recipes)
app.get("/recipes", (req, res) => {
  res.json([
    { name: "Pasta", time: 20 },
    { name: "Rice", time: 15 }
  ]);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});