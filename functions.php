<?php

function enqueue_custom_scripts() {
    wp_enqueue_style('swiper-css', 'https://cdn.jsdelivr.net/npm/swiper@8/swiper-bundle.min.css', array(), '8.0.0');
    wp_enqueue_script('swiper-js', 'https://unpkg.com/swiper@8/swiper-bundle.min.js', array(), '8.0.0', true);
    wp_enqueue_style('aos-css', 'https://unpkg.com/aos@2.3.1/dist/aos.css', array(), '2.3.1');
    wp_enqueue_script('aos-js', 'https://unpkg.com/aos@2.3.1/dist/aos.js', array(), '2.3.1', true);
    wp_enqueue_style('ress', get_template_directory_uri() . '/assets/css/destyle.css', array(), null, 'all');
    wp_enqueue_style('style', get_template_directory_uri() . '/assets/css/style.css', array(), null, 'all');
    wp_enqueue_script('main-js', get_template_directory_uri() . '/assets/js/main.js', array('swiper-js'), null, true);
}

add_action('wp_enqueue_scripts', 'enqueue_custom_scripts');

// Contact Form 7で自動挿入されるPタグ、brタグを削除
add_filter('wpcf7_autop_or_not', 'wpcf7_autop_return_false');
function wpcf7_autop_return_false() {
    return false;
}

?>