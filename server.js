const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// Serve all static files (HTML, CSS, JS, Images)
app.use(express.static(path.join(__dirname)));

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Recipe page
app.get("/recipe", (req, res) => {
    res.sendFile(path.join(__dirname, "recipe.html"));
});

// Results page
app.get("/results", (req, res) => {
    res.sendFile(path.join(__dirname, "results.html"));
});

// Sample API (optional)
app.get("/recipes", (req, res) => {
    res.json([
        {
            name: "Vegetable Pasta",
            time: "20 mins",
            calories: "350 kcal"
        },
        {
            name: "Fried Rice",
            time: "15 mins",
            calories: "420 kcal"
        }
    ]);
});

// 404 Page
app.use((req, res) => {
    res.status(404).send("404 - Page Not Found");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
