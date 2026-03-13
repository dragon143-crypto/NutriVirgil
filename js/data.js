/**
 * Smart Disease Diet & Nutrition Advisor
 * Data Module - Contains all disease data and health tips
 */

// Disease Data Store
const diseaseData = {
    diabetes: {
        id: 'diabetes',
        name: 'Diabetes',
        icon: 'fa-tint',
        category: 'Metabolic',
        overview: 'Diabetes is a chronic metabolic disorder characterized by elevated blood glucose levels. It occurs when the body either does not produce enough insulin or cannot effectively use the insulin it produces. Managing diabetes requires careful attention to diet, exercise, and blood sugar monitoring. A proper diet can help control blood sugar levels and prevent complications.',
        precautions: [
            { icon: 'fa-utensils', title: 'Monitor Carbohydrates', desc: 'Count carbs and distribute them evenly across meals' },
            { icon: 'fa-walking', title: 'Regular Exercise', desc: 'Aim for at least 150 minutes of moderate activity per week' },
            { icon: 'fa-clock', title: 'Eat Regular Meals', desc: 'Maintain consistent meal timing to stabilize blood sugar' },
            { icon: 'fa-weight-hanging', title: 'Maintain Healthy Weight', desc: 'Losing even 5-10% can improve blood sugar control' },
            { icon: 'fa-tint', title: 'Monitor Blood Sugar', desc: 'Check glucose levels regularly as recommended by your doctor' },
            { icon: 'fa-pills', title: 'Take Medications', desc: 'Follow prescribed medication schedules strictly' }
        ],
        nutrients: [
            { name: 'Fiber', icon: 'fa-leaf', benefit: 'Helps slow sugar absorption and improves blood sugar control' },
            { name: 'Magnesium', icon: 'fa-gem', benefit: 'Improves insulin sensitivity and glucose metabolism' },
            { name: 'Chromium', icon: 'fa-cubes', benefit: 'Enhances the action of insulin' },
            { name: 'Omega-3', icon: 'fa-fish', benefit: 'Reduces inflammation and improves heart health' },
            { name: 'Vitamin D', icon: 'fa-sun', benefit: 'Helps improve insulin secretion' },
            { name: 'Zinc', icon: 'fa-shield-alt', benefit: 'Plays role in insulin storage and secretion' }
        ],
        recommendedFoods: [
{ name: 'Leafy Greens', slug: 'leafy-greens', icon: 'fa-leaf', benefit: 'Low in calories and carbs, rich in nutrients' },
{ name: 'Greek Yogurt', slug: 'greek-yogurt', icon: 'fa-ice-cream', benefit: 'High protein, low glycemic index' },
{ name: 'Salmon', slug: 'salmon', icon: 'fa-fish', benefit: 'Omega-3 rich, supports heart health' },
{ name: 'Quinoa', slug: 'quinoa', icon: 'fa-seedling', benefit: 'Complete protein with low glycemic index' },
{ name: 'Berries', slug: 'berries', icon: 'fa-apple-alt', benefit: 'Antioxidants help reduce inflammation' },
            { name: 'Sweet Potatoes', icon: 'fa-carrot', benefit: 'Complex carbs with fiber' },
            { name: 'Beans', icon: 'fa-seedling', benefit: 'High fiber and protein' },
            { name: 'Nuts', icon: 'fa-cookie', benefit: 'Healthy fats and protein' }
        ],
        avoidFoods: [
            { name: 'Sugar Beverages', icon: 'fa-glass-whiskey' },
            { name: 'Trans Fats', icon: 'fa-bacon' },
            { name: 'White Bread', icon: 'fa-bread-slice' },
            { name: 'Fried Foods', icon: 'fa-hamburger' },
            { name: 'Canned Fruits', icon: 'fa-canadian-maple-leaf' },
            { name: 'Processed Snacks', icon: 'fa-cookie' }
        ],
        mealPlan: {
            breakfast: 'Greek yogurt with berries and walnuts + Whole grain toast with avocado',
            lunch: 'Grilled salmon with quinoa and steamed vegetables + Mixed green salad',
            dinner: 'Baked chicken with sweet potato and roasted vegetables + Vegetable soup',
            snacks: 'Apple slices with almond butter / Handful of mixed nuts / Hummus with carrot sticks'
        },
        chartData: {
            labels: ['Fiber', 'Protein', 'Healthy Fats', 'Complex Carbs', 'Vitamins'],
            values: [25, 20, 20, 20, 15],
            colors: ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899']
        },
        insights: [
            { title: 'Fiber Power', desc: 'Fiber slows down carbohydrate digestion, preventing blood sugar spikes. Aim for 25-30 grams daily.' },
            { title: 'Portion Control', desc: 'Even healthy foods can raise blood sugar if eaten in large quantities. Use the plate method: half vegetables, quarter protein, quarter carbs.' },
            { title: 'Glycemic Index', desc: 'Choose low GI foods like whole grains, legumes, and most vegetables over high GI foods like white bread and rice.' }
        ]
    },
    hypertension: {
        id: 'hypertension',
        name: 'Hypertension',
        icon: 'fa-heartbeat',
        category: 'Cardiovascular',
        overview: 'Hypertension, or high blood pressure, is a condition where the force of blood against artery walls is consistently too high. It often develops over many years and can lead to serious health problems if left untreated. Diet plays a crucial role in managing blood pressure, with the DASH diet being particularly effective.',
        precautions: [
            { icon: 'fa-salt-shaker', title: 'Reduce Sodium Intake', desc: 'Limit sodium to less than 2,300mg per day' },
            { icon: 'fa-wine-glass', title: 'Limit Alcohol', desc: 'Drink in moderation - max 1 drink/day for women, 2 for men' },
            { icon: 'fa-smoking-ban', title: 'Quit Smoking', desc: 'Smoking increases blood pressure and damages blood vessels' },
            { icon: 'fa-spa', title: 'Manage Stress', desc: 'Practice relaxation techniques like meditation and yoga' },
            { icon: 'fa-weight-hanging', title: 'Maintain Healthy Weight', desc: 'Losing weight can significantly lower blood pressure' },
            { icon: 'fa-heart', title: 'Monitor Blood Pressure', desc: 'Regular monitoring helps track progress' }
        ],
        nutrients: [
            { name: 'Potassium', icon: 'fa-banana', benefit: 'Helps balance sodium and reduces blood pressure' },
            { name: 'Magnesium', icon: 'fa-gem', benefit: 'Relaxes blood vessels and improves blood flow' },
            { name: 'Calcium', icon: 'fa-bone', benefit: 'Helps blood vessels tighten and relax properly' },
            { name: 'Omega-3', icon: 'fa-fish', benefit: 'Reduces inflammation and lowers blood pressure' },
            { name: 'Vitamin C', icon: 'fa-lemon', benefit: 'Antioxidant that supports blood vessel health' },
            { name: 'Fiber', icon: 'fa-leaf', benefit: 'Helps maintain healthy weight and reduces pressure on arteries' }
        ],
        recommendedFoods: [
            { name: 'Bananas', icon: 'fa-banana', benefit: 'Rich in potassium, helps lower blood pressure' },
            { name: 'Leafy Greens', icon: 'fa-leaf', benefit: 'High in potassium and magnesium' },
            { name: 'Berries', icon: 'fa-apple-alt', benefit: 'Antioxidants protect blood vessels' },
            { name: 'Oatmeal', icon: 'fa-bowl-rice', benefit: 'High fiber, helps reduce cholesterol' },
            { name: 'Beets', icon: 'fa-carrot', benefit: 'Nitrates improve blood flow and lower pressure' },
            { name: 'Garlic', icon: 'fa-pepper-hot', benefit: 'Contains compounds that relax blood vessels' },
            { name: 'Olive Oil', icon: 'fa-glass-water', benefit: 'Healthy fats support heart health' },
            { name: 'Dark Chocolate', icon: 'fa-cookie', benefit: 'Flavonoids help lower blood pressure' }
        ],
        avoidFoods: [
            { name: 'Sodium-Rich Foods', icon: 'fa-salt-shaker' },
            { name: 'Processed Meats', icon: 'fa-bacon' },
            { name: 'Alcohol', icon: 'fa-wine-glass' },
            { name: 'Caffeine', icon: 'fa-mug-hot' },
            { name: 'Sugar', icon: 'fa-cubes' },
            { name: 'Fried Foods', icon: 'fa-french-fries' }
        ],
        mealPlan: {
            breakfast: 'Oatmeal with fresh berries and walnuts + Banana + Green tea',
            lunch: 'Grilled chicken salad with leafy greens and olive oil dressing + Whole grain bread',
            dinner: 'Baked salmon with quinoa and steamed vegetables + Mixed fruit for dessert',
            snacks: 'Greek yogurt / Handful of almonds / Fresh fruit'
        },
        chartData: {
            labels: ['Potassium', 'Magnesium', 'Fiber', 'Omega-3', 'Calcium'],
            values: [30, 20, 20, 15, 15],
            colors: ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899']
        },
        insights: [
            { title: 'DASH Diet', desc: 'The DASH diet is specifically designed to combat hypertension. It emphasizes fruits, vegetables, whole grains, and lean proteins.' },
            { title: 'Sodium Reduction', desc: 'Even small reductions in sodium can lower blood pressure. Check labels and avoid processed foods.' },
            { title: 'Potassium Balance', desc: 'Potassium counteracts sodium effects. Eat potassium-rich foods like bananas, leafy greens, and tomatoes.' }
        ]
    },
    dengue: {
        id: 'dengue',
        name: 'Dengue',
        icon: 'fa-bug',
        category: 'Infectious',
        overview: 'Dengue is a mosquito-borne viral infection that causes high fever, severe headache, joint and muscle pain, and skin rash. Recovery requires proper rest, hydration, and nutrition. There is no specific antiviral treatment, so supportive care and immune system support through diet are crucial.',
        precautions: [
            { icon: 'fa-mosquito', title: 'Prevent Mosquito Bites', desc: 'Use repellents and wear protective clothing' },
            { icon: 'fa-bed', title: 'Complete Rest', desc: 'Allow body to recover and fight the virus' },
            { icon: 'fa-tint', title: 'Stay Hydrated', desc: 'Drink plenty of fluids to prevent dehydration' },
            { icon: 'fa-thermometer', title: 'Monitor Fever', desc: 'Keep track of temperature changes' },
            { icon: 'fa-pills', title: 'Avoid NSAIDs', desc: 'Don\'t take ibuprofen or aspirin without doctor approval' },
            { icon: 'fa-user-md', title: 'Medical Attention', desc: 'Seek immediate care if symptoms worsen' }
        ],
        nutrients: [
            { name: 'Vitamin C', icon: 'fa-lemon', benefit: 'Boosts immune system and fights infection' },
            { name: 'Zinc', icon: 'fa-shield-alt', benefit: 'Supports immune function and wound healing' },
            { name: 'Protein', icon: 'fa-drumstick-bite', benefit: 'Helps repair tissues and maintain muscle' },
            { name: 'Electrolytes', icon: 'fa-flask', benefit: 'Replaces lost minerals from fever and sweating' },
            { name: 'Iron', icon: 'fa-gem', benefit: 'Prevents anemia during recovery' },
            { name: 'Vitamin B', icon: 'fa-capsules', benefit: 'Supports energy and recovery' }
        ],
        recommendedFoods: [
            { name: 'Citrus Fruits', icon: 'fa-lemon', benefit: 'Vitamin C boosts immunity' },
            { name: 'Papaya', icon: 'fa-apple-alt', benefit: 'Enzyme aids digestion and recovery' },
            { name: 'Coconut Water', icon: 'fa-glass-water', benefit: 'Natural electrolytes for hydration' },
            { name: 'Chicken Soup', icon: 'fa-bowl-food', benefit: 'Easy to digest, provides protein' },
            { name: 'Boiled Eggs', icon: 'fa-egg', benefit: 'High protein for recovery' },
            { name: 'Porridge', icon: 'fa-bowl-rice', benefit: 'Easy to digest, provides energy' },
            { name: 'Green Leafy Vegetables', icon: 'fa-leaf', benefit: 'Iron and vitamins for recovery' },
            { name: 'Herbal Tea', icon: 'fa-mug-hot', benefit: 'Soothes and hydrates' }
        ],
        avoidFoods: [
            { name: 'Spicy Foods', icon: 'fa-pepper-hot' },
            { name: 'Fried Foods', icon: 'fa-french-fries' },
            { name: 'Caffeinated Drinks', icon: 'fa-mug-hot' },
            { name: 'Dairy Products', icon: 'fa-cheese' },
            { name: 'Processed Foods', icon: 'fa-box' },
            { name: 'Alcohol', icon: 'fa-wine-glass' }
        ],
        mealPlan: {
            breakfast: 'Porridge with mashed banana + Fresh orange juice + Boiled egg',
            lunch: 'Chicken soup with rice + Steamed vegetables + Coconut water',
            dinner: 'Grilled fish with mashed potato + Clear vegetable soup + Herbal tea',
            snacks: 'Papaya chunks / Coconut water / Toast with honey'
        },
        chartData: {
            labels: ['Hydration', 'Protein', 'Vitamin C', 'Electrolytes', 'Fiber'],
            values: [30, 25, 20, 15, 10],
            colors: ['#06b6d4', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899']
        },
        insights: [
            { title: 'Hydration is Key', desc: 'Dengue causes high fever and sweating, leading to fluid loss. Drink at least 8-10 glasses of water daily, plus coconut water for electrolytes.' },
            { title: 'Immune Support', desc: 'Vitamin C and zinc are crucial for immune function. Include citrus fruits, papaya, and zinc-rich foods in your diet.' },
            { title: 'Easy Digestion', desc: 'During dengue, the digestive system can be affected. Eat easily digestible foods like porridge, soup, and boiled foods.' }
        ]
    },
    anemia: {
        id: 'anemia',
        name: 'Anemia',
        icon: 'fa-heart',
        category: 'Blood',
        overview: 'Anemia is a condition characterized by a deficiency of red blood cells or hemoglobin, leading to reduced oxygen-carrying capacity in the blood. Common symptoms include fatigue, weakness, pale skin, and shortness of breath. Iron deficiency is the most common cause, but it can also result from vitamin B12 or folate deficiency.',
        precautions: [
            { icon: 'fa-utensils', title: 'Iron-Rich Diet', desc: 'Include iron-rich foods in every meal' },
            { icon: 'fa-lemon', title: 'Vitamin C Intake', desc: 'Enhances iron absorption from plant sources' },
            { icon: 'fa-coffee', title: 'Avoid Iron Blockers', desc: 'Limit tea, coffee, and dairy near meals' },
            { icon: 'fa-running', title: 'Moderate Exercise', desc: 'Balance activity with adequate rest' },
            { icon: 'fa-pills', title: 'Take Supplements', desc: 'As prescribed by your healthcare provider' },
            { icon: 'fa-utensils', title: 'Regular Check-ups', desc: 'Monitor hemoglobin levels regularly' }
        ],
        nutrients: [
            { name: 'Iron', icon: 'fa-gem', benefit: 'Essential for hemoglobin production' },
            { name: 'Vitamin B12', icon: 'fa-capsules', benefit: 'Needed for red blood cell formation' },
            { name: 'Folate', icon: 'fa-leaf', benefit: 'Helps produce healthy red blood cells' },
            { name: 'Vitamin C', icon: 'fa-lemon', benefit: 'Enhances iron absorption' },
            { name: 'Copper', icon: 'fa-coins', benefit: 'Helps iron metabolism' },
            { name: 'Vitamin A', icon: 'fa-sun', benefit: 'Supports iron utilization' }
        ],
        recommendedFoods: [
            { name: 'Red Meat', icon: 'fa-drumstick-bite', benefit: 'Highly absorbable heme iron' },
            { name: 'Spinach', icon: 'fa-leaf', benefit: 'Plant-based iron with vitamins' },
            { name: 'Liver', icon: 'fa-heart', benefit: 'Extremely rich in iron and B12' },
            { name: 'Lentils', icon: 'fa-seedling', benefit: 'Plant-based protein and iron' },
            { name: 'Fortified Cereals', icon: 'fa-bowl-rice', benefit: 'Added iron and vitamins' },
            { name: 'Beans', icon: 'fa-seedling', benefit: 'Good plant-based iron source' },
            { name: 'Dark Chocolate', icon: 'fa-cookie', benefit: 'Iron and mood-boosting compounds' },
            { name: 'Seafood', icon: 'fa-fish', benefit: 'Iron and B12 rich' }
        ],
        avoidFoods: [
            { name: 'Tea & Coffee', icon: 'fa-mug-hot' },
            { name: 'Dairy Products', icon: 'fa-cheese' },
            { name: 'Raw Soy Products', icon: 'fa-seedling' },
            { name: 'Alcohol', icon: 'fa-wine-glass' },
            { name: 'High-Fiber Foods', icon: 'fa-leaf' },
            { name: 'Calcium-Rich Foods', icon: 'fa-cheese' }
        ],
        mealPlan: {
            breakfast: 'Spinach omelet with fortified cereal + Orange juice + Lean beef sausage',
            lunch: 'Grilled chicken with lentils and steamed spinach + Mixed salad with citrus dressing',
            dinner: 'Baked salmon with quinoa and roasted vegetables + Dark chocolate for dessert',
            snacks: 'Fortified granola bar / Dried fruits / Lean beef jerky'
        },
        chartData: {
            labels: ['Iron', 'Vitamin B12', 'Folate', 'Vitamin C', 'Copper'],
            values: [35, 25, 20, 12, 8],
            colors: ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6']
        },
        insights: [
            { title: 'Iron Absorption', desc: 'Heme iron from animal sources is absorbed 2-3 times better than plant-based iron. Combine plant iron with vitamin C for better absorption.' },
            { title: 'Avoid Absorption Blockers', desc: 'Tannins in tea, calcium in dairy, and phytates in raw grains can reduce iron absorption. Take iron supplements on empty stomach.' },
            { title: 'B12 for Energy', desc: 'Vitamin B12 is essential for energy production. Deficiency can cause extreme fatigue. Animal products are the main sources.' }
        ]
    },
    obesity: {
        id: 'obesity',
        name: 'Obesity',
        icon: 'fa-weight-hanging',
        category: 'Metabolic',
        overview: 'Obesity is a complex disease characterized by excess body fat that increases the risk of other health problems including heart disease, diabetes, and certain cancers. It occurs when calorie intake consistently exceeds energy expenditure. A balanced diet, regular physical activity, and behavioral changes are key to sustainable weight management.',
        precautions: [
            { icon: 'fa-utensils', title: 'Calorie Control', desc: 'Create moderate caloric deficit' },
            { icon: 'fa-clock', title: 'Eat Mindfully', desc: 'Avoid distractions while eating' },
            { icon: 'fa-running', title: 'Increase Activity', desc: 'Aim for 150+ minutes exercise weekly' },
            { icon: 'fa-sleep', title: 'Quality Sleep', desc: '7-9 hours per night supports weight loss' },
            { icon: 'fa-stress', title: 'Manage Stress', desc: 'Emotional eating can hinder progress' },
            { icon: 'fa-chart-line', title: 'Track Progress', desc: 'Monitor food intake and weight' }
        ],
        nutrients: [
            { name: 'Protein', icon: 'fa-drumstick-bite', benefit: 'Maintains muscle, increases satiety' },
            { name: 'Fiber', icon: 'fa-leaf', benefit: 'Promotes fullness, supports digestion' },
            { name: 'Healthy Fats', icon: 'fa-avocado', benefit: 'Supports hormones and brain function' },
            { name: 'Complex Carbs', icon: 'fa-bowl-rice', benefit: 'Sustained energy without spikes' },
            { name: 'Water', icon: 'fa-glass-water', benefit: 'Supports metabolism and reduces appetite' },
            { name: 'Vitamin D', icon: 'fa-sun', benefit: 'Supports metabolism and muscle function' }
        ],
        recommendedFoods: [
            { name: 'Lean Proteins', icon: 'fa-drumstick-bite', benefit: 'Chicken, fish, tofu, legumes' },
            { name: 'Vegetables', icon: 'fa-leaf', benefit: 'Low calorie, high nutrients' },
            { name: 'Whole Grains', icon: 'fa-bowl-rice', benefit: 'Oats, quinoa, brown rice' },
            { name: 'Fruits', icon: 'fa-apple-alt', benefit: 'Natural sweetness with fiber' },
            { name: 'Nuts & Seeds', icon: 'fa-cookie', benefit: 'Healthy fats and protein' },
            { name: 'Greek Yogurt', icon: 'fa-ice-cream', benefit: 'High protein, probiotics' },
            { name: 'Avocado', icon: 'fa-avocado', benefit: 'Healthy monounsaturated fats' },
            { name: 'Green Tea', icon: 'fa-mug-hot', benefit: 'Boosts metabolism' }
        ],
        avoidFoods: [
            { name: 'Sugary Drinks', icon: 'fa-glass-whiskey' },
            { name: 'Processed Foods', icon: 'fa-box' },
            { name: 'Fast Food', icon: 'fa-hamburger' },
            { name: 'Refined Carbs', icon: 'fa-bread-slice' },
            { name: 'Alcohol', icon: 'fa-wine-glass' },
            { name: 'High-Fat Dairy', icon: 'fa-cheese' }
        ],
        mealPlan: {
            breakfast: 'Greek yogurt with berries and chia seeds + Whole grain toast with avocado',
            lunch: 'Grilled chicken salad with mixed greens and quinoa + Fresh fruit',
            dinner: 'Baked salmon with roasted vegetables and brown rice + Green tea',
            snacks: 'Apple with almond butter / Handful of mixed nuts / Hummus with veggies'
        },
        chartData: {
            labels: ['Protein', 'Fiber', 'Healthy Fats', 'Complex Carbs', 'Water'],
            values: [30, 25, 20, 15, 10],
            colors: ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#06b6d4']
        },
        insights: [
            { title: 'Protein Priority', desc: 'Protein has high thermic effect and promotes satiety. Include protein at every meal to feel fuller longer and preserve muscle mass.' },
            { title: 'Fiber is Your Friend', desc: 'High-fiber foods add bulk without calories, slow digestion, and feed beneficial gut bacteria. Aim for 25-30g daily.' },
            { title: 'Mindful Eating', desc: 'Eating slowly, without distractions, allows your brain to recognize fullness. It takes 20 minutes for the fullness signal to reach your brain.' }
        ]
    },
    arthritis: {
        id: 'arthritis',
        name: 'Arthritis',
        icon: 'fa-bone',
        category: 'Inflammatory',
        overview: 'Arthritis refers to inflammation of one or more joints, causing pain, stiffness, and swelling. The most common types are osteoarthritis and rheumatoid arthritis. While there is no cure, diet can help reduce inflammation, manage symptoms, and improve joint health.',
        precautions: [
            { icon: 'fa-running', title: 'Stay Active', desc: 'Low-impact exercise maintains joint flexibility' },
            { icon: 'fa-weight-hanging', title: 'Maintain Weight', desc: 'Excess weight stresses joints' },
            { icon: 'fa-leaf', title: 'Anti-Inflammatory Diet', desc: 'Focus on foods that reduce inflammation' },
            { icon: 'fa-pills', title: 'Take Medications', desc: 'Follow prescribed treatment plans' },
            { icon: 'fa-temperature-high', title: 'Joint Protection', desc: 'Use proper techniques to protect joints' },
            { icon: 'fa-user-md', title: 'Regular Check-ups', desc: 'Monitor disease progression' }
        ],
        nutrients: [
            { name: 'Omega-3', icon: 'fa-fish', benefit: 'Powerful anti-inflammatory properties' },
            { name: 'Vitamin C', icon: 'fa-lemon', benefit: 'Supports collagen and joint health' },
            { name: 'Vitamin D', icon: 'fa-sun', benefit: 'Essential for bone health' },
            { name: 'Antioxidants', icon: 'fa-shield-alt', benefit: 'Fights inflammation at cellular level' },
            { name: 'Glucosamine', icon: 'fa-capsules', benefit: 'Supports cartilage health' },
            { name: 'Curcumin', icon: 'fa-pepper-hot', benefit: 'Natural anti-inflammatory' }
        ],
        recommendedFoods: [
            { name: 'Fatty Fish', icon: 'fa-fish', benefit: 'Salmon, mackerel - rich in omega-3' },
            { name: 'Turmeric', icon: 'fa-pepper-hot', benefit: 'Contains curcumin, fights inflammation' },
            { name: 'Ginger', icon: 'fa-root', benefit: 'Natural anti-inflammatory' },
            { name: 'Berries', icon: 'fa-apple-alt', benefit: 'Antioxidants protect joints' },
            { name: 'Leafy Greens', icon: 'fa-leaf', benefit: 'Vitamins and minerals for joints' },
            { name: 'Nuts', icon: 'fa-cookie', benefit: 'Omega-3 and vitamin E' },
            { name: 'Olive Oil', icon: 'fa-glass-water', benefit: 'Anti-inflammatory compounds' },
            { name: 'Green Tea', icon: 'fa-mug-hot', benefit: 'Reduces inflammation' }
        ],
        avoidFoods: [
            { name: 'Processed Foods', icon: 'fa-box' },
            { name: 'Refined Sugars', icon: 'fa-cubes' },
            { name: 'Trans Fats', icon: 'fa-bacon' },
            { name: 'Red Meat', icon: 'fa-drumstick-bite' },
            { name: 'Alcohol', icon: 'fa-wine-glass' },
            { name: 'Salt', icon: 'fa-salt-shaker' }
        ],
        mealPlan: {
            breakfast: 'Oatmeal with blueberries and walnuts + Green tea with ginger',
            lunch: 'Grilled salmon salad with leafy greens and olive oil dressing',
            dinner: 'Turmeric chicken with quinoa and roasted vegetables + Green tea',
            snacks: 'Greek yogurt / Mixed nuts / Apple with almond butter'
        },
        chartData: {
            labels: ['Omega-3', 'Antioxidants', 'Vitamin C', 'Vitamin D', 'Curcumin'],
            values: [30, 25, 20, 15, 10],
            colors: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444']
        },
        insights: [
            { title: 'Omega-3 Power', desc: 'Omega-3 fatty acids from fatty fish can reduce joint stiffness and pain. Aim for 2-3 servings of fatty fish per week.' },
            { title: 'Nightshade Controversy', desc: 'Some people with arthritis find that nightshade vegetables (tomatoes, potatoes, eggplant) worsen symptoms. Try eliminating them to see if you improve.' },
            { title: 'Weight Matters', desc: 'Every pound of excess weight puts 4 pounds of pressure on knees. Losing weight can significantly reduce joint pain.' }
        ]
    },
    heartDisease: {
        id: 'heartDisease',
        name: 'Heart Disease',
        icon: 'fa-heart-pulse',
        category: 'Cardiovascular',
        overview: 'Heart disease refers to various conditions affecting the heart, including coronary artery disease, heart rhythm problems, and heart failures. Diet plays a crucial role in heart health, affecting cholesterol levels, blood pressure, and inflammation. A heart-healthy diet can significantly reduce the risk of heart attack and stroke.',
        precautions: [
            { icon: 'fa-utensils', title: 'Heart-Healthy Diet', desc: 'Focus on fruits, vegetables, and whole grains' },
            { icon: 'fa-running', title: 'Regular Exercise', desc: 'At least 150 minutes moderate activity weekly' },
            { icon: 'fa-salt-shaker', title: 'Limit Sodium', desc: 'Less than 2,300mg daily' },
            { icon: 'fa-ban', title: 'Quit Smoking', desc: 'Smoking damages blood vessels significantly' },
            { icon: 'fa-wine-glass', title: 'Limit Alcohol', desc: 'Moderate consumption only' },
            { icon: 'fa-stress', title: 'Manage Stress', desc: 'Practice relaxation techniques' }
        ],
        nutrients: [
            { name: 'Fiber', icon: 'fa-leaf', benefit: 'Lowers cholesterol levels' },
            { name: 'Omega-3', icon: 'fa-fish', benefit: 'Reduces heart rhythm problems' },
            { name: 'Potassium', icon: 'fa-banana', benefit: 'Helps control blood pressure' },
            { name: 'Antioxidants', icon: 'fa-shield-alt', benefit: 'Protects blood vessels' },
            { name: 'CoQ10', icon: 'fa-bolt', benefit: 'Supports heart muscle function' },
            { name: 'Magnesium', icon: 'fa-gem', benefit: 'Maintains healthy heart rhythm' }
        ],
        recommendedFoods: [
            { name: 'Oatmeal', icon: 'fa-bowl-rice', benefit: 'Lowers LDL cholesterol' },
            { name: 'Salmon', icon: 'fa-fish', benefit: 'Omega-3 rich' },
            { name: 'Berries', icon: 'fa-apple-alt', benefit: 'Antioxidants protect heart' },
            { name: 'Leafy Greens', icon: 'fa-leaf', benefit: 'Vitamins and fiber' },
            { name: 'Avocado', icon: 'fa-avocado', benefit: 'Heart-healthy fats' },
            { name: 'Nuts', icon: 'fa-cookie', benefit: 'Lowers cholesterol' },
            { name: 'Dark Chocolate', icon: 'fa-cookie', benefit: 'Flavonoids benefit heart' },
            { name: 'Green Tea', icon: 'fa-mug-hot', benefit: 'Antioxidants and compounds' }
        ],
        avoidFoods: [
            { name: 'Saturated Fats', icon: 'fa-bacon' },
            { name: 'Trans Fats', icon: 'fa-french-fries' },
            { name: 'Sodium', icon: 'fa-salt-shaker' },
            { name: 'Added Sugars', icon: 'fa-cubes' },
            { name: 'Processed Meats', icon: 'fa-bacon' },
            { name: 'Refined Carbs', icon: 'fa-bread-slice' }
        ],
        mealPlan: {
            breakfast: 'Oatmeal with berries and walnuts + Green tea',
            lunch: 'Grilled salmon with quinoa and mixed salad + Olive oil dressing',
            dinner: 'Baked chicken with roasted vegetables and brown rice + Dark chocolate',
            snacks: 'Apple with almond butter / Handful of mixed nuts / Greek yogurt'
        },
        chartData: {
            labels: ['Fiber', 'Omega-3', 'Potassium', 'Antioxidants', 'Magnesium'],
            values: [28, 25, 20, 15, 12],
            colors: ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899']
        },
        insights: [
            { title: 'Mediterranean Diet', desc: 'Studies show the Mediterranean diet reduces heart disease risk by 30%. It emphasizes olive oil, fish, vegetables, and whole grains.' },
            { title: 'Cholesterol Understanding', desc: 'HDL is "good" cholesterol that removes LDL from arteries. Exercise and healthy fats can boost HDL levels.' },
            { title: 'Blood Pressure Connection', desc: 'High blood pressure damages arteries and increases heart disease risk. The DASH diet is specifically designed to lower blood pressure.' }
        ]
    },
    thyroid: {
        id: 'thyroid',
        name: 'Thyroid Disorder',
        icon: 'fa-adjust',
        category: 'Endocrine',
        overview: 'The thyroid gland produces hormones that regulate metabolism, energy, and many body functions. Thyroid disorders include hypothyroidism (underactive thyroid) and hyperthyroidism (overactive thyroid). Diet can support thyroid function and help manage symptoms, though medication is often necessary.',
        precautions: [
            { icon: 'fa-pills', title: 'Take Medications', desc: 'Follow prescribed thyroid medication exactly' },
            { icon: 'fa-utensils', title: 'Balanced Diet', desc: 'Support overall thyroid function' },
            { icon: 'fa-sleep', title: 'Adequate Sleep', desc: '7-9 hours for hormone balance' },
            { icon: 'fa-stress', title: 'Manage Stress', desc: 'Stress worsens thyroid function' },
            { icon: 'fa-user-md', title: 'Regular Testing', desc: 'Monitor thyroid levels as recommended' },
            { icon: 'fa-iodine', title: 'Adequate Iodine', desc: 'Essential for thyroid hormone production' }
        ],
        nutrients: [
            { name: 'Iodine', icon: 'fa-droplet', benefit: 'Essential for thyroid hormone synthesis' },
            { name: 'Selenium', icon: 'fa-gem', benefit: 'Converts thyroid hormones' },
            { name: 'Zinc', icon: 'fa-shield-alt', benefit: 'Supports thyroid hormone production' },
            { name: 'Iron', icon: 'fa-gem', benefit: 'Needed for thyroid function' },
            { name: 'Vitamin D', icon: 'fa-sun', benefit: 'Supports immune function' },
            { name: 'B Vitamins', icon: 'fa-capsules', benefit: 'Energy metabolism support' }
        ],
        recommendedFoods: [
            { name: 'Seaweed', icon: 'fa-leaf', benefit: 'Highest natural iodine source' },
            { name: 'Fish', icon: 'fa-fish', benefit: 'Iodine and omega-3' },
            { name: 'Eggs', icon: 'fa-egg', benefit: 'Selenium and iodine' },
            { name: 'Brazil Nuts', icon: 'fa-cookie', benefit: 'High in selenium' },
            { name: 'Lean Meat', icon: 'fa-drumstick-bite', benefit: 'Zinc and iron' },
            { name: 'Dairy', icon: 'fa-cheese', benefit: 'Iodine and vitamin D' },
            { name: 'Fruits & Vegetables', icon: 'fa-apple-alt', benefit: 'Antioxidants and fiber' },
            { name: 'Legumes', icon: 'fa-seedling', benefit: 'Plant-based protein and zinc' }
        ],
        avoidFoods: [
            { name: 'Excessive Soy', icon: 'fa-seedling' },
            { name: 'Raw Cruciferous', icon: 'fa-leaf' },
            { name: 'Gluten', icon: 'fa-bread-slice' },
            { name: 'Processed Foods', icon: 'fa-box' },
            { name: 'Sugar', icon: 'fa-cubes' },
            { name: 'Caffeine', icon: 'fa-mug-hot' }
        ],
        mealPlan: {
            breakfast: 'Eggs with whole grain toast + Greek yogurt + Banana',
            lunch: 'Grilled chicken salad with mixed vegetables + Quinoa',
            dinner: 'Baked fish with brown rice and steamed vegetables + Mixed fruit',
            snacks: 'Brazil nuts / Apple with almond butter / Hummus with veggies'
        },
        chartData: {
            labels: ['Iodine', 'Selenium', 'Zinc', 'Iron', 'Vitamin D'],
            values: [30, 25, 20, 15, 10],
            colors: ['#06b6d4', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6']
        },
        insights: [
            { title: 'Iodine Balance', desc: 'Both too little and too much iodine can cause thyroid problems. Most people need about 150 mcg daily. Seaweed is very high in iodine.' },
            { title: 'Goitrogens', desc: 'Raw cruciferous vegetables can interfere with thyroid function when eaten in very large amounts. Cooking neutralizes these compounds.' },
            { title: 'Medication Timing', desc: 'Thyroid medications should be taken on empty stomach, 30-60 minutes before food or other supplements, especially calcium and iron.' }
        ]
    },
    kidneyDisease: {
        id: 'kidneyDisease',
        name: 'Kidney Disease',
        icon: 'fa-kidney',
        category: 'Renal',
        overview: 'Kidney disease occurs when the kidneys cannot filter waste and excess fluids from the blood properly. This can lead to waste buildup in the body. Diet management is crucial as it helps reduce waste buildup, decreases kidney workload, and prevents further damage.',
        precautions: [
            { icon: 'fa-salt-shaker', title: 'Limit Sodium', desc: 'Less than 2,300mg daily to control blood pressure' },
            { icon: 'fa-protein', title: 'Limit Protein', desc: 'Reduce protein intake to decrease kidney workload' },
            { icon: 'fa-banana', title: 'Watch Potassium', desc: 'Monitor potassium levels based on stage' },
            { icon: 'fa-glass-water', title: 'Control Fluids', desc: 'As recommended by your doctor' },
            { icon: 'fa-pills', title: 'Avoid NSAIDs', desc: 'These can damage kidneys further' },
            { icon: 'fa-user-md', title: 'Regular Monitoring', desc: 'Track kidney function regularly' }
        ],
        nutrients: [
            { name: 'Low Sodium', icon: 'fa-salt-shaker', benefit: 'Controls blood pressure and fluid' },
            { name: 'Quality Protein', icon: 'fa-drumstick-bite', benefit: 'Fish, eggs, lean poultry' },
            { name: 'Healthy Fats', icon: 'fa-avocado', benefit: 'Provides energy without burden' },
            { name: 'Limited Phosphorus', icon: 'fa-bone', benefit: 'Protects bones and blood vessels' },
            { name: 'Controlled Potassium', icon: 'fa-banana', benefit: 'Prevents heart rhythm issues' },
            { name: 'B Vitamins', icon: 'fa-capsules', benefit: 'Energy and red blood cell formation' }
        ],
        recommendedFoods: [
            { name: 'Cabbage', icon: 'fa-leaf', benefit: 'Low potassium, high vitamins' },
            { name: 'Bell Peppers', icon: 'fa-pepper-hot', benefit: 'Rich in vitamins, low in potassium' },
            { name: 'Blueberries', icon: 'fa-apple-alt', benefit: 'Antioxidants, kidney-friendly' },
            { name: 'Garlic', icon: 'fa-pepper-hot', benefit: 'Natural anti-inflammatory' },
            { name: 'Onions', icon: 'fa-leaf', benefit: 'Flavor without sodium' },
            { name: 'Cauliflower', icon: 'fa-flower', benefit: 'Low potassium, high in C and K' },
            { name: 'Apples', icon: 'fa-apple-alt', benefit: 'Fiber and anti-inflammatory' },
            { name: 'Fish', icon: 'fa-fish', benefit: 'High-quality protein and omega-3' }
        ],
        avoidFoods: [
            { name: 'High Sodium Foods', icon: 'fa-salt-shaker' },
            { name: 'High Potassium Foods', icon: 'fa-banana' },
            { name: 'High Phosphorus Foods', icon: 'fa-cheese' },
            { name: 'Processed Foods', icon: 'fa-box' },
            { name: 'Dark Colas', icon: 'fa-glass-whiskey' },
            { name: 'Packaged Meats', icon: 'fa-bacon' }
        ],
        mealPlan: {
            breakfast: 'Blueberry pancake (low sodium) + Egg whites + Fresh apple',
            lunch: 'Grilled chicken with cabbage stir-fry + White rice + Mixed vegetables',
            dinner: 'Baked fish with cauliflower mash + Green beans + Apple slices',
            snacks: 'Rice cakes with unsalted almond butter / Cranberry juice / Cucumber slices'
        },
        chartData: {
            labels: ['Low Sodium', 'Quality Protein', 'Healthy Fats', 'Limited Phosphorus', 'Controlled Potassium'],
            values: [30, 25, 20, 15, 10],
            colors: ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899']
        },
        insights: [
            { title: 'Sodium Impact', desc: 'Excess sodium causes fluid retention and raises blood pressure, damaging kidneys. Read labels and choose fresh foods over processed ones.' },
            { title: 'Protein Matters', desc: 'While protein is essential, excessive protein creates more waste for kidneys to filter. Work with a dietitian to determine your optimal intake.' },
            { title: 'Potassium Balance', desc: 'Both too much and too little potassium can cause heart rhythm problems. Monitor levels and adjust diet accordingly.' }
        ]
    }
};

// Health Tips Data
const healthTips = [
    {
        icon: 'fa-tint',
        title: 'Stay Hydrated',
        content: 'Drink at least 8 glasses of water daily. Proper hydration helps your body flush out toxins and maintains optimal organ function.'
    },
    {
        icon: 'fa-apple-alt',
        title: 'Eat the Rainbow',
        content: 'Include colorful fruits and vegetables in your diet. Different colors indicate different beneficial compounds and nutrients.'
    },
    {
        icon: 'fa-walking',
        title: 'Daily Movement',
        content: 'Aim for 10,000 steps daily. Regular physical activity improves circulation, boosts immunity, and maintains healthy weight.'
    },
    {
        icon: 'fa-moon',
        title: 'Quality Sleep',
        content: 'Get 7-9 hours of quality sleep each night. Sleep is when your body repairs itself and consolidates memories.'
    },
    {
        icon: 'fa-smile',
        title: 'Practice Gratitude',
        content: 'Taking time to appreciate positive aspects of life can reduce stress, improve sleep, and boost overall well-being.'
    },
    {
        icon: 'fa-leaf',
        title: 'Eat More Plants',
        content: 'Plant-based foods are rich in fiber, vitamins, and minerals while being lower in calories and unhealthy fats.'
    }
];

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { diseaseData, healthTips };
}

