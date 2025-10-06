<?php

/**
 * Template Name: About Us
 * Description: A unique template for home page on the website or simillar pages.
 * @package koda-app
 */



get_header();

$fields = get_fields();
// print_r($fields);

// require __DIR__.'/sections/page-grid-section/index.php';
__loadTemplate('about_us_hero', $fields, 'about_us_hero');

__loadTemplate('since-banner', $fields, 'since-banner');

__loadTemplate('phone-over-stone', $fields, 'phone-over-stone');

__loadTemplate('our-values', $fields, 'our-values');

__loadTemplate('why-koda', $fields, 'why-koda');


__loadTemplate('get-demo-banner', $fields, 'get-demo-banner');

// require __DIR__ . '/sections/get-demo-banner/index.php';





get_footer();
