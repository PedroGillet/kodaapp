<section class="how-it-works">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">
        <div class="left-content">
          <h3>
            <?php echo $content['title']; ?>
          </h3>
          <p><?php echo $content['paragraph']; ?></p>
        </div>
        <div class="right-content">
          <?php
          for ($i = 1; $i <= 4; $i++) {
            $panelContent = $content["how_it_works_panel_$i"];
          ?>
            <div class="how-it-works-item">
              <div class="icon-circle">
                <!--<img src="<?php echo _image("icon-circle-grid-background.svg"); ?>" alt="How it works base">-->
                <img src="<?php echo $panelContent['icon']['url']; ?>" alt="<?php echo $panelContent['title']; ?>">
              </div>
              <div class="content">
                <h4><?php echo $panelContent['title']; ?></h4>
                <p><?php echo $panelContent['paragraph']; ?></p>
              </div>
            </div>
          <?php
          }
          ?>
        </div>
      </div>
    </div>
  </div>
</section>