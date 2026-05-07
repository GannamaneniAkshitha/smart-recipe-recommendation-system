const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());

/* Serve frontend files */
app.use(express.static(path.join(__dirname, "../client")));

const recipes = [

  {
    name: "Tomato Pasta",
    time: 20,

    ingredients: ["tomato", "pasta"],

    image:
      "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg",

    steps: [
      "Boil pasta",
      "Cut tomatoes",
      "Cook tomatoes in pan",
      "Add pasta",
      "Serve hot"
    ]
  },

  {
    name: "Onion Soup",
    time: 30,

    ingredients: ["onion"],

    image:
      "https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg",

    steps: [
      "Cut onions",
      "Fry onions in butter",
      "Add water and spices",
      "Boil for 15 minutes",
      "Serve soup hot"
    ]
  },

  {
    name: "Egg Curry",
    time: 25,

    ingredients: ["egg", "onion"],

    image:
      "https://images.pexels.com/photos/674574/pexels-photo-674574.jpeg",

    steps: [
      "Boil eggs",
      "Fry onions",
      "Add spices",
      "Add tomato paste",
      "Add eggs",
      "Cook for 10 minutes"
    ]
  },

  {
    name: "Chicken Fry",
    time: 40,

    ingredients: ["chicken"],

    image:
      "https://images.pexels.com/photos/616354/pexels-photo-616354.jpeg",

    steps: [
      "Clean chicken",
      "Add spices",
      "Heat oil",
      "Fry chicken well",
      "Serve hot"
    ]
  },

  {
    name: "Veg Sandwich",
    time: 15,

    ingredients: ["bread", "tomato", "onion"],

    image:
      "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg",

    steps: [
      "Take bread slices",
      "Add vegetables",
      "Add sauce",
      "Toast sandwich",
      "Serve hot"
    ]
  }

];

/* Search API */
app.get("/search", (req, res) => {

  let ingredients =
    req.query.ingredients
      .toLowerCase()
      .split(/[\s,]+/)
      .map(item => item.trim());

  let result = recipes.filter(recipe => {

    return ingredients.some(item =>
      recipe.ingredients.includes(item)
    );
  });

  res.json(result);
});

/* Open Homepage */
app.get("/", (req, res) => {
  res.sendFile(
    path.join(__dirname, "../client/index.html")
  );
});

/* Render deployment port */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});