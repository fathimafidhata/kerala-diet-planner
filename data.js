/**
 * Kerala Food Database
 * Categories: Breakfast, Lunch, Dinner
 * Type: veg/non-veg
 * Calories: rounded estimates per serving
 */

const foodDatabase = {
    breakfast: [
        { name: "Puttu & Kadala Curry", calories: 350, type: "veg", ingredients: ["Rice Flour", "Coconut", "Black Chickpeas", "Spices"] },
        { name: "Appam & Stew", calories: 300, type: "veg", ingredients: ["Rice Flour", "Coconut Milk", "Potato", "Carrot", "Green Peas"] },
        { name: "Idli (3) & Sambar", calories: 250, type: "veg", ingredients: ["Idli Batter", "Dal", "Drumstick", "Vegetables", "Sambar Powder"] },
        { name: "Dosa (2) & Chutney", calories: 350, type: "veg", ingredients: ["Dosa Batter", "Coconut", "Green Chilli", "Ginger"] },
        { name: "Upma & Banana", calories: 300, type: "veg", ingredients: ["Rava (Semolina)", "Onion", "Green Chilli", "Banana"] },
        { name: "Oats Porridge (Kerala style)", calories: 250, type: "veg", ingredients: ["Oats", "Milk/Coconut Milk", "Jaggery (Optional)", "Cardamom"] },
        { name: "Idiyappam & Egg Roast", calories: 350, type: "non-veg", ingredients: ["Rice Flour", "Eggs", "Onion", "Tomato", "Spices"] },
        { name: "Bread Omelette", calories: 300, type: "non-veg", ingredients: ["Bread", "Eggs", "Onion", "Pepper"] },
    ],
    lunch: [
        { name: "Red Rice, Thoran, Fish Curry", calories: 500, type: "non-veg", ingredients: ["Red Rice", "Vegetable for Thoran", "Coconut", "Fish", "Kudampuli"] },
        { name: "Red Rice, Sambar, Avial", calories: 450, type: "veg", ingredients: ["Red Rice", "Dal", "Mixed Vegetables", "Coconut", "Curd", "Cumin"] },
        { name: "Kerala Sadhya (Light)", calories: 550, type: "veg", ingredients: ["Rice", "Parippu", "Sambar", "Avial", "Payasam (Little)"] },
        { name: "Chicken Biryani (Portion controlled)", calories: 600, type: "non-veg", ingredients: ["Basmati Rice", "Chicken", "Onion", "Biryani Masala", "Ghee"] },
        { name: "Rice, Moru Curry, Mezhukkupuratti", calories: 400, type: "veg", ingredients: ["Rice", "Curd", "Green Chilli", "Vegetable (Beans/Long Beans)", "Coconut Oil"] },
        { name: "Chapati (2) & Chicken Curry", calories: 450, type: "non-veg", ingredients: ["Wheat Flour", "Chicken", "Coconut Milk", "Spices"] },
        { name: "Kanji & Payar", calories: 350, type: "veg", ingredients: ["Rice", "Green Gram (Payar)", "Coconut", "Green Chilli"] },
    ],
    dinner: [
        { name: "Chapati (2) & Veg Kurma", calories: 350, type: "veg", ingredients: ["Wheat Flour", "Mixed Vegetables", "Coconut", "Cashew"] },
        { name: "Wheat Dosa (2) & Chutney", calories: 300, type: "veg", ingredients: ["Wheat Flour", "Coconut", "Red Chilli", "Shallots"] },
        { name: "Salad with Grilled Chicken/Paneer", calories: 350, type: "any", ingredients: ["Chicken/Paneer", "Lettuce/Cucumber", "Tomato", "Olive Oil", "Pepper"] },
        { name: "Oats Upma", calories: 250, type: "veg", ingredients: ["Oats", "Carrot", "Beans", "Onion"] },
        { name: "Grilled Fish & Steamed Veggies", calories: 350, type: "non-veg", ingredients: ["Fish Fillet", "Broccoli/Carrot", "Lemon", "Pepper"] },
        { name: "Appam (2) & Veg Stew", calories: 300, type: "veg", ingredients: ["Rice Flour", "Coconut Milk", "Potato", "Beans", "Carrot"] },
    ]
};
