<nav>
    <ul>
        <li><a href="index.php">Home</a></li>
        <li><a href="meat.php">Meats</a></li>
        <li><a href="fish.php">Fish</a></li>
        <li><a href="veg.php">Vegetables</a></li>
        <li><a href="fruits.php">Fruits</a></li>
        <li><a href="nuts.php">Nuts</a></li>
        <li><a href="salads.php">Salads</a></li>
        <li><a href="diet-plan.php">Diet Plan</a></li>
        <?php if (isLoggedIn()): ?>
            <li><a href="logout.php">Log Out</a></li>
        <?php else: ?>
            <li><a href="login.php">Log In</a></li>
        <?php endif; ?>
    </ul>
</nav>
