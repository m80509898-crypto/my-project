<?php require_once 'config.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style.css">
    <title>Vegetables - Healthy Lifestyle</title>
</head>
<body>
<?php include 'includes/header.php'; ?>
<?php include 'includes/nav.php'; ?>

<div class="main">
    <div class="food">

        <div class="food-card">
            <div class="food-card-content">
                <h3>Broccoli</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Broccoli is a nutrient-dense vegetable that is very
                    low in calories and high in fiber.
                    It plays an important role in supporting the immune system
                    and improving digestion. Broccoli is also rich in antioxidants,
                    which help protect the body from chronic diseases.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Steam or lightly boil to preserve nutrients</li>
                        <li>Avoid overcooking</li>
                        <li>Combine with protein-rich meals</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>34 kcal</td><td>C</td></tr>
                    <tr><td>Protein</td><td>2.8 g</td><td>K</td></tr>
                    <tr><td>Fat</td><td>0.4 g</td><td>A</td></tr>
                    <tr><td>Carbohydrates</td><td>7 g</td><td>Folate</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="broccli.jpg" alt="Broccoli">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Zucchini</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Zucchini is a light vegetable with high water content,
                    making it ideal for hydration and weight loss.
                    It supports digestion and adds volume to meals without adding many calories.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Best grilled or lightly sauteed</li>
                        <li>Can replace pasta in low-carb meals</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>17 kcal</td><td>C</td></tr>
                    <tr><td>Protein</td><td>1.2 g</td><td>B6</td></tr>
                    <tr><td>Fat</td><td>0.3 g</td><td>Potassium</td></tr>
                    <tr><td>Carbohydrates</td><td>3 g</td><td>Magnesium</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="zucchini.jpg" alt="Zucchini">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Spinach</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Spinach is a highly nutritious leafy green vegetable rich in iron and antioxidants.
                    It supports blood health, energy production, and overall vitality.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Eat raw or lightly cooked</li>
                        <li>Pair with vitamin C sources to enhance iron absorption</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>23 kcal</td><td>K</td></tr>
                    <tr><td>Protein</td><td>2.9 g</td><td>A</td></tr>
                    <tr><td>Fat</td><td>0.4 g</td><td>Folate</td></tr>
                    <tr><td>Carbohydrates</td><td>3 g</td><td>Magnesium</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="spinach.jpg" alt="Spinach">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Cucumber</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Cucumber is a refreshing vegetable with very high water content.
                    It helps keep the body hydrated and supports
                    digestion while being extremely low in calories.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Best eaten raw</li>
                        <li>Ideal for salads and snacks</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>16 kcal</td><td>K</td></tr>
                    <tr><td>Protein</td><td>0.8 g</td><td>B6</td></tr>
                    <tr><td>Fat</td><td>0.1 g</td><td>Potassium</td></tr>
                    <tr><td>Carbohydrates</td><td>3 g</td><td>Magnesium</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="cucumber.jpg" alt="Cucumber">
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
