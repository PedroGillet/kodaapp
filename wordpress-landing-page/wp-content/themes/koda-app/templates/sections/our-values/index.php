<section class="our-values">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">
        <div class="items-wrap">
          <?php

          $contentItems = [];
          // foreach($content['content_items'])
          for ($i = 1; $i <= 5; $i++) {
            if ($content["content_item_$i"]['title'] !== '' && $content["content_item_$i"]['p'] !== '') {
              $contentItems[] = $content["content_item_$i"];
            }
          }
          /*$contentItems = [
            [
              'title' => 'Our Mission',
              'p' => 'To empower individuals and families with a privacy-first AI document assistant that turns everyday file management into a seamless, secure, and stress-free experience.',
              'image' => 'judge-final-1.png'
            ],
            [
              'title' => 'Our Vision',
              'p' => 'A world where everyone has full control over their personal information, without relying on complex enterprise tools or sacrificing privacy for convenience.',
              'image' => 'judge-final-2.png'
            ],
            [
              'title' => 'Our Values',
              'p' => 'To empower individuals and families with a privacy-first AI document assistant that turns everyday file management into a seamless, secure, and stress-free experience.',
              'image' => 'judge-final-3.png'
            ],
          ];*/

          foreach ($contentItems as $index => $contentItem) {
          ?>
            <div class="content-item">
              <div class="left-content">
                <h4><?php echo $contentItem['title']; ?></h4>
                <img class="judge-<?php echo ($index + 1); ?>" src="<?php echo $contentItem['image']; ?>" alt="<?php echo $contentItem['title']; ?>">
              </div>
              <div class="right-content">
                <p><?php echo $contentItem['p']; ?></p>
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