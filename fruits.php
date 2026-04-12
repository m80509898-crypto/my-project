<?php require_once 'config.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style.css">
    <title>Fruits - Healthy Lifestyle</title>
</head>
<body>
<?php include 'includes/header.php'; ?>
<?php include 'includes/nav.php'; ?>

<div class="main">
    <div class="food">

        <div class="food-card">
            <div class="food-card-content">
                <h3>Apples</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Apples are a popular and healthy fruit enjoyed all over the world.
                    They are rich in fiber and vitamin C, which help
                    improve digestion and strengthen immunity.
                    Eating apples regularly supports heart health and helps control blood sugar levels.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Eat with the peel</li>
                        <li>Choose fresh apples</li>
                        <li>Avoid sweetened apple products</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>52 kcal</td><td>C</td></tr>
                    <tr><td>Protein</td><td>0.3 g</td><td>Potassium</td></tr>
                    <tr><td>Fat</td><td>0.2 g</td><td></td></tr>
                    <tr><td>Carbohydrates</td><td>14 g</td><td></td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="apple.jpg" alt="Apples">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Bananas</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Bananas are an excellent source of natural energy.
                    They are rich in potassium, which helps maintain healthy muscles and nerves.
                    Bananas are easy to eat and are perfect before or after exercise.
                    They also support digestion and improve mood.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Eat before exercise</li>
                        <li>Avoid overripe bananas</li>
                        <li>Pair with nuts</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>89 kcal</td><td>B6</td></tr>
                    <tr><td>Protein</td><td>1.1 g</td><td>Potassium</td></tr>
                    <tr><td>Fat</td><td>0.3 g</td><td>Magnesium</td></tr>
                    <tr><td>Carbohydrates</td><td>23 g</td><td></td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="banana.jpg" alt="Bananas">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Oranges</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Oranges are well known for their high vitamin C content.
                    They help boost the immune system and keep the body hydrated.
                    Oranges also support skin health and protect the body from infections.
                    Eating whole oranges is healthier than drinking orange juice.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Eat whole oranges instead of juice</li>
                        <li>Avoid added sugar</li>
                        <li>Consume fresh</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>47 kcal</td><td>C</td></tr>
                    <tr><td>Protein</td><td>0.9 g</td><td>Calcium</td></tr>
                    <tr><td>Fat</td><td>0.1 g</td><td>Folate</td></tr>
                    <tr><td>Carbohydrates</td><td>12 g</td><td>Magnesium</td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="orang.jpg" alt="Oranges">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Strawberries</h3>
                <h4>Description &amp; Importance</h4>
                <p>
                    Strawberries are delicious and nutritious fruits rich in antioxidants and vitamin C.
                    They help improve heart health and support the immune system.
                    Strawberries are low in calories and are a great addition to a healthy diet when eaten fresh.
                </p>
                <div class="tips-section">
                    <h4>Tips</h4>
                    <ul>
                        <li>Wash thoroughly</li>
                        <li>Eat fresh</li>
                        <li>Avoid added sugar</li>
                    </ul>
                </div>
                <table class="nutrition-table">
                    <tr><th colspan="2">Nutrition Facts (per 100g)</th><th>Vitamins</th></tr>
                    <tr><td>Calories</td><td>32 kcal</td><td>C</td></tr>
                    <tr><td>Protein</td><td>0.7 g</td><td>Manganese</td></tr>
                    <tr><td>Fat</td><td>0.3 g</td><td>Folate</td></tr>
                    <tr><td>Carbohydrates</td><td>7.7 g</td><td></td></tr>
                </table>
            </div>
            <div class="food-card-image">
                <img src="strawberrie.jpg" alt="Strawberries">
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
