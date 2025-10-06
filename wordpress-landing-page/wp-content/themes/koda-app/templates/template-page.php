<?php

/**
 * Template Name: Page 2025
 * Description: A unique template for home page on the website or simillar pages.
 * @package koda-app
 */



get_header();

$fields = get_fields();

// require __DIR__.'/sections/page-grid-section/index.php';
__loadTemplate('page-grid-section', $fields, 'page-grid-section');

/* require __DIR__.'/sections/application-hero/index.php';

require __DIR__.'/sections/x3-panels-flexible-for-every-professional-workflow/index.php';

require __DIR__.'/sections/how-it-works/index.php';

require __DIR__.'/sections/smart-secure/index.php';

require __DIR__.'/sections/pricing-plans/index.php';

require __DIR__.'/sections/buttons-to-the-api/index.php';*/




get_footer();
