const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const recipeName = document.querySelector("#recipe-name");
const recipeIngredients = document.querySelector("#recipe-ingredients");
const recipeInstructions = document.querySelector("#recipe-instructions");

console.log(id);

  fetch("https://dummyjson.com/recipes")
    .then(response => response.json())
    .then(data => {
    data.recipes
    .filter(function(recipe) {
  return recipe.id == id;
  })
    .map(function(recipe) {
   recipeName.innerText = recipe.name;

  // Display real ingredients from API
  if (Array.isArray(recipe.ingredients)) {
    recipe.ingredients.forEach(function(ingredient) {
    const li = document.createElement("li");
    li.textContent = ingredient;
    recipeIngredients.appendChild(li);
  });
  } else {
   recipeIngredients.innerHTML = "<li>No ingredients listed.</li>";
  }

  // Display instructions from API
  if (Array.isArray(recipe.instructions)) {
    recipeInstructions.innerText = recipe.instructions.join("\n\n");
  } else {
    recipeInstructions.innerText = "Mix all ingredients thoroughly and cook for 30 minutes.";
  }
  });
  });
