<section class="solutions">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">

        <?php
        // print_r($content);
        ?>

        <h2 class="title"><?php echo $content['title']; ?></h2>
        <div class="grid-solutions">
          <?php
          for ($i = 1; $i <= 4; $i++) {
            $itemContent = $content["item_$i"];
          ?>
            <div class="item">
              <h5><?php echo $itemContent['title']; ?></h5>
              <p><?php echo $itemContent['paragraph']; ?></p>
            </div>
          <?php
          }
          ?>
        </div>
      </div>
    </div>
  </div>
</section>