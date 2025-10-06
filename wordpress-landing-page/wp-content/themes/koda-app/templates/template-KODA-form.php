<?php

/**
 * Template Name: KODA Form
 * Description: A unique template for home page on the website or simillar pages.
 * @package koda-app
 */



get_header();

$fields = get_fields();

// require __DIR__ . '/sections/hero-with-phones/index.php';
__loadTemplate('koda-form', $fields, 'koda-form');



get_footer();
