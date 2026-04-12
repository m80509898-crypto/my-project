<?php require_once 'config.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style.css">
    <title>Healthy Lifestyle - Home</title>
</head>
<body>
<?php include 'includes/header.php'; ?>
<?php include 'includes/nav.php'; ?>

<div class="main">
    <div class="food">

        <div class="food-card">
            <div class="food-card-content">
                <h3>Healthy Meats in a Healthy Diet</h3>
                <p>
                    Eating meat can be part of a healthy and balanced diet,
                    as long as you choose the right types, control portion sizes,
                    and use healthy cooking methods.
                    Meat provides important nutrients that support growth,
                    energy, and overall well-being.
                </p>
                <a href="meat.php" class="btn-category">Explore Meats</a>
            </div>
            <div class="food-card-image">
                <img src="meat.jpg" alt="Healthy Meats">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Fish in a Healthy Diet</h3>
                <p>
                    Fish is considered one of the healthiest protein sources and is highly
                    recommended in a balanced diet.
                    Fatty fish such as salmon, tuna, sardines,
                    and mackerel are rich in omega-3 fatty acids.
                </p>
                <a href="fish.php" class="btn-category">Explore Fish</a>
            </div>
            <div class="food-card-image">
                <img src="fish.jpg" alt="Healthy Fish">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Vegetables in a Healthy Diet</h3>
                <p>
                    Vegetables are a cornerstone of a healthy diet and play
                    a vital role in maintaining overall health.
                    They are low in calories and rich in essential nutrients such as vitamins,
                    minerals, and dietary fiber.
                </p>
                <a href="veg.php" class="btn-category">Explore Vegetables</a>
            </div>
            <div class="food-card-image">
                <img src="veg.jpg" alt="Healthy Vegetables">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Fruits in a Healthy Diet</h3>
                <p>
                    Fruits are naturally sweet, nutritious, and an essential
                    part of a balanced diet.
                    They provide important vitamins, minerals, antioxidants,
                    and natural sugars that supply the body with energy.
                </p>
                <a href="fruits.php" class="btn-category">Explore Fruits</a>
            </div>
            <div class="food-card-image">
                <img src="fruits.jpg" alt="Healthy Fruits">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Nuts in a Healthy Diet</h3>
                <p>
                    Nuts are small in size but extremely rich in nutrients.
                    They are an excellent source of healthy fats,
                    plant-based protein, fiber, vitamins, and minerals.
                    Almonds, walnuts, pistachios, and cashews are among the healthiest choices.
                </p>
                <a href="nuts.php" class="btn-category">Explore Nuts</a>
            </div>
            <div class="food-card-image">
                <img src="nuts.jpg" alt="Healthy Nuts">
            </div>
        </div>

        <div class="food-card">
            <div class="food-card-content">
                <h3>Healthy Salads in a Balanced Diet</h3>
                <p>
                    Salads are one of the healthiest meal options when prepared correctly.
                    A healthy salad usually includes fresh vegetables,
                    leafy greens, healthy fats, and a source of protein.
                </p>
                <a href="salads.php" class="btn-category">Explore Salads</a>
            </div>
            <div class="food-card-image">
                <img src="salats.jpg" alt="Healthy Salads">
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
        <br>
        <p>
            Eating healthy means consuming a balanced variety of foods that include fruits,
            vegetables, whole grains, lean proteins, and healthy fats.
        </p>
    </div>
</div>

<?php include 'includes/footer.php'; ?>
<script src="js/main.js"></script>
</body>
</html>
