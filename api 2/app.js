const productList = document.querySelector("#product-list")
const toggleBtn = document.getElementById('menu-toggle');
  const menu = document.getElementById('menu');

  toggleBtn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
    toggleBtn.textContent.className='mt-2'
  });


fetch("https://dummyjson.com/recipes")
  .then(response => response.json())
  .then(data => {
    data.recipes.slice(0, 28).forEach(recipe => {
      const div = document.createElement("div")
      div.className = "bg-white rounded-xl shadow-md p-2 text-center text-sm hover:shadow-lg transition"

      div.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.name}" class="w-full h-[120px] object-cover rounded-md mb-2">
        <p class="font-semibold text-gray-700 mb-1">${recipe.name}</p>
        <a href="recipe.html?id=${recipe.id}" class="text-pink-500 hover:underline text-xs">View Recipe</a>
      `
      productList.appendChild(div)
    })
  })

  