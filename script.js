function searchRecipes() {

  // Get ingredients from input box
  let ingredients = document.getElementById("ingredients").value;

  // Check if empty
  if (ingredients.trim() === "") {
    alert("Please enter ingredients");
    return;
  }

  // Store ingredients in localStorage
  localStorage.setItem("ingredients", ingredients);

  // Open results page
  window.location.href = "results.html";
}