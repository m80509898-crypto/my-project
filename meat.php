<?php require_once 'config.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style.css">
    <title>Meats - Healthy Lifestyle</title>
</head>
<body>
<?php include 'includes/header.php'; ?>
<?php include 'includes/nav.php'; ?>

<div class="main">
    <div class="food">

        <div class="food-card">
            <div class="food-card-content">
                <h3>Lean Beef (Grilled or Boiled)</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Lean beef is an excellent source of high-quality protein and essential micronutrients.
                    It is especially important for people who suffer from low energy levels or iron deficiency.
                    Lean beef supports muscle strength, improves physical performance,
                    and plays a vital role in red blood cell formation due to its high iron and vitamin B12 content.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Choose cuts labeled "lean" or "low fat"</li>
                        <li>Avoid frying; grilling or boiling is healthier</li>
                        <li>Consume in moderation (2-3 times per week)</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>170-180 kcal</td><td>B12</td></tr>
                    <tr><td>Protein</td><td>26 g</td><td>Iron</td></tr>
                    <tr><td>Fat</td><td>7 g</td><td>Zinc</td></tr>
                    <tr><td>Carbohydrates</td><td>0 g</td><td>Phosphorus</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="beef.jpg" alt="Lean Beef">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Rabbit Meat</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Rabbit meat is one of the leanest and healthiest types of meat.
                    It is rich in protein while being very low in fat and cholesterol.
                    This makes it a perfect choice for heart-healthy diets and weight-loss plans.
                    Rabbit meat is also gentle on the digestive system.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Best cooked by boiling or baking</li>
                        <li>Avoid adding excess fats during cooking</li>
                        <li>Suitable for frequent consumption</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>135 kcal</td><td>B12</td></tr>
                    <tr><td>Protein</td><td>29 g</td><td>Potassium</td></tr>
                    <tr><td>Fat</td><td>3 g</td><td>Selenium</td></tr>
                    <tr><td>Carbohydrates</td><td>0 g</td><td>Phosphorus</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="rabbit.jpg" alt="Rabbit Meat">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Pigeon Meat (Skinless, Cooked)</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Pigeon meat is a nutrient-dense protein source traditionally
                    valued for its strength-boosting properties.
                    It contains a good balance of protein and healthy
                    fats and is particularly beneficial for individuals recovering from weakness or fatigue.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Always remove skin</li>
                        <li>Avoid stuffing to control calories</li>
                        <li>Consume occasionally</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>190-200 kcal</td><td>B12</td></tr>
                    <tr><td>Protein</td><td>28 g</td><td>Iron</td></tr>
                    <tr><td>Fat</td><td>8-9 g</td><td>Zinc</td></tr>
                    <tr><td>Carbohydrates</td><td>0 g</td><td>Selenium</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="pigeon.jpg" alt="Pigeon Meat">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Duck Meat (Skinless)</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Duck meat is richer in fat compared to other poultry,
                    making it a high-energy food.
                    While it provides valuable nutrients,
                    it should be consumed in moderation, especially in calorie-controlled diets.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Always remove skin</li>
                        <li>Limit consumption in weight-loss diets</li>
                        <li>Best eaten occasionally</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>200-210 kcal</td><td>B12</td></tr>
                    <tr><td>Protein</td><td>23 g</td><td>B3</td></tr>
                    <tr><td>Fat</td><td>11-13 g</td><td>Iron</td></tr>
                    <tr><td>Carbohydrates</td><td>0 g</td><td>Zinc</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="duck.jpg" alt="Duck Meat">
            </div>
        </div>

    </div>

    <div class="hipp">
        <h3>Healthy Food</h3>
        <p>
            Healthy food plays a vital role in maintaining both physical and mental well-being.
            It is not just about eating to satisfy hunger, but about nourishing the body with
            essential nutrients that help it function properly.
            A healthy diet provides the energy needed for daily activities,
            supports the immune system, improves concentration,
            and reduces the risk of chronic diseases.
        </p>
    </div>
</div>

<?php include 'includes/footer.php'; ?>
<script src="js/main.js"></script>
</body>
</html>
