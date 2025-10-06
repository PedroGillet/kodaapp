<section class="mesurable-outcomes">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">

        <div class="content">
          <h3 class="title"><?php echo $content['title']; ?></h3>
          <p><?php echo $content['paragraph']; ?></p>
        </div>

        <div class="grid-wrap">
          <?php
          for ($i = 1; $i <= 4; $i++) {
            $itemContent = $content["value_$i"];
          ?>
            <div class="item">
              <!--<h4><small>by</small>90%</h4>-->
              <h4>
                <?php
                echo str_replace("by ", "<small>by</small> ", $itemContent['value']);
                ?>
              </h4>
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