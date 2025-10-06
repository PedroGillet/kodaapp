<section class="smart-secure">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">

        <?php
        // print_r($content);
        ?>

        <div class="left-content">
          <div class="iphone">
            <img src="<?php echo _image('the-effect.png'); ?>" alt="Iphone Base" class="the-effect" />
            <img src="<?php echo $content['the_phone']['url']; ?>" alt="Smart Iphone Application" class="the-phone" />
          </div>
        </div>

        <div class="right-content">
          <div class="content">
            <h3><?php echo $content['title']; ?></h3>
            <p><?php echo $content['paragraph']; ?></p>
          </div>
          <div class="grid-icons">
            <?php
            for ($i = 1; $i <= 4; $i++) {
              $itemContent = $content["item_with_content_$i"];
            ?>
              <div class="grid-panel-item">
                <div class="icon-circle">
                  <!--<img src="<?php echo _image("icon-circle-grid-background.svg"); ?>" alt="How it works base">-->
                  <img src="<?php echo $itemContent['icon']['url']; ?>" alt="<?php echo $itemContent['title']; ?>">
                </div>
                <h4><?php echo $itemContent['title']; ?></h4>
                <p><?php echo $itemContent['paragraph']; ?></p>
              </div>
            <?php
            }
            ?>
          </div>
        </div>

      </div>
    </div>
  </div>
</section>