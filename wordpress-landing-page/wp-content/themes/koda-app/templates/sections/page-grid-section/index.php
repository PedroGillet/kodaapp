<section class="page-grid-2025">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">

        <?php

        // print_r($content);

        ?>

        <div class="content">
          <h1><?php echo $content['heading']['title']; ?></h1>
          <p><?php echo $content['heading']['paragraph']; ?></p>
        </div>

        <div class="grids-wrap">
          <div class="left-grid">
            <?php
            for ($i = 1; $i <= 3; $i++) {
              $itemContent = $content['left_grid']["item_$i"];
            ?>
              <div class="grid-item">
                <div class="heading">
                  <div class="icon-circle">
                    <!--<img src="<?php echo _image("icon-circle-grid-background.svg"); ?>" alt="How it works base">-->
                    <img src="<?php echo $itemContent['icon']['url']; ?>" alt="<?php echo $itemContent['title']; ?>">
                  </div>
                  <h4><?php echo $itemContent['title']; ?></h4>
                </div>
                <p><?php echo $itemContent['paragraph']; ?></p>
              </div>
            <?php
            }
            ?>
          </div>
          <div class="right-grid">
            <?php
            for ($i = 1; $i <= 4; $i++) {
              $itemContent = $content['right_grid']["item_$i"];
            ?>
              <div class="right-grid-item-percents">
                <div class="icon-holder">
                  <img src="<?php echo $itemContent['icon']['url']; ?>" alt="<?php echo $itemContent['value']; ?>">
                </div>
                <h3 class="number"><?php echo $itemContent['value']; ?></h3>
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