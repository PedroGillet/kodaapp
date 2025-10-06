<?php

global $post;

?>
<section class="contents">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">

        <?php

        // print_r($content);

        ?>

        <div class="left-content">

          <div class="heading">
            <h1><?php echo $post->post_title; ?></h1>
            <p class="last-updated">
              Last updated <?php echo date('F j, Y', strtotime($post->post_modified)); ?>
            </p>
          </div>

          <div class="page-content">
            <?php
            // echo $post->post_content;
            echo apply_filters('the_content', $post->post_content);
            ?>
          </div>

          <div class="content-items">
            <?php
            for ($i = 1; $i <= 10; $i++) {
              if ($content["content_item_$i"]['title'] !== '' && $content["content_item_$i"]['content'] !== '') {
            ?>
                <div class="content-item" id="<?php echo getSlugFromTitle($content["content_item_$i"]['title']); ?>">
                  <h3><?php echo $content["content_item_$i"]['title']; ?></h3>
                  <div class="content-inner">
                    <?php echo apply_filters('the_content', $content["content_item_$i"]['content']); ?>
                  </div>
                </div>
            <?php
              }
            }
            ?>
          </div>

        </div>
        <div class="menu-content">
          <h4>Table of Contents</h4>
          <ol>
            <?php
            for ($i = 1; $i <= 10; $i++) {
              if ($content["content_item_$i"]['title'] !== '' && $content["content_item_$i"]['content'] !== '') {
            ?>
                <li>
                  <a href="#<?php echo getSlugFromTitle($content["content_item_$i"]['title']); ?>"><?php echo $content["content_item_$i"]['title']; ?></a>
                </li>
            <?php
              }
            }
            ?>
          </ol>
        </div>

      </div>
    </div>
  </div>
</section>