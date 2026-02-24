<?php
    $is_front = is_front_page();
?>
    <footer class="l-footer">
        <!-- PC -->
        <div class="l-footer__inner u-pc-only">
            <div class="p-nav__footer">
                <ul class="p-nav__footer-list">
                    <li class="p-nav__footer-item"><a class="p-nav__footer-link" href="<?php echo $is_front ? '#works' : home_url('/#works'); ?>">Works</a></li>
                    <li class="p-nav__footer-item"><a class="p-nav__footer-link" href="<?php echo $is_front ? '#about' : home_url('/#about'); ?>">About</a></li>
                    <li class="p-nav__footer-item"><a class="p-nav__footer-link" href="<?php echo $is_front ? '#price' : home_url('/#price'); ?>">Price</a></li>
                    <li class="p-nav__footer-item"><a class="p-nav__footer-link" href="<?php echo $is_front ? '#contact' : home_url('/#contact'); ?>">Contact</a></li>
                </ul>
                <ul class="p-nav__footer-sns">
                    <li class="p-nav__footer-sns-item"><a href="https://www.instagram.com/p/DOpziEgESp0/" target="_blank" rel="noopener noreferrer"><img src="<?php echo get_template_directory_uri(); ?>/assets/img/instagram.webp" alt="Instagram" loading="lazy"></a></li>
                    <li class="p-nav__footer-sns-item"><a href="https://x.com/webtomaron" target="_blank" rel="noopener noreferrer"><img src="<?php echo get_template_directory_uri(); ?>/assets/img/x.webp" alt="X" loading="lazy"></a></li>
                </ul>
            </div>
            <div class="l-footer__logo-wrapper">
                <a class="l-footer__logo-text" href="portfolio/etc" target="_blank" rel="noopener noreferrer">特定商取引法に基づく表記</a>
                <a class="l-footer__logo" href="../portfolio/home"><img src="<?php echo get_template_directory_uri(); ?>/assets/img/footer-logo.webp" alt="Web to MaRoN" loading="lazy"></a>
            </div>
        </div>

        <!-- SP -->
        <div class="l-footer__inner u-sp-only">
            <a class="l-footer__logo" href="../portfolio/home"><img src="<?php echo get_template_directory_uri(); ?>/assets/img/footer-logo.webp" alt="Web to MaRoN" loading="lazy"></a>
            <div class="p-nav__footer">
                <ul class="p-nav__footer-list">
                    <li class="p-nav__footer-item"><a class="p-nav__footer-link" href="<?php echo $is_front ? '#works' : home_url('/#works'); ?>">Works</a></li>
                    <li class="p-nav__footer-item"><a class="p-nav__footer-link" href="<?php echo $is_front ? '#about' : home_url('/#about'); ?>">About</a></li>
                    <li class="p-nav__footer-item"><a class="p-nav__footer-link" href="<?php echo $is_front ? '#price' : home_url('/#price'); ?>">Price</a></li>
                    <li class="p-nav__footer-item"><a class="p-nav__footer-link" href="<?php echo $is_front ? '#contact' : home_url('/#contact'); ?>">Contact</a></li>
                </ul>
                <ul class="p-nav__footer-sns">
                    <li class="p-nav__footer-sns-item"><a href="https://www.instagram.com/p/DOpziEgESp0/" target="_blank" rel="noopener noreferrer"><img src="<?php echo get_template_directory_uri(); ?>/assets/img/instagram.webp" alt="Instagram" loading="lazy"></a></li>
                    <li class="p-nav__footer-sns-item"><a href="https://x.com/webtomaron" target="_blank" rel="noopener noreferrer"><img src="<?php echo get_template_directory_uri(); ?>/assets/img/x.webp" alt="X" loading="lazy"></a></li>
                </ul>
            </div>
            <a class="l-footer__logo-text" href="portfolio/etc" target="_blank" rel="noopener noreferrer">特定商取引法に基づく表記</a>
        </div>
        <p class="l-footer__copyright">&copy;Web to MaRoN</p>
    </footer>

    <?php wp_footer(); ?>
</body>
</html>