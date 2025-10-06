<?php

/**
 * Template Name: Contact Us
 * Description: A unique template for home page on the website or simillar pages.
 * @package koda-app
 */



get_header();

$fields = get_fields();
// print_r($fields);

// require __DIR__.'/sections/page-grid-section/index.php';
__loadTemplate('contact-us', $fields, 'contact-us');





get_footer();
