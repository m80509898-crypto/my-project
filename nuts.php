<?php require_once 'config.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style.css">
    <title>Nuts - Healthy Lifestyle</title>
</head>
<body>
<?php include 'includes/header.php'; ?>
<?php include 'includes/nav.php'; ?>

<div class="main">
    <div class="food">

        <div class="food-card">
            <div class="food-card-content">
                <h3>Almonds</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Almonds are a nutrient-dense food rich in healthy fats, protein, and antioxidants.
                    They play an important role in heart health, blood sugar control,
                    and providing sustained energy.
                    Almonds are especially beneficial in balanced and weight-management diets when consumed in moderation.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Limit portion size (20-30 g per day)</li>
                        <li>Choose raw or dry-roasted almonds</li>
                        <li>Avoid salted or sugar-coated types</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>579 kcal</td><td>E</td></tr>
                    <tr><td>Protein</td><td>21 g</td><td>Calcium</td></tr>
                    <tr><td>Fat</td><td>50 g</td><td>Potassium</td></tr>
                    <tr><td>Carbohydrates</td><td>22 g</td><td>Magnesium</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="almonds.jpg" alt="Almonds">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Walnuts</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Walnuts are one of the best plant sources of omega-3 fatty acids.
                    They are essential for brain health, heart protection,
                    and reducing inflammation.
                    Walnuts are highly beneficial for mental focus and cognitive function.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Eat a small handful daily</li>
                        <li>Best consumed raw</li>
                        <li>Store in airtight containers</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>654 kcal</td><td>E</td></tr>
                    <tr><td>Protein</td><td>15 g</td><td>Omega-3</td></tr>
                    <tr><td>Fat</td><td>65 g</td><td>Phosphorus</td></tr>
                    <tr><td>Carbohydrates</td><td>14 g</td><td>Magnesium</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="walnuts.jpg" alt="Walnuts">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Pistachios</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Pistachios provide a good balance of protein, fiber, and healthy fats.
                    They support heart health, digestion,
                    and weight control due to their high satiety effect.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Choose unsalted pistachios</li>
                        <li>Control portions carefully</li>
                        <li>Ideal as a healthy snack</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>562 kcal</td><td>B6</td></tr>
                    <tr><td>Protein</td><td>20 g</td><td>Phosphorus</td></tr>
                    <tr><td>Fat</td><td>45 g</td><td>Potassium</td></tr>
                    <tr><td>Carbohydrates</td><td>28 g</td><td>Magnesium</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="pistachios.jpg" alt="Pistachios">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Cashews</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Cashews are rich in healthy fats and essential minerals.
                    They support bone health, energy production, and immune function.
                    Despite being nutritious, they are calorie-dense
                    and should be consumed in moderation.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Consume in small portions</li>
                        <li>Avoid flavored or fried cashews</li>
                        <li>Pair with fruit or yogurt</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>553 kcal</td><td>B6</td></tr>
                    <tr><td>Protein</td><td>18 g</td><td>Zinc</td></tr>
                    <tr><td>Fat</td><td>44 g</td><td>Iron</td></tr>
                    <tr><td>Carbohydrates</td><td>30 g</td><td>Magnesium</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="cashews.jpg" alt="Cashews">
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
