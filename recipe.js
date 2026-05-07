let recipe =
  JSON.parse(localStorage.getItem("selectedRecipe"));

let output = `

  <div class="details-card">

    <img src="${recipe.image}" width="400">

    <h1>${recipe.name}</h1>

    <h3>Cooking Time: ${recipe.time} mins</h3>

    <h2>Steps:</h2>

    <ol>
      ${recipe.steps.map(step =>
        `<li>${step}</li>`).join("")}
    </ol>

  </div>
`;

document.getElementById("recipeDetails").innerHTML = output;