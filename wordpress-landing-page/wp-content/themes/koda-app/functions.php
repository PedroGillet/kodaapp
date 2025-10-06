<?php


define(
  'THEME_VERSION',
  '1.0.0'
    . rand(0, 1000000)
);

require_once(__DIR__ . '/functions.global.constants.php');
require_once(__DIR__ . '/functions.hooks.php');
require_once(__DIR__ . '/templates/functions.php');

// A function to set up our theme's features.
function koda_app_setup()
{
  // This function adds core support for menus.
  add_theme_support('menus');
  add_theme_support('post-thumbnails');

  // This function registers one or more menu locations.
  /*register_nav_menus(
        array(
            'primary-menu' => __( 'Primary Menu', 'koda-app' ),
            'footer-menu'  => __( 'Footer Menu', 'koda-app' ),
        )
    );*/
}
add_action('after_setup_theme', 'koda_app_setup');




function koda_app_enqueue_scripts()
{
  // Enqueue your custom JavaScript file.
  /*wp_enqueue_script(
      'koda-app-script', // A unique handle for your script.
      get_template_directory_uri() . '/js/custom-script.js', // The path to your script.
      array('jquery'), // An array of dependencies (e.g., this script depends on jQuery).
      '1.0', // The version number of your script.
      true // Load the script in the footer.
  );*/

  // https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap
  wp_enqueue_style(
    'koda-app-plus-jakarta-sans', // A unique handle for this stylesheet.
    'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap', // Path to the stylesheet.
    [], // This stylesheet depends on the main theme style.
    'google-fonts' // Version number.
  );

  wp_enqueue_script(
    'koda-app-jquery', // A unique handle for your script.
    get_template_directory_uri() . '/_libraries/jquery/jquery-3.7.1.min.js', // The path to your script.
    [], // An array of dependencies (e.g., this script depends on jQuery).
    'library', // The version number of your script.
    true // Load the script in the footer.
  );


  // Enqueue a separate stylesheet from a subfolder.
  wp_enqueue_style(
    'koda-app-bootstrap', // A unique handle for this stylesheet.
    get_template_directory_uri() . '/_libraries/bootstrap-5.3.8-dist/css/bootstrap.min.css', // Path to the stylesheet.
    [], // This stylesheet depends on the main theme style.
    'library' // Version number.
  );
  wp_enqueue_script(
    'koda-app-bootstrap', // A unique handle for your script.
    get_template_directory_uri() . '/_libraries/bootstrap-5.3.8-dist/js/bootstrap.bundle.min.js', // The path to your script.
    [], // An array of dependencies (e.g., this script depends on jQuery).
    'library', // The version number of your script.
    true // Load the script in the footer.
  );



  // Enqueue a separate stylesheet from a subfolder.
  wp_enqueue_style(
    'koda-app-swiper', // A unique handle for this stylesheet.
    get_template_directory_uri() . '/_libraries/swiper-11.2.10/package/swiper-bundle.min.css', // Path to the stylesheet.
    [], // This stylesheet depends on the main theme style.
    'library' // Version number.
  );
  wp_enqueue_script(
    'koda-app-swiper', // A unique handle for your script.
    get_template_directory_uri() . '/_libraries/swiper-11.2.10/package/swiper-bundle.min.js', // The path to your script.
    [], // An array of dependencies (e.g., this script depends on jQuery).
    'library', // The version number of your script.
    true // Load the script in the footer.
  );


  wp_enqueue_style(
    'koda-app-style', // A unique handle for this stylesheet.
    get_template_directory_uri() . '/assets/css/style.css', // Path to the stylesheet.
    [], // This stylesheet depends on the main theme style.
    THEME_VERSION // Version number.
  );

  // including lenis scrolling
  // website: https://github.com/darkroomengineering/lenis?tab=readme-ov-file
  wp_enqueue_style(
    'Lenis-Style',
    get_stylesheet_directory_uri() . '/_libraries/lenis/lenis.css',
    [],
    'lenis'
  );
  wp_enqueue_script('Lenis-Scripts', get_stylesheet_directory_uri() . '/_libraries/lenis/lenis.min.js', NULL, 'lenis', true);
}
add_action('wp_enqueue_scripts', 'koda_app_enqueue_scripts');






function FScriptsInFooter()
{
?>

  <script>
    //lenis script for smooth scrolling

    if (window.innerWidth > 991) {

      const lenis = new Lenis({
        lerp: 0.1,
        wheelMultiplier: 0.9,
        infinite: false,
        gestureOrientation: "vertical",
        normalizeWheel: false,
        smoothTouch: false
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      window.addEventListener('scroll', function() {
        //console.log('It is scrolling');
      });

    }



    $('.btn-back-to-top').on('click', function(event) {
      event.preventDefault(); // Prevents the default anchor link behavior.
      $('html, body').animate({
        scrollTop: 0
      }, 'slow');
    });
  </script>

<?php
}

add_action('wp_footer', 'FScriptsInFooter', 300);







?>