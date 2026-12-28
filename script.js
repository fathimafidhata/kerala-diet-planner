// Main Logic for Diet Plan Creator

console.log('Fat Loss Diet Plan Creator Initialized');

// DOM Elements
const dietForm = document.getElementById('diet-form');
const inputSection = document.getElementById('input-section');
const resultSection = document.getElementById('result-section');
const resetBtn = document.getElementById('reset-btn');

// --- Event Listeners ---
if (dietForm) {
    dietForm.addEventListener('submit', handleFormSubmit);
}

if (resetBtn) {
    resetBtn.addEventListener('click', resetApp);
}

// --- Handlers ---

function handleFormSubmit(e) {
    e.preventDefault();

    // 1. Gather Input
    const age = parseInt(document.getElementById('age').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const gender = document.getElementById('gender').value;
    const activity = parseFloat(document.getElementById('activity').value);
    const preference = document.getElementById('preference').value;

    console.log({ age, weight, height, gender, activity, preference });

    // 2. Calculate Stats (TDEE, Target Calories)
    const stats = calculateCalories(age, weight, height, gender, activity);

    // 3. Generate Meal Plan
    const plan = generateWeeklyPlan(stats.targetCalories, preference);

    // 4. Update UI
    displayResults(stats, plan);
}

function resetApp() {
    resultSection.classList.add('hidden');
    inputSection.classList.remove('hidden');
    inputSection.classList.add('fade-in');

    // Optional: clear form or keep it? keeping it is usually friendlier for tweaks
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- Logic Core ---
// (Will move to separate functions later, or keep here if small)


function calculateCalories(age, weight, height, gender, activity) {
    // Mifflin-St Jeor Equation
    let bmr;
    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    const tdee = Math.round(bmr * activity);

    // Fat loss goal: Aggressive but safe deficit (approx -500 or 20%)
    // Let's go with a standard -500kcal for weight loss, but ensuring not dipping below 1200/1500
    let targetCalories = tdee - 500;

    // Safety check
    if (gender === 'male' && targetCalories < 1500) targetCalories = 1500;
    if (gender === 'female' && targetCalories < 1200) targetCalories = 1200;

    // Water intake: approx 35ml per kg
    const water = (weight * 0.035).toFixed(1);

    return { tdee, targetCalories, water };
}

function generateWeeklyPlan(targetCalories, preference) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const plan = [];

    // Filter food by preference
    const filterFood = (items) => {
        if (preference === 'non-veg') return items; // Non-veg can eat everything
        return items.filter(item => item.type === 'veg' || item.type === 'any');
    };

    const bItems = filterFood(foodDatabase.breakfast);
    const lItems = filterFood(foodDatabase.lunch);
    const dItems = filterFood(foodDatabase.dinner);

    // Simple randomizer helper
    const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

    for (let day of days) {
        const breakfast = getRandom(bItems);
        const lunch = getRandom(lItems);
        const dinner = getRandom(dItems);

        // Approximate snacks/padding calores. 
        // B+L+D might not equal target exactly.
        // We calculate the total of these 3 meals.
        const total = breakfast.calories + lunch.calories + dinner.calories;

        plan.push({
            day,
            breakfast,
            lunch,
            dinner,
            totalCalories: total
        });
    }

    return plan;
}

function displayResults(stats, plan) {
    // Update Stat bubbles
    document.getElementById('res-calories').textContent = Math.round(stats.targetCalories);
    document.getElementById('res-water').textContent = `${stats.water} L`;

    const container = document.getElementById('meal-plan-container');
    container.innerHTML = ''; // Clear previous

    plan.forEach((dayPlan, index) => {
        const card = document.createElement('div');
        card.className = 'day-card fade-in';
        card.style.animationDelay = `${index * 0.1}s`; // Stagger animation

        card.innerHTML = `
            <span class="day-title">${dayPlan.day}</span>
            <div class="meal-group">
                <div class="meal-row">
                    <span class="meal-type">Breakfast</span>
                    <span class="meal-name">${dayPlan.breakfast.name}</span>
                </div>
                <div class="meal-row">
                    <span class="meal-type">Lunch</span>
                    <span class="meal-name">${dayPlan.lunch.name}</span>
                </div>
                <div class="meal-row">
                    <span class="meal-type">Dinner</span>
                    <span class="meal-name">${dayPlan.dinner.name}</span>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    // Switch Views
    inputSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
    resultSection.classList.add('fade-in');

    // Generate Grocery List
    generateGroceryList(plan);

    // Scroll to results
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function generateGroceryList(plan) {
    const ingredientsSet = new Set();

    // Collect all ingredients
    plan.forEach(day => {
        [day.breakfast, day.lunch, day.dinner].forEach(meal => {
            if (meal.ingredients) {
                meal.ingredients.forEach(ing => ingredientsSet.add(ing));
            }
        });
    });

    // Convert to sorted array
    const sortedIngredients = Array.from(ingredientsSet).sort();

    const container = document.getElementById('grocery-list-container');
    container.innerHTML = ''; // Clear previous

    if (sortedIngredients.length === 0) {
        container.innerHTML = '<p class="param-label">No specific ingredients found.</p>';
        return;
    }

    sortedIngredients.forEach(ing => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'grocery-item';
        itemDiv.innerHTML = `
            <input type="checkbox" id="ing-${ing.replace(/\s+/g, '-').toLowerCase()}">
            <label for="ing-${ing.replace(/\s+/g, '-').toLowerCase()}">${ing}</label>
        `;

        // Toggle check style for better UX
        itemDiv.addEventListener('click', (e) => {
            // Prevent double toggle if clicking the checkbox directly
            if (e.target.tagName !== 'INPUT') {
                const checkbox = itemDiv.querySelector('input');
                checkbox.checked = !checkbox.checked;
            }
            itemDiv.classList.toggle('checked', itemDiv.querySelector('input').checked);
        });

        // Initial check state
        const checkbox = itemDiv.querySelector('input');
        checkbox.addEventListener('change', () => {
            itemDiv.classList.toggle('checked', checkbox.checked);
        });

        container.appendChild(itemDiv);
    });
}
