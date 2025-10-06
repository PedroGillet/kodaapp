<!DOCTYPE html>
<html <?php language_attributes(); ?>>

<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="profile" href="https://gmpg.org/xfn/11">

  <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>


  <header>
    <div class="container">
      <div class="row">
        <div class="col-lg-12">


          <div class="content-wrap">
            <a href="<?php echo site_url(); ?>" class="main-link">
              <img src="<?php echo _image('logo-koda-vector.svg'); ?>" alt="<?php echo get_bloginfo('name'); ?>">
            </a>

            <div class="right-part">
              <div class="menus-container">


                <?php

                wp_nav_menu(
                  array(
                    // Specify the menu to load by its name.
                    'menu' => 'Header',

                    // Set the container element.
                    'container' => 'nav',

                    // Add a custom class for styling.
                    // 'container_class' => 'menu-header-container',
                  )
                );

                ?>


                <div class="buttons-container">
                  <a href="https://getkoda.io/koda-waitlist/" class="btn btn-light">
                    Request a Demo
                  </a>


                </div>
              </div>



              <a href="#hamburg">
                <span></span>
                <span></span>
              </a>

            </div>

          </div>

        </div>
      </div>
    </div>

  </header>

  <script>
    let temporaryBodyScrolling = 0;
    window.addEventListener("DOMContentLoaded", function() {
      $(window).on('scroll', function() {
        if ($(window).scrollTop() > 0) {
          // $('body').addClass()
          $('header').addClass('body-scrolled');
        } else {
          $('header').removeClass('body-scrolled');
        }
        $('header').removeClass('scrolling-down');
        $('header').removeClass('scrolling-up');
        if (temporaryBodyScrolling > $(window).scrollTop()) {
          $('header').addClass('scrolling-up');
        } else if (temporaryBodyScrolling < $(window).scrollTop()) {
          $('header').addClass('scrolling-down');
        }
        temporaryBodyScrolling = $(window).scrollTop();
      });

      $('a[href="#hamburg"]').on('click', function(e) {
        e.preventDefault();

        const menuContainer = $('header .content-wrap > .right-part > .menus-container');

        if ($('a[href="#hamburg"]').is('.hamburg-menu-opened')) {
          $('a[href="#hamburg"]').removeClass('hamburg-menu-opened');
          menuContainer.removeClass('hamburg-menu-opened');
        } else {
          $('a[href="#hamburg"]').addClass('hamburg-menu-opened');
          menuContainer.addClass('hamburg-menu-opened');
        }

      });

      $('header .content-wrap > .right-part > .menus-container > .menu-header-container > .menu > .menu-item').append('<span class="mobile-clicking-area"></span>');

      $('header .content-wrap > .right-part > .menus-container > .menu-header-container > .menu > .menu-item .mobile-clicking-area').on('click', function() {
        if ($(this).is('.clicked')) {
          $(this).removeClass('clicked');
        } else {
          $(this).addClass('clicked');
        }
      });

    });
  </script>