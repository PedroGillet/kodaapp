<?php

/**
 * Template Name: Legal 2025
 * Description: A unique template for home page on the website or simillar pages.
 * @package koda-app
 */



get_header();

$fields = get_fields();

// require __DIR__ . '/sections/hero-with-phones/index.php';
__loadTemplate('hero-with-phones', $fields, 'hero-with-phones');

// require __DIR__ . '/sections/slider-problems/index.php';
__loadTemplate('slider-problems', $fields, 'slider-problems');


// require __DIR__ . '/sections/solutions/index.php';
__loadTemplate('solutions', $fields, 'solutions');


// require __DIR__ . '/sections/services-image-content/index.php';
__loadTemplate('services-image-content', $fields, 'services-image-content');


// require __DIR__ . '/sections/measurable-outcomes/index.php';
__loadTemplate('measurable-outcomes', $fields, 'measurable-outcomes');


require __DIR__ . '/sections/get-demo-banner/index.php';







get_footer();
