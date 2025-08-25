document.addEventListener('DOMContentLoaded', function() {
    const foodForm = document.getElementById('foodForm');
    const foodList = document.getElementById('foodList');
    const caloriesConsumed = document.getElementById('caloriesConsumed');
    
    foodForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const foodName = document.getElementById('foodName').value;
        const calories = document.getElementById('calories').value;
        const protein = document.getElementById('proteinInput').value || '0';
        const carbs = document.getElementById('carbsInput').value || '0';
        const fat = document.getElementById('fat').value || '0';
        
        // Create new food item
        const foodItem = document.createElement('div');
        foodItem.className = 'food-item';
        foodItem.innerHTML = `
            <span class="food-name">${foodName}</span>
            <span class="food-calories">${calories} cal</span>
        `;
        
        // Add to top of list
        foodList.prepend(foodItem);
        
        // Update calories consumed
        const currentCalories = parseInt(caloriesConsumed.textContent.replace(',', ''));
        const newCalories = currentCalories + parseInt(calories);
        caloriesConsumed.textContent = newCalories.toLocaleString();
        
        // Update protein and carbs if provided
        if (protein !== '0') {
            const proteinElem = document.getElementById('protein');
            const currentProtein = parseInt(proteinElem.textContent);
            proteinElem.textContent = (currentProtein + parseInt(protein)) + 'g';
        }
        
        if (carbs !== '0') {
            const carbsElem = document.getElementById('carbs');
            const currentCarbs = parseInt(carbsElem.textContent);
            carbsElem.textContent = (currentCarbs + parseInt(carbs)) + 'g';
        }
        
        // Reset form
        foodForm.reset();
        
        // Show success message
        alert(`${foodName} added to your food log!`);
    });
});