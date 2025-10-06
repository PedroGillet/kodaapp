<?php

/**
 * Template Name: Contents
 * Description: A unique template for home page on the website or simillar pages.
 * @package koda-app
 */



get_header();

$fields = get_fields();

// require __DIR__.'/sections/page-grid-section/index.php';
__loadTemplate('contents', $fields, 'contents');





get_footer();
