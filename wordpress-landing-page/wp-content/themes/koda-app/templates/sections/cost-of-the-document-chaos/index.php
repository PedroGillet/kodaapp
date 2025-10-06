<section class="cost-of-the-document-chaos">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">

        <?php
        // print_r($content);
        ?>

        <div class="heading-content">
          <h3 class="title"><?php echo $content['title']; ?></h3>
          <p><?php echo $content['paragraph']; ?></p>
        </div>

        <div class="pp-illustration">
          <p><?php echo $content['paragraph_left']; ?></p>
          <div class="image-holder">
            <img src="<?php echo $content['the_illustration']['url']; ?>" alt="Document Chaos">
          </div>
          <p><?php echo $content['paragraph_right']; ?></p>
        </div>

      </div>
    </div>
  </div>
</section>