<section class="services-image-content">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">

        <?php
        // print_r($content);
        ?>

        <h3 class="title"><?php echo $content['title']; ?></h3>

        <div class="content-wrap">
          <?php

          for ($i = 1; $i <= 3; $i++) {
            $itemContent = $content["content_photo_list_$i"];
          ?>
            <div class="item-image-content <?php if ($i === 1) echo 'star-top-right'; ?> <?php if ($i === 2) echo 'star-bottom-left'; ?>">

              <div class="image-holder <?php if ($i === 1) echo 'star-top-right'; ?> <?php if ($i === 2) echo 'star-bottom-left'; ?> <?php if ($i === 3) echo 'star-bottom-rright-small'; ?>">
                <img src="<?php echo $itemContent['illustration']; ?>" alt="<?php echo $itemContent['content_right']['title']; ?>">
              </div>

              <div class="content">
                <h4><?php echo $itemContent['content_right']['title']; ?></h4>
                <ul>
                  <?php
                  $checksItems = explode("\n", $itemContent['content_right']['list_checks']);
                  foreach ($checksItems as $text) if ($text !== '') {
                  ?>
                    <li><?php echo $text; ?></li>
                  <?php
                  }
                  ?>
                  <!--<li>Find key dates, renewal terms, and critical clauses in seconds</li>
                  <li>Extract payment terms, milestones, and performance metrics</li>
                  <li>Flag non-standard provisions and potential compliance issues</li>
                  <li>Generate executive summaries of complex agreements</li>-->
                </ul>
                <a href="https://getkoda.io/koda-waitlist/" class="btn btn-outline-light btn-less-round">
                  Request a Demo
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