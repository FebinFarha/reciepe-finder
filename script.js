const recipeContainer =
document.getElementById("recipeContainer");

const favoriteContainer =
document.getElementById("favoriteContainer");

const searchBtn =
document.getElementById("searchBtn");

const searchInput =
document.getElementById("searchInput");


// Search Recipes
searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();

    if(query === ""){
        alert("Enter recipe name");
        return;
    }

    fetchRecipes(query);
});


// Fetch Data
async function fetchRecipes(recipeName){

    const url =
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${recipeName}`;

    const response = await fetch(url);

    const data = await response.json();

    displayRecipes(data.meals);
}


// Display Recipes
function displayRecipes(meals){

    recipeContainer.innerHTML = "";

    if(!meals){
        recipeContainer.innerHTML =
        "<h3>No recipes found</h3>";
        return;
    }

    meals.forEach(meal => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <img src="${meal.strMealThumb}" alt="">
            
            <div class="card-content">
                <h3>${meal.strMeal}</h3>

                <p>
                    Category:
                    ${meal.strCategory}
                </p>

                <button
                    class="details-btn"
                    onclick="showInstructions(\`${meal.strInstructions}\`)">
                    View Recipe
                </button>

                <button
                    class="favorite-btn"
                    onclick="saveFavorite('${meal.idMeal}','${meal.strMeal}','${meal.strMealThumb}')">
                    Add To Favorites
                </button>
            </div>
        `;

        recipeContainer.appendChild(card);
    });
}


// Show Instructions
function showInstructions(instructions){
    alert(instructions);
}


// Save Favorites
function saveFavorite(id,name,image){

    let favorites =
    JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

    const exists =
    favorites.find(item => item.id === id);

    if(exists){
        alert("Already Added");
        return;
    }

    favorites.push({
        id,
        name,
        image
    });

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    loadFavorites();

    alert("Added To Favorites");
}


// Load Favorites
function loadFavorites(){

    const favorites =
    JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

    favoriteContainer.innerHTML = "";

    favorites.forEach(recipe => {

        const card =
        document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <img src="${recipe.image}">
            
            <div class="card-content">
                <h3>${recipe.name}</h3>

                <button
                onclick="removeFavorite('${recipe.id}')">
                Remove
                </button>
            </div>
        `;

        favoriteContainer.appendChild(card);
    });
}


// Remove Favorite
function removeFavorite(id){

    let favorites =
    JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

    favorites =
    favorites.filter(item => item.id !== id);

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    loadFavorites();
}


// Load saved favorites on startup
loadFavorites();


// Load default recipes
fetchRecipes("chicken");