<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>福岡・大野城市のWeb制作【web to maron】｜医療分野に特化した丁寧なサイト制作</title>
    <meta name="description" content="医療・歯科・整体など医療系に特化したWeb制作なら「web to maron」へ。福岡県大野城市を拠点に、夫婦でデザインとコーディングを行い、清潔感と信頼感のあるサイトを制作します。">
    <!-- twitter -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="福岡・大野城市のWeb制作【web to maron】｜医療分野に特化した丁寧なサイト制作">
    <meta name="twitter:description" content="医療・歯科・整体など医療系に特化したWeb制作なら「web to maron」へ。福岡県大野城市を拠点に、夫婦でデザインとコーディングを行い、清潔感と信頼感のあるサイトを制作します。">
    <meta name="twitter:image" content="https://web-to-maron.com/portfolio/assets/img/ogp-img.webp">
    <meta name="twitter:site" content="@e_1a">
    <meta name="twitter:creator" content="@e_1a">
    <!-- ogp -->
    <meta property="og:title" content="福岡・大野城市のWeb制作【web to maron】｜医療分野に特化した丁寧なサイト制作">
    <meta property="og:description" content="医療・歯科・整体など医療系に特化したWeb制作なら「web to maron」へ。福岡県大野城市を拠点に、夫婦でデザインとコーディングを行い、清潔感と信頼感のあるサイトを制作します。">
    <meta property="og:image" content="https://web-to-maron.com/portfolio/assets/img/ogp-img.webp">
    <meta property="og:url" content="https://web-to-maron.com/portfolio/">
    <meta property="og:site_name" content="福岡・大野城市のWeb制作【web to maron】｜医療分野に特化した丁寧なサイト制作">
    <meta property="og:type" content="website">
    <!-- favicon -->
    <link rel="icon" href="<?php echo get_template_directory_uri(); ?>/assets/img/favicon.ico" sizes="any">
    <link rel="icon" type="image/png" href="<?php echo get_template_directory_uri(); ?>/assets/img/favicon.png" sizes="48x48">
    <!-- font -->
    <link rel="stylesheet" href="https://use.typekit.net/txk4rwd.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Liu+Jian+Mao+Cao&family=Noto+Sans+JP:wght@100..900&family=Zen+Maru+Gothic:wght@300;400;500;700;900&display=swap" rel="stylesheet">
    <?php wp_head(); ?>
</head>
<body>

    <?php
        $is_front = is_front_page();
    ?>
    <!-- header -->
    <header id="header" class="l-header">
        <div class="l-header__inner">
            <h1 class="l-header__logo">
                <a href="../portfolio/home">
                    <img src="<?php echo get_template_directory_uri(); ?>/assets/img/logo.webp" alt="Web to MaRoN" loading="lazy">
                </a>
            </h1>

            <!-- PCナビゲーション -->
            <nav class="p-nav-pc">
                <ul class="p-nav-pc__sns">
                    <li class="p-nav-pc__sns-item"><a href="https://www.instagram.com/p/DOpziEgESp0/" target="_blank" rel="noopener noreferrer"><img src="<?php echo get_template_directory_uri(); ?>/assets/img/instagram.webp" alt="Instagram" loading="lazy"></a></li>
                    <li class="p-nav-pc__sns-item"><a href="https://x.com/webtomaron" target="_blank" rel="noopener noreferrer"><img src="<?php echo get_template_directory_uri(); ?>/assets/img/x.webp" alt="X" loading="lazy"></a></li>
                </ul>
                <ul class="p-nav-pc__list">
                    <li class="p-nav-pc__item"><a href="<?php echo $is_front ? '#works' : home_url('/#works'); ?>">Works</a></li>
                    <li class="p-nav-pc__item"><a href="<?php echo $is_front ? '#about' : home_url('/#about'); ?>">About</a></li>
                    <li class="p-nav-pc__item"><a href="<?php echo $is_front ? '#price' : home_url('/#price'); ?>">Price</a></li>
                    <li class="p-nav-pc__item"><a href="<?php echo $is_front ? '#contact' : home_url('/#contact'); ?>">Contact</a></li>
                </ul>
            </nav>

            <!-- SPナビゲーション -->
            <nav class="p-nav-sp">
                <ul class="p-nav-sp__list">
                    <li class="p-nav-sp__item"><a href="<?php echo $is_front ? '#works' : home_url('/#works'); ?>">Works</a></li>
                    <li class="p-nav-sp__item"><a href="<?php echo $is_front ? '#about' : home_url('/#about'); ?>">About</a></li>
                    <li class="p-nav-sp__item"><a href="<?php echo $is_front ? '#price' : home_url('/#price'); ?>">Price</a></li>
                    <li class="p-nav-sp__item"><a href="<?php echo $is_front ? '#contact' : home_url('/#contact'); ?>">Contact</a></li>
                </ul>
                <ul class="p-nav-pc__sns">
                    <li class="p-nav-sp__sns-item"><a href="https://www.instagram.com/p/DOpziEgESp0/" target="_blank" rel="noopener noreferrer"><img src="<?php echo get_template_directory_uri(); ?>/assets/img/instagram.webp" alt="Instagram" loading="lazy"></a></li>
                    <li class="p-nav-sp__sns-item"><a href="https://x.com/webtomaron" target="_blank" rel="noopener noreferrer"><img src="<?php echo get_template_directory_uri(); ?>/assets/img/x.webp" alt="X" loading="lazy"></a></li>
                </ul>

                <!-- 足跡 -->
                <div class="p-foot-print__img-01-sp">
                    <img class="p-foot-print__img-01-1" src="<?php echo get_template_directory_uri(); ?>/assets/img/maron-footprint.webp" alt="愛犬まろんの足跡" loading="lazy">
                    <img class="p-foot-print__img-01-2" src="<?php echo get_template_directory_uri(); ?>/assets/img/maron-footprint.webp" alt="愛犬まろんの足跡" loading="lazy">
                    <img class="p-foot-print__img-01-3" src="<?php echo get_template_directory_uri(); ?>/assets/img/maron-footprint.webp" alt="愛犬まろんの足跡" loading="lazy">
                    <img class="p-foot-print__img-01-4" src="<?php echo get_template_directory_uri(); ?>/assets/img/maron-footprint.webp" alt="愛犬まろんの足跡" loading="lazy">
                </div>
                <!-- <div class="p-foot-print__img-02-sp">
                    <img class="p-foot-print__img-02-1" src="assets/img/maron-footprint.webp" alt="愛犬まろんの足跡">
                    <img class="p-foot-print__img-02-2" src="assets/img/maron-footprint.webp" alt="愛犬まろんの足跡">
                    <img class="p-foot-print__img-02-3" src="assets/img/maron-footprint.webp" alt="愛犬まろんの足跡">
                    <img class="p-foot-print__img-02-4" src="assets/img/maron-footprint.webp" alt="愛犬まろんの足跡">
                </div> -->
            </nav>

            <!-- ハンバーガーボタン -->
            <button id="js-hamburger" class="p-hamburger">
                <span class="p-hamburger__line"></span>
            </button>
        </div>
    </header>
