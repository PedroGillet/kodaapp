<section class="x3-panels-top-title">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">

        <?php
        // print_r($content);
        ?>

        <h2><?php echo $content['title']; ?></h2>

        <div class="grid-panels">

          <?php
          /**
           * The images in the design have some gradient shadows on top and bottom on the design, please ask the designer to provide images without the shadows, the shadows will come from css
           */
          for ($i = 1; $i <= 3; $i++) {
            $panelContent = $content["panel_$i"];
          ?>
            <div class="gpanel <?php if ($i > 0) echo 'darker'; ?>">

              <div class="image-holder">
                <img src="<?php echo  $panelContent['photo']['url']; ?>" alt="<?php echo $panelContent['title']; ?>">
              </div>

              <div class="content-holder">
                <h4><?php echo $panelContent['title']; ?></h4>
                <p><?php echo $panelContent['paragraph']; ?></p>
                <a href="<?php echo $panelContent['button_link']; ?>" class="btn btn-light d-block btn-less-round">
                  <?php echo $panelContent['button_text']; ?>
                </a>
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