<?php
require_once 'config.php';

$result = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $height = floatval($_POST['height'] ?? 0);
    $weight = floatval($_POST['weight'] ?? 0);
    $age = intval($_POST['age'] ?? 0);
    $gender = $_POST['gender'] ?? 'male';
    $activity = $_POST['activity'] ?? 'moderate';

    if ($height > 0 && $weight > 0 && $age > 0) {
        // Calculate BMI
        $height_m = $height / 100;
        $bmi = $weight / ($height_m * $height_m);

        // BMI Category
        if ($bmi < 18.5) {
            $bmi_category = 'Underweight';
            $bmi_class = 'bmi-underweight';
        } elseif ($bmi < 25) {
            $bmi_category = 'Normal Weight';
            $bmi_class = 'bmi-normal';
        } elseif ($bmi < 30) {
            $bmi_category = 'Overweight';
            $bmi_class = 'bmi-overweight';
        } else {
            $bmi_category = 'Obese';
            $bmi_class = 'bmi-obese';
        }

        // Calculate BMR using Mifflin-St Jeor Equation
        if ($gender === 'male') {
            $bmr = 10 * $weight + 6.25 * $height - 5 * $age + 5;
        } else {
            $bmr = 10 * $weight + 6.25 * $height - 5 * $age - 161;
        }

        // Apply activity multiplier
        $activity_multipliers = [
            'sedentary' => 1.2,
            'light' => 1.375,
            'moderate' => 1.55,
            'active' => 1.725,
            'very_active' => 1.9
        ];

        $multiplier = $activity_multipliers[$activity] ?? 1.55;
        $daily_calories = round($bmr * $multiplier);

        // Generate meal plan based on BMI and calories
        if ($bmi < 18.5) {
            // Underweight: higher calorie plan
            $target_calories = $daily_calories + 500;
            $plan_type = 'Weight Gain Plan';
            $meals = [
                [
                    'name' => 'Breakfast (7:00 - 8:00 AM)',
                    'items' => 'Oatmeal with banana and honey, 2 boiled eggs, a glass of whole milk, and a handful of almonds.',
                    'calories' => round($target_calories * 0.30)
                ],
                [
                    'name' => 'Morning Snack (10:00 AM)',
                    'items' => 'Greek yogurt with mixed nuts and dried fruits, or a peanut butter sandwich on whole wheat bread.',
                    'calories' => round($target_calories * 0.10)
                ],
                [
                    'name' => 'Lunch (1:00 - 2:00 PM)',
                    'items' => 'Grilled chicken breast with brown rice and steamed vegetables. Add olive oil dressing to your salad for extra healthy calories.',
                    'calories' => round($target_calories * 0.30)
                ],
                [
                    'name' => 'Afternoon Snack (4:00 PM)',
                    'items' => 'Smoothie with banana, milk, oats, and a tablespoon of peanut butter. Or a handful of cashews with fresh fruit.',
                    'calories' => round($target_calories * 0.10)
                ],
                [
                    'name' => 'Dinner (7:00 - 8:00 PM)',
                    'items' => 'Grilled salmon with sweet potato and a fresh vegetable salad. Include avocado for healthy fats.',
                    'calories' => round($target_calories * 0.20)
                ]
            ];
        } elseif ($bmi < 25) {
            // Normal weight: maintenance plan
            $target_calories = $daily_calories;
            $plan_type = 'Maintenance Plan';
            $meals = [
                [
                    'name' => 'Breakfast (7:00 - 8:00 AM)',
                    'items' => 'Whole wheat toast with avocado and a poached egg. Fresh orange juice or green tea. A small bowl of mixed fruits.',
                    'calories' => round($target_calories * 0.25)
                ],
                [
                    'name' => 'Morning Snack (10:00 AM)',
                    'items' => 'A handful of almonds or walnuts with an apple or a small yogurt.',
                    'calories' => round($target_calories * 0.10)
                ],
                [
                    'name' => 'Lunch (1:00 - 2:00 PM)',
                    'items' => 'Grilled chicken salad with mixed greens, tomatoes, cucumbers, and olive oil dressing. Serve with a portion of brown rice or quinoa.',
                    'calories' => round($target_calories * 0.30)
                ],
                [
                    'name' => 'Afternoon Snack (4:00 PM)',
                    'items' => 'Carrot and cucumber sticks with hummus, or a small fruit smoothie.',
                    'calories' => round($target_calories * 0.10)
                ],
                [
                    'name' => 'Dinner (7:00 - 8:00 PM)',
                    'items' => 'Baked white fish with steamed broccoli and a small baked potato. Finish with a light vegetable soup.',
                    'calories' => round($target_calories * 0.25)
                ]
            ];
        } elseif ($bmi < 30) {
            // Overweight: weight loss plan
            $target_calories = $daily_calories - 500;
            $plan_type = 'Weight Loss Plan';
            $meals = [
                [
                    'name' => 'Breakfast (7:00 - 8:00 AM)',
                    'items' => '2 boiled eggs with a slice of whole wheat toast. A cup of green tea and half a grapefruit.',
                    'calories' => round($target_calories * 0.25)
                ],
                [
                    'name' => 'Morning Snack (10:00 AM)',
                    'items' => 'A small apple or 10 raw almonds. Herbal tea without sugar.',
                    'calories' => round($target_calories * 0.10)
                ],
                [
                    'name' => 'Lunch (1:00 - 2:00 PM)',
                    'items' => 'Grilled chicken breast with a large mixed salad (lettuce, spinach, tomatoes, cucumber) with lemon and olive oil dressing. No bread.',
                    'calories' => round($target_calories * 0.35)
                ],
                [
                    'name' => 'Afternoon Snack (4:00 PM)',
                    'items' => 'Cucumber slices with a tablespoon of low-fat yogurt, or a small handful of pistachios.',
                    'calories' => round($target_calories * 0.10)
                ],
                [
                    'name' => 'Dinner (6:00 - 7:00 PM)',
                    'items' => 'Grilled tuna with steamed zucchini and spinach. Avoid heavy carbs at dinner. Drink water or herbal tea.',
                    'calories' => round($target_calories * 0.20)
                ]
            ];
        } else {
            // Obese: strict weight loss plan
            $target_calories = $daily_calories - 750;
            if ($target_calories < 1200) $target_calories = 1200;
            $plan_type = 'Healthy Weight Loss Plan';
            $meals = [
                [
                    'name' => 'Breakfast (7:00 - 8:00 AM)',
                    'items' => '1 boiled egg with a small portion of oatmeal made with water. Green tea without sugar. A few slices of cucumber.',
                    'calories' => round($target_calories * 0.25)
                ],
                [
                    'name' => 'Morning Snack (10:00 AM)',
                    'items' => 'A small apple or a cup of unsweetened herbal tea with 5 almonds.',
                    'calories' => round($target_calories * 0.10)
                ],
                [
                    'name' => 'Lunch (12:00 - 1:00 PM)',
                    'items' => 'Grilled skinless chicken breast with steamed broccoli and a fresh vegetable salad with lemon dressing. No rice or bread.',
                    'calories' => round($target_calories * 0.35)
                ],
                [
                    'name' => 'Afternoon Snack (3:00 PM)',
                    'items' => 'Celery sticks or cucumber with a small amount of hummus.',
                    'calories' => round($target_calories * 0.10)
                ],
                [
                    'name' => 'Dinner (6:00 PM)',
                    'items' => 'Vegetable soup (spinach, zucchini, carrots) with a small piece of grilled fish. Drink plenty of water throughout the day.',
                    'calories' => round($target_calories * 0.20)
                ]
            ];
        }

        $result = [
            'bmi' => round($bmi, 1),
            'bmi_category' => $bmi_category,
            'bmi_class' => $bmi_class,
            'daily_calories' => $daily_calories,
            'target_calories' => $target_calories,
            'plan_type' => $plan_type,
            'meals' => $meals
        ];
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style.css">
    <title>Diet Plan Generator - Healthy Lifestyle</title>
</head>
<body>
<?php include 'includes/header.php'; ?>
<?php include 'includes/nav.php'; ?>

<div class="diet-container">
    <div class="diet-form-box">
        <h2>Personal Diet Plan Generator</h2>
        <p class="subtitle">Enter your details to get a personalized healthy eating plan</p>

        <form action="diet-plan.php" method="POST" id="dietForm">
            <div class="form-row">
                <div class="form-group">
                    <label for="height">Height (cm)</label>
                    <input type="number" id="height" name="height" placeholder="e.g. 170" 
                           min="50" max="250" step="0.1" required
                           value="<?php echo htmlspecialchars($_POST['height'] ?? ''); ?>">
                </div>
                <div class="form-group">
                    <label for="weight">Weight (kg)</label>
                    <input type="number" id="weight" name="weight" placeholder="e.g. 70" 
                           min="20" max="300" step="0.1" required
                           value="<?php echo htmlspecialchars($_POST['weight'] ?? ''); ?>">
                </div>
                <div class="form-group">
                    <label for="age">Age (years)</label>
                    <input type="number" id="age" name="age" placeholder="e.g. 25" 
                           min="10" max="120" required
                           value="<?php echo htmlspecialchars($_POST['age'] ?? ''); ?>">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="gender">Gender</label>
                    <select id="gender" name="gender" required>
                        <option value="male" <?php echo (($_POST['gender'] ?? '') === 'male') ? 'selected' : ''; ?>>Male</option>
                        <option value="female" <?php echo (($_POST['gender'] ?? '') === 'female') ? 'selected' : ''; ?>>Female</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="activity">Activity Level</label>
                    <select id="activity" name="activity" required>
                        <option value="sedentary" <?php echo (($_POST['activity'] ?? '') === 'sedentary') ? 'selected' : ''; ?>>Sedentary (little or no exercise)</option>
                        <option value="light" <?php echo (($_POST['activity'] ?? '') === 'light') ? 'selected' : ''; ?>>Light (exercise 1-3 days/week)</option>
                        <option value="moderate" <?php echo (($_POST['activity'] ?? 'moderate') === 'moderate') ? 'selected' : ''; ?>>Moderate (exercise 3-5 days/week)</option>
                        <option value="active" <?php echo (($_POST['activity'] ?? '') === 'active') ? 'selected' : ''; ?>>Active (exercise 6-7 days/week)</option>
                        <option value="very_active" <?php echo (($_POST['activity'] ?? '') === 'very_active') ? 'selected' : ''; ?>>Very Active (hard exercise daily)</option>
                    </select>
                </div>
            </div>
            <button type="submit" class="btn-submit">Generate My Diet Plan</button>
        </form>
    </div>

    <?php if ($result): ?>
    <div class="diet-results">
        <h2>Your Personalized Diet Plan</h2>

        <div class="bmi-display">
            <div>
                <div class="bmi-number"><?php echo $result['bmi']; ?></div>
                <div>BMI Score</div>
            </div>
            <div>
                <div class="bmi-category <?php echo $result['bmi_class']; ?>">
                    <?php echo $result['bmi_category']; ?>
                </div>
                <div style="color: #777; font-size: 0.85rem; margin-top: 4px;">
                    Based on your height and weight
                </div>
            </div>
        </div>

        <div class="calorie-info">
            <h3>Your Daily Calorie Needs</h3>
            <div class="calorie-number"><?php echo number_format($result['daily_calories']); ?> kcal</div>
            <p style="margin-top: 6px; font-size: 0.9rem;">
                Target for <?php echo $result['plan_type']; ?>: 
                <strong><?php echo number_format($result['target_calories']); ?> kcal/day</strong>
            </p>
        </div>

        <div class="meal-plan">
            <h3><?php echo $result['plan_type']; ?> - Daily Meal Schedule</h3>
            
            <?php foreach ($result['meals'] as $meal): ?>
            <div class="meal-card">
                <h4><?php echo htmlspecialchars($meal['name']); ?></h4>
                <p><?php echo htmlspecialchars($meal['items']); ?></p>
                <span class="meal-calories">~<?php echo $meal['calories']; ?> kcal</span>
            </div>
            <?php endforeach; ?>
        </div>

        <div style="margin-top: 24px; padding: 16px; background: #f9f5f7; border-radius: 8px; font-size: 0.88rem; color: #666;">
            <strong>Disclaimer:</strong> This diet plan is a general guideline based on standard nutritional formulas. 
            For personalized medical or dietary advice, please consult a healthcare professional or registered dietitian.
        </div>
    </div>
    <?php endif; ?>
</div>

<?php include 'includes/footer.php'; ?>
<script src="js/main.js"></script>
</body>
</html>
