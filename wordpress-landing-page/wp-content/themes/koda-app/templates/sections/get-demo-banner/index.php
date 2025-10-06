<section class="get-demo-banner">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">
        <div class="the-justice">
          <div class="image-holder <?php if (isset($content) && isset($content['illustration_type'])) echo $content['illustration_type']; ?>">
            <img src="<?php if (isset($content) && isset($content['illustration_type'])) {
                        if ($content['illustration_type'] === 'steps-justice') echo _image('steps-justice.png');
                      } else echo _image('the-girl-with-justice.png'); ?>" alt="Justice">
          </div>
        </div>
        <div class="content">
          <?php
          if (isset($content) && isset($content['title'])) {
          ?>
            <h3><?php echo $content['title']; ?></h3>
          <?php
          } else {
          ?>
            <h3>Ready to Solve Your <span>Technology Law Challenges</span>?</h3>
          <?php
          }
          ?>
          <a href="https://getkoda.io/koda-waitlist/" class="btn btn-light btn-less-round">
            Get Demo
          </a>
        </div>
      </div>
    </div>
  </div>
</section>