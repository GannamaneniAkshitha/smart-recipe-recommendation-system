let recipesData = [];

async function loadRecipes() {
    try {
        // Get ingredients from localStorage
        let ingredients = localStorage.getItem("ingredients");

        if (!ingredients) {
            document.getElementById("results").innerHTML =
                "<h2>No ingredients provided.</h2>";
            return;
        }

        // Fetch recipes from your deployed backend
        let res = await fetch(
            `/search?ingredients=${encodeURIComponent(ingredients)}`
        );

        if (!res.ok) {
            throw new Error("Failed to fetch recipes.");
        }

        let data = await res.json();

        // Save recipes globally
        recipesData = data;

        let output = "";

        if (data.length === 0) {
            output = "<h2>No recipes found.</h2>";
        } else {
            data.forEach((recipe, index) => {
                output += `
                    <div class="card" onclick="openRecipe(${index})">
                        <img src="${recipe.image}" alt="${recipe.name}">
                        <h3>${recipe.name}</h3>
                        <p>Cooking Time: ${recipe.time} mins</p>
                    </div>
                `;
            });
        }

        document.getElementById("results").innerHTML = output;

    } catch (error) {
        console.error(error);
        document.getElementById("results").innerHTML =
            "<h2>Error loading recipes.</h2>";
    }
}

// Open recipe details page
function openRecipe(index) {
    localStorage.setItem(
        "selectedRecipe",
        JSON.stringify(recipesData[index])
    );

    window.location.href = "recipe.html";
}

// Load recipes automatically
loadRecipes();
