var allMeals = [];
var displayedMeals = 0;
var searchVersion = 0;


function searchMeal(event) {

    event.preventDefault();

    var name = document.getElementById("mealName").value.trim();

    var number = Number(document.getElementById("resultNumber").value);

    var mealContainer = document.getElementById("showMeals");

    var message = document.getElementById("resultMessage");

    mealContainer.textContent = "";

    allMeals = [];
    displayedMeals = 0;

    document.getElementById("showAllButton").hidden = true;

    searchVersion++;

    var currentSearch = searchVersion;

    if (name == "" || number < 1 || !Number.isInteger(number)) {

        message.textContent = "Please enter valid search information!";

        return;

    }

    message.textContent = "Loading meals...";

    window.scrollTo(0, 0);

    var web = "https://www.themealdb.com/api/json/v1/1/search.php?s="
              + encodeURIComponent(name);

    fetch(web)

    .then(response => {

        if (!response.ok) {
            throw new Error("API error");
        }

        return response.json();

    })

    .then(data => {

        if (currentSearch == searchVersion) {

            moreSteps(data, number);

        }

    })

    .catch(error => {

        if (currentSearch == searchVersion) {

            message.textContent = "Unable to load meals. Try again!";

        }

    });

}


function moreSteps(data, number) {

    var mealContainer = document.getElementById("showMeals");

    var message = document.getElementById("resultMessage");

    mealContainer.textContent = "";

    if (data.meals == null || data.meals.length == 0) {

        message.textContent = "No meals found!";

        return;

    }

    allMeals = data.meals;

    var limit = Math.min(number, allMeals.length);

    displayMeals(0, limit);

}


function displayMeals(start, end) {

    var mealContainer = document.getElementById("showMeals");

    for (var a = start; a < end; a++) {

        var meal = allMeals[a];

        var newDiv = document.createElement("div");

        newDiv.classList.add("col-md-6");

        newDiv.innerHTML = `

            <div class="format">

                <img class="meal-image">

                <h3 class="meal-title"></h3>

                <p class="meal-id"></p>

                <p class="meal-name"></p>

                <p class="meal-category"></p>

                <p class="meal-area"></p>

                <h5>Cooking Instructions</h5>

                <p class="instructions"></p>

            </div>

        `;

        newDiv.querySelector(".meal-image").src = meal.strMealThumb;

        newDiv.querySelector(".meal-image").alt = meal.strMeal;

        newDiv.querySelector(".meal-title").textContent =
            meal.strMeal;

        newDiv.querySelector(".meal-id").textContent =
            "Meal ID: " + meal.idMeal;

        newDiv.querySelector(".meal-name").textContent =
            "Meal Name: " + meal.strMeal;

        newDiv.querySelector(".meal-category").textContent =
            "Category: " + meal.strCategory;

        newDiv.querySelector(".meal-area").textContent =
            "Cuisine: " + meal.strArea;

        newDiv.querySelector(".instructions").textContent =
            meal.strInstructions;

        mealContainer.appendChild(newDiv);

    }

    displayedMeals = end;

    document.getElementById("resultMessage").textContent =
        "Showing " + displayedMeals + " of " + allMeals.length + " meals";

    document.getElementById("showAllButton").hidden =
        displayedMeals >= allMeals.length;

}


function showAll() {

    displayMeals(displayedMeals, allMeals.length);

}