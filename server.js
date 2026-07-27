const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// Serve HTML, CSS, JS
app.use(express.static(path.join(__dirname)));

const recipes = [
  {
    name: "Vegetable Curry",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
    time: 30,
    ingredients: ["vegetables"],
    steps: [
      "Chop the vegetables.",
      "Heat oil in a pan.",
      "Add onions and tomatoes.",
      "Add vegetables and spices.",
      "Cook for 20 minutes.",
      "Serve hot."
    ]
  },
  {
    name: "Vegetable Fried Rice",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19",
    time: 20,
    ingredients: ["vegetables", "rice"],
    steps: [
      "Cook the rice.",
      "Stir-fry the vegetables.",
      "Add cooked rice.",
      "Mix with soy sauce.",
      "Serve hot."
    ]
  },
  {
    name: "Paneer Curry",
    image: "https://images.unsplash.com/photo-1604908176997-431c4e5d6d3d",
    time: 25,
    ingredients: ["paneer"],
    steps: [
      "Fry the paneer.",
      "Prepare the gravy.",
      "Mix paneer with gravy.",
      "Cook for 10 minutes.",
      "Serve hot."
    ]
  }
];

// Home page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Search endpoint
app.get("/search", (req, res) => {
  const ingredient = (req.query.ingredients || "").toLowerCase();

  const filteredRecipes = recipes.filter(recipe =>
    recipe.ingredients.some(item =>
      item.toLowerCase().includes(ingredient)
    )
  );

  res.json(filteredRecipes);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
