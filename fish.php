<?php require_once 'config.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style.css">
    <title>Fish - Healthy Lifestyle</title>
</head>
<body>
<?php include 'includes/header.php'; ?>
<?php include 'includes/nav.php'; ?>

<div class="main">
    <div class="food">

        <div class="food-card">
            <div class="food-card-content">
                <h3>White Fish (Sea Bass / Sea Bream - Grilled)</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    White fish is a light, lean source of protein that is easy
                    to digest and low in calories.
                    It is ideal for people following weight-loss diets or those
                    who want a healthy protein source without excess fat.
                    White fish supports muscle maintenance while keeping the digestive system comfortable.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Best grilled or baked</li>
                        <li>Avoid frying</li>
                        <li>Season with lemon and herbs instead of butter</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>120 kcal</td><td>B12</td></tr>
                    <tr><td>Protein</td><td>24 g</td><td>B6</td></tr>
                    <tr><td>Fat</td><td>2 g</td><td>Phosphorus</td></tr>
                    <tr><td>Carbohydrates</td><td>0 g</td><td>Selenium</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="white fish.jpg" alt="White Fish">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Salmon</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Salmon is a fatty fish rich in healthy omega-3 fatty acids.
                    It plays an important role in heart health, brain function,
                    and inflammation reduction. Salmon is highly nutritious
                    and suitable for balanced diets, even during
                    weight loss when eaten in controlled portions.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Eat 1-2 times per week</li>
                        <li>Grill or bake for best results</li>
                        <li>Avoid creamy sauces</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>208 kcal</td><td>B12</td></tr>
                    <tr><td>Protein</td><td>20 g</td><td>Omega-3</td></tr>
                    <tr><td>Fat</td><td>13 g</td><td>Selenium</td></tr>
                    <tr><td>Carbohydrates</td><td>0 g</td><td>Potassium</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="salmons.jpg" alt="Salmon">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Tuna</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Tuna is a high-protein, low-fat fish commonly used in healthy meals.
                    It helps meet daily protein needs and supports muscle recovery.
                    Tuna is convenient, affordable, and effective for weight management.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Choose tuna in water, not oil</li>
                        <li>Limit to 2-3 times per week</li>
                        <li>Combine with vegetables, not mayonnaise</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>130 kcal</td><td>B12</td></tr>
                    <tr><td>Protein</td><td>29 g</td><td>B3</td></tr>
                    <tr><td>Fat</td><td>1 g</td><td>Phosphorus</td></tr>
                    <tr><td>Carbohydrates</td><td>0 g</td><td>Selenium</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="tuna.jpg" alt="Tuna">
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
