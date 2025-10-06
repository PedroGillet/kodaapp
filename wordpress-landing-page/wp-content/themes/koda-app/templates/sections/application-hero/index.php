<section class="application-hero">
  <div class="container">
    <div class="row">


      <div class="col-lg-12">
        <?php
        // print_r(get_fields());
        ?>
        <div class="content-wrap">

          <h1><?php echo $content['title']; ?></h1>


          <div class="phone-wrap">
            <div class="stone-iphone-app-model">
              <img src="<?php echo _image("base-stone.png"); ?>" alt="<?php echo get_bloginfo('name'); ?>" class="stone">
              <img src="<?php echo $content['the_phone']['url']; ?>" alt="<?php echo get_bloginfo('name'); ?>" class="phone-application">
            </div>

            <p class="paragraph"><?php echo $content['paragraph']; ?></p>

          </div>


        </div>

      </div>


    </div>
  </div>
</section>