 async function searchMeal() {
      const query = document.getElementById('searchInput').value.trim();
      if (!query) return;

      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
      const data = await response.json();
      const meals = data.meals;

      const resultDiv = document.getElementById('result');
      resultDiv.innerHTML = '';

      if (!meals) {
        resultDiv.innerHTML = '<p>No meals found 😢</p>';
        return;
      }

      meals.forEach(meal => {
        const mealDiv = document.createElement('div');
        mealDiv.className = 'meal';
        mealDiv.innerHTML = `
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
          <h3>${meal.strMeal}</h3>
          <p><strong>Category:</strong> ${meal.strCategory}</p>
          <button onclick="viewRecipe('${meal.idMeal}')">View Recipe</button>
        `;
        resultDiv.appendChild(mealDiv);
      });
    }

    async function viewRecipe(id) {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await response.json();
      const meal = data.meals[0];

      const ingredients = [];
      for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        if (ingredient) ingredients.push(`${ingredient} - ${measure}`);
      }

      alert(`🍴 ${meal.strMeal}\n\nIngredients:\n${ingredients.join('\n')}\n\nInstructions:\n${meal.strInstructions}`);
    }