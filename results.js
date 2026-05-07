let recipesData = [];

async function loadRecipes() {

  // Get ingredients from localStorage
  let ingredients = localStorage.getItem("ingredients");

  // Fetch recipes
  let res = await fetch(
    `http://localhost:5000/search?ingredients=${ingredients}`
  );

  let data = await res.json();

  // Store recipes globally
  recipesData = data;

  let output = "";

  // No recipes found
  if (data.length === 0) {

    output = "<h2>No recipes found</h2>";

  } else {

    // Display all recipes
    data.forEach((recipe, index) => {

      output += `
        <div class="card" onclick="openRecipe(${index})">

          <img src="${recipe.image}">

          <h3>${recipe.name}</h3>

          <p>${recipe.time} mins</p>

        </div>
      `;
    });
  }

  // Show recipes
  document.getElementById("results").innerHTML = output;
}

// Open recipe details page
function openRecipe(index) {

  // Save selected recipe
  localStorage.setItem(
    "selectedRecipe",
    JSON.stringify(recipesData[index])
  );

  // Open next page
  window.location.href = "recipe.html";
}

// Load recipes automatically
loadRecipes();