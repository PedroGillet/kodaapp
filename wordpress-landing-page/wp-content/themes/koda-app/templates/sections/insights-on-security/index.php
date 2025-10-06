<section class="insights-on-security">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">
        <h3 class="title"><?php echo $content['title']; ?></h3>

        <div class="grid-insights">
          <?php

          // getting insights by category
          /**
           * Category english: 
           * title: Select Insights on Security & Productivity	Insights on Security & Productivity
           * slug: insights-on-security-productivity
           */

          // Define the category slug you want to query
          $category_slug = 'insights-on-security-productivity';

          // Define the name of your ACF date field
          // IMPORTANT: Replace 'ACF_DATE_FIELD_NAME' with the actual name of your field
          // $acf_date_field_name = 'date_creating_the_post';
          $acf_group_field_name = 'person_details';
          $acf_date_field_name  = 'date_creating_the_post';

          // Construct the full meta_key for the nested date field
          $meta_key_full = $acf_group_field_name . '_' . $acf_date_field_name;

          // Get the posts from the specified category, ordered by the ACF date field
          $args = array(
            'posts_per_page' => -1, // Number of posts to retrieve, use -1 for all
            'category_name'  => $category_slug,
            'post_status'    => 'publish',
            // === Sorting parameters for ACF date field ===
            'meta_key'       => $meta_key_full,
            'orderby'        => 'meta_value', // Use 'meta_value' for sorting string/date values
            'order'          => 'DESC', // 'DESC' for newest first, 'ASC' for oldest first
            // ============================================
          );

          $insights_posts = get_posts($args);


          foreach ($insights_posts as $insight_post) {
            $fileds_insight = get_fields($insight_post->ID);
          ?>
            <div class="grid-insights-item">
              <div class="illustration">
                <img src="<?php echo get_the_post_thumbnail_url($insight_post->ID, 'full'); ?>" alt="<?php echo $insight_post->post_title; ?>">
              </div>
              <h4><?php echo $insight_post->post_title; ?></h4>
              <p><?php echo $insight_post->post_excerpt; ?></p>
              <div class="profile-block">
                <div class="profile-image">
                  <img src="<?php echo $fileds_insight['person_details']['person_photo']['url']; ?>" alt="<?php echo $fileds_insight['person_details']['person_full_name']; ?>">
                </div>
                <p class="name-job">
                  <span><?php echo $fileds_insight['person_details']['person_full_name']; ?></span> <?php echo $fileds_insight['person_details']['date_creating_the_post']; ?>
                </p>

              </div>

              <a href="<?php echo get_permalink($insight_post->ID); ?>" class="btn btn-link btn-link-arrow">
                View Details
              </a>
            </div>
          <?php
          }
          ?>
        </div>

      </div>
    </div>
  </div>
</section>