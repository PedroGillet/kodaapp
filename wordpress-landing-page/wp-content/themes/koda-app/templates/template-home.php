<?php

/**
 * Template Name: Home 2025
 * Description: A unique template for home page on the website or simillar pages.
 * @package koda-app
 */



get_header();

$fields = get_fields();

// require __DIR__ . '/sections/application-hero/index.php';
__loadTemplate('application-hero', $fields, 'application_hero');

// require __DIR__ . '/sections/x3-panels-flexible-for-every-professional-workflow/index.php';
__loadTemplate('x3-panels-flexible-for-every-professional-workflow', $fields, 'x3-panels-top-title');


__loadTemplate('cost-of-the-document-chaos', $fields, 'cost-of-the-document-chaos');

// require __DIR__ . '/sections/how-it-works/index.php';
__loadTemplate('how-it-works', $fields, 'how-it-works');

// require __DIR__ . '/sections/smart-secure/index.php';
__loadTemplate('smart-secure', $fields, 'smart-secure');

// require __DIR__ . '/sections/pricing-plans/index.php';



__loadTemplate('contact_form', $fields, 'contact_form');

__loadTemplate('insights-on-security', $fields, 'insights-on-security');

require __DIR__ . '/sections/buttons-to-the-api/index.php';




get_footer();
