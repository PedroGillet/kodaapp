<section class="contact-us">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">

        <?php

        //print_r($content);

        ?>

        <div class="form-container">
          <?php
          echo do_shortcode($content['form_shortcode']);
          ?>
        </div>
        <div class="the-judge-illustration">
          <img src="<?php echo $content['right_image']; ?>" alt="Contact Us">
        </div>
      </div>
    </div>
  </div>
</section>