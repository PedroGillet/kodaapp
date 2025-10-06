<footer>
  <div class="container">


    <div class="row">
      <div class="col-lg-12">
        <div class="left-content">
          <a href="<?php echo site_url(); ?>" class="main-link">
            <img src="<?php echo _image('logo-koda-vector.svg'); ?>" alt="<?php echo get_bloginfo('name'); ?>">
          </a>

          <?php

          echo do_shortcode('[mc4wp_form id=36]');

          ?>

        </div>
        <div class="right-content">
          <ul class="footer-navigation">
            <li class="d-none">
              <h6>Solutions</h6>
              <?php
              wp_nav_menu(
                array(
                  'menu' => 'Footer Solutions',
                  'container' => false
                )
              );
              ?>
            </li>
            <li class="d-none">
              <h6>Product</h6>
              <?php
              wp_nav_menu(
                array(
                  'menu' => 'Footer Product',
                  'container' => false
                )
              );
              ?>
            </li>
            <li class="d-none">
              <h6>Resources</h6>
              <?php
              wp_nav_menu(
                array(
                  'menu' => 'Footer Resources',
                  'container' => false
                )
              );
              ?>
            </li>
            <li>
              <h6>Company</h6>
              <?php
              wp_nav_menu(
                array(
                  'menu' => 'Footer Company',
                  'container' => false
                )
              );
              ?>
            </li>
            <li class="d-none-">
              <h6>Policy</h6>
              <?php
              wp_nav_menu(
                array(
                  'menu' => 'Footer Policy',
                  'container' => false
                )
              );
              ?>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="row copyright-row">
      <div class="col-lg-12">
        <div class="left-content">
          <p class="paragraph-copyright">
            © Copyright KODA 2025. All right reserved.
          </p>
        </div>
        <div class="right-content">
          <button type="button" class="btn-back-to-top">
            Back to<br />Top
          </button>
        </div>
      </div>
    </div>


  </div>
</footer>


<?php wp_footer(); ?>

</body>

</html>