<?php if (!isset($db)) require_once __DIR__ . '/../config.php'; ?>
<header class="hero-header">
    <div class="header-overlay">
        <h1>Welcome To Healthy Lifestyle</h1>
        <p class="header-tagline">Eat Well, Live Well, Be Well</p>
    </div>
    <div class="profil-menu">
        <?php if (isLoggedIn()): ?>
            <div class="user-icon"><?php echo strtoupper(substr($_SESSION['username'], 0, 1)); ?></div>
            <div class="dropdown">
                <span class="dropdown-name">Hello, <?php echo htmlspecialchars($_SESSION['username']); ?></span>
                <a href="diet-plan.php">My Diet Plan</a>
                <a href="logout.php">Log Out</a>
            </div>
        <?php else: ?>
            <div class="user-icon">?</div>
            <div class="dropdown">
                <a href="login.php">Log In</a>
                <a href="register.php">Register</a>
            </div>
        <?php endif; ?>
    </div>
</header>
